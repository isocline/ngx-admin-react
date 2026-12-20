import {
  type ButtonHTMLAttributes,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { timing } from '../../lib/pipes';

export interface NbBreakpoint {
  name: string;
  width: number;
}

export const NB_BREAKPOINTS: NbBreakpoint[] = [
  { name: 'xs', width: 0 },
  { name: 'is', width: 400 },
  { name: 'sm', width: 576 },
  { name: 'md', width: 768 },
  { name: 'lg', width: 992 },
  { name: 'xl', width: 1200 },
  { name: 'xxl', width: 1400 },
  { name: 'xxxl', width: 1600 },
];

export const NB_BREAKPOINTS_MAP: Record<string, number> = {
  xs: 0,
  is: 400,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
  xxl: 1400,
  xxxl: 1600,
};

export function getBreakpointByWidth(width: number): NbBreakpoint {
  return (
    NB_BREAKPOINTS.find((point, index) => {
      const next = NB_BREAKPOINTS[index + 1];
      return width >= point.width && (!next || width < next.width);
    }) || { name: 'unknown', width }
  );
}

export function useNbBreakpoint(): NbBreakpoint {
  const [breakpoint, setBreakpoint] = useState<NbBreakpoint>(() =>
    typeof window !== 'undefined' ? getBreakpointByWidth(window.innerWidth) : { name: 'xs', width: 0 },
  );

  useEffect(() => {
    const onResize = () => {
      const next = getBreakpointByWidth(window.innerWidth);
      setBreakpoint((prev) => (prev.name === next.name && prev.width === next.width ? prev : next));
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return breakpoint;
}

/** Native button marked with the `nbButton` attribute expected by Nebular's CSS. */
export function NebButton({
  className = '',
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { className?: string }) {
  const setRef = useCallback((el: HTMLButtonElement | null) => {
    if (el) el.setAttribute('nbButton', '');
  }, []);

  return (
    <button ref={setRef} className={className} {...rest}>
      {children}
    </button>
  );
}

export function formatTime(value: number): string {
  if (!value || !Number.isFinite(value)) return '00:00';
  return timing(Math.floor(value)).padStart(5, '0');
}

export function formatShortTime(value: number): string {
  return new Date(value).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

export function makeLinearGradient(
  x: number,
  y: number,
  x2: number,
  y2: number,
  stops: Array<{ offset: number; color: string }>,
) {
  const echarts = typeof window !== 'undefined' ? window.echarts : undefined;
  if (echarts?.graphic?.LinearGradient) {
    return new echarts.graphic.LinearGradient(x, y, x2, y2, stops);
  }
  return { type: 'linear', x, y, x2, y2, colorStops: stops };
}

export interface TabDef {
  key: string;
  title: string;
  content: ReactNode;
}

export function SimpleTabs({
  tabs,
  active,
  onChange,
  className = '',
}: {
  tabs: TabDef[];
  active: string;
  onChange: (key: string) => void;
  className?: string;
}) {
  return (
    <nb-tabset className={`ngx-scope-nb-tabset full-width ${className}`.trim()}>
      <ul className="tabset">
        {tabs.map((tab) => (
          <li
            key={tab.key}
            className={`tab${active === tab.key ? ' active' : ''}`}
            tabIndex={0}
            onClick={() => onChange(tab.key)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onChange(tab.key);
              }
            }}
          >
            <a
              href=""
              tabIndex={-1}
              className="tab-link"
              onClick={(event) => {
                event.preventDefault();
                onChange(tab.key);
              }}
            >
              <span className="tab-text">{tab.title}</span>
            </a>
          </li>
        ))}
      </ul>
      {tabs.map((tab) => (
        <nb-tab
          key={tab.key}
          tabTitle={tab.title}
          className={`ngx-scope-nb-tab${active === tab.key ? ' content-active' : ''}`}
        >
          {tab.content}
        </nb-tab>
      ))}
    </nb-tabset>
  );
}

export function NbUser({
  picture,
  name,
  title,
}: {
  picture: string;
  name: string;
  title: string;
}) {
  return (
    <nb-user className="ngx-scope-nb-user size-large shape-round">
      <div className="user-container">
        <div
          className="user-picture image"
          style={{ backgroundImage: `url("${picture}")` }}
        ></div>
        <div className="info-container">
          <div className="user-name">{name}</div>
          <div className="user-title">{title}</div>
        </div>
      </div>
    </nb-user>
  );
}

/** Keeps a stable value across renders without creating a new initial value on each render. */
export function useStable<T>(factory: () => T): T {
  const ref = useRef<{ value: T } | null>(null);
  if (ref.current === null) {
    ref.current = { value: factory() };
  }
  return ref.current.value;
}
