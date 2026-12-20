import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { NbIcon } from '../../lib/nb';
import { NebButton } from './ui';

let uniqueId = 0;
const VIEW_BOX_SIZE = 300;
const TRANSPARENT_PNG =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAAEsAQMAAABDsxw2AAAAA1BMVEUAAACnej3aAAAAAXRSTlMAQObYZgAAACJJREFUaN7twTEBAAAAwiD7pzbFPmAAAAAAAAAAAAAAAGQOLbQAAU3zwM4AAAAASUVORK5CYII=';

interface GradientArc {
  color: string;
  d: string;
}

interface DraggerStyles {
  viewBox: string;
  arcTranslateStr: string;
  clipPathStr: string;
  gradArcs: GradientArc[];
  nonSelectedArc: { color: string; d: string };
  thumbPosition: { x: number; y: number };
  blurRadius: number;
  pinRadius: number;
  strokeWidth: number;
}

interface TemperatureDraggerProps {
  value: number;
  onChange: (value: number) => void;
  onPower?: (powered: boolean) => void;
  min?: number;
  max?: number;
  step?: number;
  disableArcColor: string;
  fillColors: string | string[];
  thumbBg: string;
  thumbBorderColor: string;
  bottomAngle?: number;
  arcThickness?: number;
  thumbRadius?: number;
  thumbBorder?: number;
  maxLeap?: number;
  children?: ReactNode;
}

interface DraggerPropsSnapshot {
  value: number;
  onChange: (value: number) => void;
  onPower?: (powered: boolean) => void;
  min: number;
  max: number;
  step: number;
  disableArcColor: string;
  fillColors: string | string[];
  thumbBg: string;
  thumbBorderColor: string;
  bottomAngle: number;
  arcThickness: number;
  thumbRadius: number;
  thumbBorder: number;
  maxLeap: number;
}

function toRad(angle: number): number {
  return (Math.PI * angle) / 180;
}

export function TemperatureDragger(props: TemperatureDraggerProps) {
  const {
    min = 0,
    max = 100,
    step = 0.1,
    bottomAngle = 90,
    arcThickness = 18,
    thumbRadius = 16,
    thumbBorder = 3,
    maxLeap = 0.4,
    disableArcColor,
    fillColors,
    thumbBg,
    thumbBorderColor,
    children,
  } = props;

  const controlIdRef = useRef<number | null>(null);
  if (controlIdRef.current === null) {
    controlIdRef.current = uniqueId++;
  }
  const svgControlId = controlIdRef.current;

  const propsRef = useRef<DraggerPropsSnapshot>(null as unknown as DraggerPropsSnapshot);
  propsRef.current = {
    value: props.value,
    onChange: props.onChange,
    onPower: props.onPower,
    min,
    max,
    step,
    disableArcColor,
    fillColors,
    thumbBg,
    thumbBorderColor,
    bottomAngle,
    arcThickness,
    thumbRadius,
    thumbBorder,
    maxLeap,
  };

  const [styles, setStyles] = useState<DraggerStyles>({
    viewBox: '0 0 300 300',
    arcTranslateStr: 'translate(0, 0)',
    clipPathStr: '',
    gradArcs: [],
    nonSelectedArc: { color: disableArcColor, d: '' },
    thumbPosition: { x: 0, y: 0 },
    blurRadius: 15,
    pinRadius: 10,
    strokeWidth: 3,
  });
  const [off, setOff] = useState(false);

  const svgRootRef = useRef<SVGSVGElement>(null);
  const isMouseDownRef = useRef(false);
  const initRef = useRef(false);
  const offRef = useRef(false);
  const valueRef = useRef(props.value);
  const oldValueRef = useRef(props.value);
  const prevPropValueRef = useRef(props.value);
  const scaleFactorRef = useRef(1);
  const bottomAngleRadRef = useRef(0);
  const radiusRef = useRef(100);
  const translateYValueRef = useRef(0);
  const thicknessRef = useRef(6);

  const updatePinPosition = useCallback(() => {
    const p = propsRef.current;
    const radius = radiusRef.current;
    const thickness = thicknessRef.current;
    const bottomAngleRad = bottomAngleRadRef.current;
    const percentage = (valueRef.current - p.min) / (p.max - p.min);
    const radiusOffset = thickness / 2;
    const curveRadius = radius - radiusOffset;
    const actualAngle = (2 * Math.PI - bottomAngleRad) * percentage + bottomAngleRad / 2;
    const thumbPosition = {
      x: curveRadius * (1 - Math.sin(actualAngle)) + radiusOffset,
      y: curveRadius * (1 + Math.cos(actualAngle)) + radiusOffset,
    };

    const angle = bottomAngleRad / 2 + (1 - percentage) * (2 * Math.PI - bottomAngleRad);
    const nonSelectedArc = {
      color: p.disableArcColor,
      d: `M ${radius},${radius}
       L ${radius},${3 * radius}
       A ${2 * radius},${2 * radius}
       1 ${angle > Math.PI ? '1' : '0'} 0
       ${radius + radius * 2 * Math.sin(angle)},${radius + radius * 2 * Math.cos(angle)}
       Z`,
    };

    setStyles((prev) => ({ ...prev, thumbPosition, nonSelectedArc }));
  }, []);

  const recalculateValue = useCallback((event: { clientX: number; clientY: number }, allowJumping = false) => {
    if (!isMouseDownRef.current || offRef.current) return;
    const svgEl = svgRootRef.current;
    if (!svgEl) return;
    const p = propsRef.current;
    const rect = svgEl.getBoundingClientRect();
    const center = {
      x: rect.left + (VIEW_BOX_SIZE * scaleFactorRef.current) / 2,
      y: rect.top + (translateYValueRef.current + radiusRef.current) * scaleFactorRef.current,
    };
    let actualAngle = Math.atan2(center.x - event.clientX, event.clientY - center.y);
    if (actualAngle < 0) {
      actualAngle = actualAngle + 2 * Math.PI;
    }

    const previousRelativeValue = (valueRef.current - p.min) / (p.max - p.min);
    let relativeValue = 0;
    const bottomAngleRad = bottomAngleRadRef.current;
    if (actualAngle < bottomAngleRad / 2) {
      relativeValue = 0;
    } else if (actualAngle > 2 * Math.PI - bottomAngleRad / 2) {
      relativeValue = 1;
    } else {
      relativeValue = (actualAngle - bottomAngleRad / 2) / (2 * Math.PI - bottomAngleRad);
    }

    const value = Math.round((relativeValue * (p.max - p.min)) / p.step) * p.step + p.min;

    if (valueRef.current !== value && (allowJumping || Math.abs(relativeValue - previousRelativeValue) < p.maxLeap)) {
      valueRef.current = value;
      p.onChange(value);
      updatePinPosition();
    }
  }, [updatePinPosition]);

  const invalidate = useCallback(() => {
    const p = propsRef.current;
    const svgEl = svgRootRef.current;
    if (!svgEl) return;

    const bottomAngleRad = toRad(p.bottomAngle);
    bottomAngleRadRef.current = bottomAngleRad;
    const colors = typeof p.fillColors === 'string' ? [p.fillColors] : p.fillColors || [];

    const halfAngle = bottomAngleRad / 2;
    const svgBoundingRect = svgEl.getBoundingClientRect();
    const svgAreaFactor = (svgBoundingRect.height && svgBoundingRect.width / svgBoundingRect.height) || 1;
    const svgHeight = VIEW_BOX_SIZE / svgAreaFactor;
    const thumbMaxRadius = p.thumbRadius + p.thumbBorder;
    const thumbMargin =
      2 * thumbMaxRadius > p.arcThickness
        ? (thumbMaxRadius - p.arcThickness / 2) / scaleFactorRef.current
        : 0;

    const scaleFactor = svgBoundingRect.width / VIEW_BOX_SIZE || 1;
    scaleFactorRef.current = scaleFactor;
    const viewBox = `0 0 ${VIEW_BOX_SIZE} ${svgHeight}`;

    const circleFactor =
      bottomAngleRad <= Math.PI
        ? 2 / (1 + Math.cos(halfAngle))
        : (2 * Math.sin(halfAngle)) / (1 + Math.cos(halfAngle));
    let radius: number;
    if (circleFactor > svgAreaFactor) {
      if (bottomAngleRad > Math.PI) {
        radius = (VIEW_BOX_SIZE - 2 * thumbMargin) / (2 * Math.sin(halfAngle));
      } else {
        radius = VIEW_BOX_SIZE / 2 - thumbMargin;
      }
    } else {
      radius = (svgHeight - 2 * thumbMargin) / (1 + Math.cos(halfAngle));
    }
    radiusRef.current = radius;

    const translateXValue = VIEW_BOX_SIZE / 2 - radius;
    const translateYValue = svgHeight / 2 - (radius * (1 + Math.cos(halfAngle))) / 2;
    translateYValueRef.current = translateYValue;

    const thickness = p.arcThickness / scaleFactor;
    thicknessRef.current = thickness;
    const pinRadius = p.thumbRadius / scaleFactor;
    const strokeWidth = p.thumbBorder / scaleFactor;

    // Clip path
    const innerRadius = radius - thickness;
    const xStartMultiplier = 1 - Math.sin(halfAngle);
    const yMultiplier = 1 + Math.cos(halfAngle);
    const xEndMultiplier = 1 + Math.sin(halfAngle);
    const outer = {
      start: { x: xStartMultiplier * radius, y: yMultiplier * radius },
      end: { x: xEndMultiplier * radius, y: yMultiplier * radius },
      radius,
    };
    const inner = {
      start: {
        x: xStartMultiplier * innerRadius + thickness,
        y: yMultiplier * innerRadius + thickness,
      },
      end: {
        x: xEndMultiplier * innerRadius + thickness,
        y: yMultiplier * innerRadius + thickness,
      },
      radius: innerRadius,
    };
    const big = bottomAngleRad < Math.PI ? '1' : '0';

    let clipPathStr = `M ${outer.start.x},${outer.start.y}`;
    clipPathStr += ` A ${outer.radius},${outer.radius}
       0 ${big} 1
       ${outer.end.x},${outer.end.y}`;
    clipPathStr += ` A ${thickness / 2},${thickness / 2}
       0 1 1
       ${inner.end.x},${inner.end.y}`;
    clipPathStr += ` A ${inner.radius},${inner.radius}
       1 ${big} 0
       ${inner.start.x},${inner.start.y}`;
    clipPathStr += ` A ${thickness / 2},${thickness / 2}
       0 1 1
       ${outer.start.x},${outer.start.y}`;
    clipPathStr += ' Z';

    // Non-selected arc + thumb position
    const percentage = (valueRef.current - p.min) / (p.max - p.min);
    const angle = bottomAngleRad / 2 + (1 - percentage) * (2 * Math.PI - bottomAngleRad);
    const nonSelectedArc = {
      color: p.disableArcColor,
      d: `M ${radius},${radius}
       L ${radius},${3 * radius}
       A ${2 * radius},${2 * radius}
       1 ${angle > Math.PI ? '1' : '0'} 0
       ${radius + radius * 2 * Math.sin(angle)},${radius + radius * 2 * Math.cos(angle)}
       Z`,
    };
    const radiusOffset = thickness / 2;
    const curveRadius = radius - radiusOffset;
    const actualAngle = (2 * Math.PI - bottomAngleRad) * percentage + bottomAngleRad / 2;
    const thumbPosition = {
      x: curveRadius * (1 - Math.sin(actualAngle)) + radiusOffset,
      y: curveRadius * (1 + Math.cos(actualAngle)) + radiusOffset,
    };

    // Gradient arcs
    const angleStep = (2 * Math.PI - bottomAngleRad) / (colors.length || 1);
    const calcX = (angleValue: number) => radius * (1 - 2 * Math.sin(angleValue));
    const calcY = (angleValue: number) => radius * (1 + 2 * Math.cos(angleValue));
    const gradArrays: Array<{
      start: { x: number; y: number };
      end: { x: number; y: number };
      big: number;
    }> = [];
    for (let i = 0, currentAngle = bottomAngleRad / 2; i < colors.length; i++, currentAngle += angleStep) {
      gradArrays.push({
        start: { x: calcX(currentAngle), y: calcY(currentAngle) },
        end: { x: calcX(currentAngle + angleStep), y: calcY(currentAngle + angleStep) },
        big: Math.PI <= angleStep ? 1 : 0,
      });
    }
    const getArc = (des: { start: { x: number; y: number }; end: { x: number; y: number }; big: number }) =>
      `M ${radius},${radius}
         L ${des.start.x},${des.start.y}
         A ${2 * radius},${2 * radius}
         0 ${des.big} 1
         ${des.end.x},${des.end.y}
         Z`;
    const gradArcs = gradArrays.map((des, i) => ({
      color: colors[i],
      d: getArc(des),
    }));
    const blurRadius = colors.length ? 2 * radius * Math.sin(angleStep / 6) : 15;

    setStyles({
      viewBox,
      arcTranslateStr: `translate(${translateXValue}, ${translateYValue})`,
      clipPathStr,
      gradArcs,
      nonSelectedArc,
      thumbPosition,
      blurRadius,
      pinRadius,
      strokeWidth,
    });
  }, []);

  // Initial invalidation (matches Angular ngAfterViewInit setTimeout) and window listeners.
  useEffect(() => {
    const onMouseUp = (event: MouseEvent) => {
      recalculateValue(event);
      isMouseDownRef.current = false;
    };
    const onMouseMove = (event: MouseEvent) => {
      recalculateValue(event);
    };
    const onResize = () => {
      invalidate();
    };

    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('resize', onResize);

    const timeout = window.setTimeout(() => {
      invalidate();
      initRef.current = true;
    }, 0);

    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
    };
  }, [invalidate, recalculateValue]);

  // Recalculate geometry when any input changes (Angular ngOnChanges).
  useEffect(() => {
    if (props.value !== prevPropValueRef.current) {
      prevPropValueRef.current = props.value;
      valueRef.current = props.value;
    }
    if (initRef.current) {
      invalidate();
    }
  }, [
    props.value,
    min,
    max,
    fillColors,
    disableArcColor,
    thumbBg,
    thumbBorderColor,
    bottomAngle,
    arcThickness,
    thumbRadius,
    thumbBorder,
    invalidate,
  ]);

  const mouseDown = (event: React.MouseEvent<SVGSVGElement>) => {
    isMouseDownRef.current = true;
    if (!offRef.current) {
      recalculateValue(event, true);
    }
  };

  const switchPower = () => {
    const newOff = !offRef.current;
    offRef.current = newOff;
    setOff(newOff);
    propsRef.current.onPower?.(!newOff);

    if (newOff) {
      oldValueRef.current = valueRef.current;
      valueRef.current = propsRef.current.min;
    } else {
      valueRef.current = oldValueRef.current;
    }

    updatePinPosition();
  };

  const getUrlPath = (id: string) => {
    const baseEl = document.querySelector('base');
    const baseHref = (baseEl?.getAttribute('href') || '/').replace(/\/$/, '');
    const path = window.location.pathname.replace(/\/$/, '');
    return `url(${baseHref}${path}${id}${svgControlId})`;
  };

  const blurFilterId = `blurFilter${svgControlId}`;
  const sliderClipId = `sliderClip${svgControlId}`;

  return (
    <ngx-temperature-dragger className="ngx-scope-ngx-temperature-dragger">
      <img src={TRANSPARENT_PNG} alt="" />

      <div className="svg-container">
        <svg
          ref={svgRootRef}
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          version="1.1"
          viewBox={styles.viewBox}
          preserveAspectRatio="xMinYMin meet"
          onMouseDown={mouseDown}
        >
          <defs>
            <filter id={blurFilterId} x="0" y="0" width="100%" height="100%">
              <feGaussianBlur in="SourceGraphic" stdDeviation={styles.blurRadius} />
              <feComponentTransfer>
                <feFuncA type="discrete" tableValues="1 1" />
              </feComponentTransfer>
            </filter>

            <clipPath id={sliderClipId}>
              <path d={styles.clipPathStr} stroke="black" />
            </clipPath>
          </defs>
          <g transform={styles.arcTranslateStr}>
            <g className="toClip" clipPath={getUrlPath('#sliderClip')}>
              <g className="toFilter" filter={getUrlPath('#blurFilter')}>
                {styles.gradArcs.map((arc, index) => (
                  <path
                    key={index}
                    d={arc.d}
                    fill={off ? styles.nonSelectedArc.color : arc.color}
                  />
                ))}
              </g>
              {[0, 1, 2, 3, 4, 5].map((number) => (
                <path
                  key={number}
                  d={styles.nonSelectedArc.d}
                  fill={styles.nonSelectedArc.color}
                />
              ))}
            </g>

            <circle
              cx={styles.thumbPosition.x}
              cy={styles.thumbPosition.y}
              r={styles.pinRadius}
              strokeWidth={styles.strokeWidth}
              fill={off ? 'none' : thumbBg}
              stroke={off ? 'none' : thumbBorderColor}
            />
          </g>
        </svg>
      </div>

      <div className="temperature-bg">{children}</div>

      <NebButton
        className={`power-bg${!off ? ' on' : ''} appearance-ghost size-medium shape-rectangle icon-start icon-end status-basic nb-transition`}
        type="button"
        onClick={switchPower}
      >
        <NbIcon className="power-icon" icon="power-outline" pack="eva" />
      </NebButton>
    </ngx-temperature-dragger>
  );
}
