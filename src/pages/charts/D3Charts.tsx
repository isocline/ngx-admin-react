import { useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import * as d3 from 'd3';
import { useTheme } from '../../app/ThemeContext';
import { getChartVariables } from './chartTheme';
import { AngularEl } from './ui';

const formatNumber = (value: number) => new Intl.NumberFormat('en-US').format(value);

function useContainerSize(fallbackWidth = 411, fallbackHeight = 462) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: fallbackWidth, height: fallbackHeight });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize((prev) =>
          Math.abs(prev.width - rect.width) < 1 && Math.abs(prev.height - rect.height) < 1
            ? prev
            : { width: rect.width, height: rect.height },
        );
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, width: size.width, height: size.height };
}

function useSeriesColors() {
  const { theme, themeOptions } = useTheme();
  return useMemo(() => {
    const colors = getChartVariables(theme, themeOptions);
    return [
      colors.primaryLight,
      colors.infoLight,
      colors.successLight,
      colors.warningLight,
      colors.dangerLight,
    ] as string[];
  }, [theme, themeOptions]);
}

const axisTextStyle = { fontSize: '12px' } as const;

interface LegendItem {
  label: string;
  color: string;
}

function Legend({ items, width = 68, height }: { items: LegendItem[]; width?: number; height: number }) {
  return (
    <AngularEl tag="ngx-charts-legend" className="chart-legend" style={{ display: 'inline-block', padding: 0 }}>
      <div style={{ width }}>
        <header className="legend-title">
          <span className="legend-title-text">Legend</span>
        </header>
        <div className="legend-wrap">
          <ul className="legend-labels" style={{ maxHeight: Math.max(60, height - 45) }}>
            {items.map((item) => (
              <li key={item.label} className="legend-label">
                <AngularEl tag="ngx-charts-legend-entry">
                  <span tabIndex={-1} title={item.label}>
                    <span className="legend-label-color" style={{ backgroundColor: item.color }} />
                    <span className="legend-label-text"> {item.label} </span>
                  </span>
                </AngularEl>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AngularEl>
  );
}

function ChartFrame({
  children,
  legend,
  width,
  height,
  showLegend = true,
}: {
  children: (chartWidth: number, chartHeight: number) => ReactNode;
  legend?: LegendItem[];
  width: number;
  height: number;
  showLegend?: boolean;
}) {
  const legendWidth = 68;
  const svgWidth = showLegend ? Math.max(140, width - legendWidth - 1) : width;
  return (
    <div
      className="ngx-charts-outer"
      style={{ display: 'flex', alignItems: 'stretch', width: '100%', height: '100%', overflow: 'hidden' }}
    >
      <svg className="ngx-charts" width={svgWidth} height={height} style={{ display: 'block', flex: '1 1 auto' }}>
        {children(svgWidth, height)}
      </svg>
      {showLegend && legend && <Legend items={legend} width={legendWidth} height={height} />}
    </div>
  );
}

/* ----------------------------- Pie chart ----------------------------- */

const PIE_RESULTS = [
  { name: 'Germany', value: 8940 },
  { name: 'USA', value: 5000 },
  { name: 'France', value: 7200 },
];

export function D3Pie() {
  const colors = useSeriesColors();
  const { ref, width, height } = useContainerSize();

  const slices = useMemo(() => {
    const pie = d3.pie<{ name: string; value: number }>().value((d) => d.value).sort(null);
    return pie(PIE_RESULTS);
  }, []);

  const legend = PIE_RESULTS.map((item, i) => ({ label: item.name, color: colors[i] }));

  return (
    <div ref={ref} style={{ width: '100%', height: '100%' }}>
      <ChartFrame width={width} height={height} legend={legend}>
        {(w, h) => {
          const radius = Math.min(w, h) * 0.177;
          const outerLabel = radius + 30;
          const arc = d3.arc<any>().innerRadius(0).outerRadius(radius);
          const cx = w / 2;
          const cy = h / 2;
          return (
            <g className="pie-chart chart" transform={`translate(${cx}, ${cy})`}>
              {slices.map((slice, i) => {
                const mid = (slice.startAngle + slice.endAngle) / 2;
                const labelPos: [number, number] = [Math.sin(mid) * outerLabel, -Math.cos(mid) * outerLabel];
                const arcPoint: [number, number] = [Math.sin(mid) * radius, -Math.cos(mid) * radius];
                const anchor = labelPos[0] >= 0 ? 'start' : 'end';
                return (
                  <g key={slice.data.name}>
                    <g className="pie-label">
                      <title>{slice.data.name}</title>
                      <g transform={`translate(${labelPos[0]}, ${labelPos[1]})`}>
                        <text dy=".35em" className="pie-label animation" style={{ textAnchor: anchor, shapeRendering: 'crispEdges' }}>
                          {' '}
                          {slice.data.name}{' '}
                        </text>
                      </g>
                      <path
                        fill="none"
                        className="pie-label-line line animation"
                        d={`M${arcPoint[0]},${arcPoint[1]}L${labelPos[0]},${labelPos[1]}`}
                        stroke={colors[i]}
                      />
                    </g>
                    <g>
                      <g className="arc-group">
                        <title>{`${slice.data.name}: ${formatNumber(slice.data.value)}`}</title>
                        <path className="arc" fill={colors[i]} d={arc(slice) || ''} style={{ pointerEvents: 'auto' }} />
                      </g>
                    </g>
                  </g>
                );
              })}
            </g>
          );
        }}
      </ChartFrame>
    </div>
  );
}

/* ----------------------------- Bar chart ----------------------------- */

const BAR_RESULTS = [
  { name: 'Germany', value: 8940 },
  { name: 'USA', value: 5000 },
  { name: 'France', value: 7200 },
];

export function D3Bar() {
  const colors = useSeriesColors();
  const { ref, width, height } = useContainerSize();
  const legend = BAR_RESULTS.map((item, i) => ({ label: item.name, color: colors[i] }));

  return (
    <div ref={ref} style={{ width: '100%', height: '100%' }}>
      <ChartFrame width={width} height={height} legend={legend}>
        {(w, h) => {
          const margin = { top: 10, left: 60, right: 7, bottom: 44 };
          const innerW = Math.max(10, w - margin.left - margin.right);
          const innerH = Math.max(10, h - margin.top - margin.bottom);
          const x = d3.scaleBand<string>().domain(BAR_RESULTS.map((d) => d.name)).range([0, innerW]).paddingInner(0.09).paddingOuter(0.05);
          const y = d3.scaleLinear().domain([0, 9000]).range([innerH, 0]);
          const yTicks = y.ticks(9);
          const xTicks = x.domain();
          const barWidth = Math.min(84, x.bandwidth() * 0.9);
          return (
            <g className="bar-chart chart" transform={`translate(${margin.left}, ${margin.top})`}>
              <g className="x axis" transform={`translate(0, ${innerH})`}>
                {yTicks.map((tick) => (
                  <g key={tick} transform={`translate(0, ${y(tick)})`}>
                    <line className="gridline-path gridline-path-horizontal" x1={0} x2={innerW} stroke="var(--divider-color, #edf1f7)" />
                  </g>
                ))}
                {xTicks.map((tick) => (
                  <g key={tick} className="tick" transform={`translate(${x(tick)! + x.bandwidth() / 2}, ${20})`}>
                    <title>{tick}</title>
                    <text strokeWidth="0.01" textAnchor="middle" style={axisTextStyle}>
                      {' '}
                      {tick}{' '}
                    </text>
                  </g>
                ))}
                <text className="axis-label" x={innerW / 2} y={44} textAnchor="middle">
                  Country
                </text>
              </g>
              <g className="y axis">
                {yTicks.map((tick) => (
                  <g key={tick} className="tick" transform={`translate(0, ${y(tick)})`}>
                    <title>{formatNumber(tick)}</title>
                    <text strokeWidth="0.01" dy=".32em" x={-9} textAnchor="end" style={axisTextStyle}>
                      {' '}
                      {formatNumber(tick)}{' '}
                    </text>
                  </g>
                ))}
                <text x={-innerH / 2} y={-42} textAnchor="middle" transform="rotate(270)">
                  Population
                </text>
              </g>
              <g className="bars">
                {BAR_RESULTS.map((item, i) => {
                  const bandX = x(item.name)!;
                  const barX = bandX + (x.bandwidth() - barWidth) / 2;
                  const barY = y(item.value);
                  const barH = innerH - barY;
                  const r = 5;
                  const d =
                    `M${barX},${barY - r}` +
                    `a${r},${r} 0 0 1 ${r},-${r}` +
                    `h${barWidth - r * 2}` +
                    `a${r},${r} 0 0 1 ${r},${r}` +
                    `v${barH - r}` +
                    `h-${barWidth}` +
                    `v-${barH - r}` +
                    `z`;
                  // Use a simpler rounded top path anchored at bar top-left.
                  const rounded =
                    `M${barX},${barY + r}` +
                    `a${r},${r} 0 0 1 ${r},-${r}` +
                    `h${barWidth - 2 * r}` +
                    `a${r},${r} 0 0 1 ${r},${r}` +
                    `v${barH - r}` +
                    `h-${barWidth}` +
                    `z`;
                  void d;
                  return (
                    <path
                      key={item.name}
                      stroke="none"
                      role="img"
                      className="bar"
                      d={rounded}
                      aria-label={`${item.name} ${formatNumber(item.value)}`}
                      fill={colors[i]}
                    >
                      <title>{`${item.name}: ${formatNumber(item.value)}`}</title>
                    </path>
                  );
                })}
              </g>
            </g>
          );
        }}
      </ChartFrame>
    </div>
  );
}

/* ---------------------------- Line chart ----------------------------- */

const LINE_MULTI = [
  {
    name: 'Germany',
    series: [
      { name: '2010', value: 7300 },
      { name: '2011', value: 8940 },
    ],
  },
  {
    name: 'USA',
    series: [
      { name: '2010', value: 7870 },
      { name: '2011', value: 8270 },
    ],
  },
  {
    name: 'France',
    series: [
      { name: '2010', value: 5002 },
      { name: '2011', value: 5800 },
    ],
  },
];

export function D3Line() {
  const colors = useSeriesColors();
  const { ref, width, height } = useContainerSize();
  const legend = LINE_MULTI.map((item, i) => ({ label: item.name, color: colors[i] }));

  return (
    <div ref={ref} style={{ width: '100%', height: '100%' }}>
      <ChartFrame width={width} height={height} legend={legend}>
        {(w, h) => {
          const margin = { top: 10, left: 90, right: 5, bottom: 54 };
          const innerW = Math.max(10, w - margin.left - margin.right);
          const innerH = Math.max(10, h - margin.top - margin.bottom);
          const years = ['2010', '2011'];
          const allValues = LINE_MULTI.flatMap((s) => s.series.map((p) => p.value));
          const min = Math.min(...allValues);
          const max = Math.max(...allValues);
          const x = d3.scalePoint<string>().domain(years).range([innerW * 0.07, innerW * 0.93]);
          const y = d3.scaleLinear().domain([min * 0.9, max * 1.02]).nice().range([innerH, 0]);
          const yTicks = y.ticks(8);
          const lineGen = d3
            .line<{ name: string; value: number }>()
            .x((d) => x(d.name)!)
            .y((d) => y(d.value));
          return (
            <g className="line-chart chart" transform={`translate(${margin.left}, ${margin.top})`}>
              <g className="x axis" transform={`translate(0, ${innerH})`}>
                {yTicks.map((tick) => (
                  <g key={tick} transform={`translate(0, ${y(tick)})`}>
                    <line className="gridline-path gridline-path-horizontal" x1={0} x2={innerW} stroke="var(--divider-color, #edf1f7)" />
                  </g>
                ))}
                {years.map((tick) => (
                  <g key={tick} transform={`translate(${x(tick)}, 20)`}>
                    <line className="gridline-path gridline-path-vertical" y1={0} y2={-innerH} stroke="var(--divider-color, #edf1f7)" />
                    <g className="tick">
                      <title>{tick}</title>
                      <text strokeWidth="0.01" textAnchor="middle" style={axisTextStyle}>
                        {' '}
                        {tick}{' '}
                      </text>
                    </g>
                  </g>
                ))}
                <text className="axis-label" x={innerW / 2} y={44} textAnchor="middle">
                  Country
                </text>
              </g>
              <g className="y axis">
                {yTicks.map((tick) => (
                  <g key={tick} className="tick" transform={`translate(0, ${y(tick)})`}>
                    <title>{formatNumber(tick)}</title>
                    <text strokeWidth="0.01" dy=".32em" x={-9} textAnchor="end" style={axisTextStyle}>
                      {' '}
                      {formatNumber(tick)}{' '}
                    </text>
                  </g>
                ))}
                <text x={-innerH / 2} y={-70} textAnchor="middle" transform="rotate(270)">
                  Population
                </text>
              </g>
              <g className="line-series">
                {LINE_MULTI.map((series, i) => (
                  <g key={series.name}>
                    <path
                      strokeWidth="1.5px"
                      className="line"
                      d={lineGen(series.series) || ''}
                      fill="none"
                      stroke={colors[i]}
                    />
                    {series.series.map((point) => (
                      <g key={point.name} className="circle">
                        <circle cx={x(point.name)} cy={y(point.value)} r={3.5} fill={colors[i]}>
                          <title>{`${series.name} • ${point.name}: ${formatNumber(point.value)}`}</title>
                        </circle>
                      </g>
                    ))}
                  </g>
                ))}
              </g>
            </g>
          );
        }}
      </ChartFrame>
    </div>
  );
}

/* -------------------------- Advanced Pie ----------------------------- */

const ADVANCED_PIE_RESULTS = [
  { name: 'Germany', value: 8940000 },
  { name: 'USA', value: 5000000 },
  { name: 'France', value: 7200000 },
];

export function D3AdvancedPie() {
  const colors = useSeriesColors();
  const { ref, width, height } = useContainerSize();
  const total = ADVANCED_PIE_RESULTS.reduce((sum, item) => sum + item.value, 0);
  const pieSlices = useMemo(() => {
    const pie = d3.pie<{ name: string; value: number }>().value((d) => d.value).sort(null);
    return pie(ADVANCED_PIE_RESULTS);
  }, []);
  const donutWidth = Math.min(97, width * 0.26);
  const outerRadius = (donutWidth / 2) * 0.8;
  const arc = d3.arc<any>().innerRadius(outerRadius * 0.75).outerRadius(outerRadius);

  return (
    <div ref={ref} style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'stretch' }}>
      <div className="advanced-pie chart" style={{ width: donutWidth, height }}>
        <div className="ngx-charts-outer" style={{ width: '100%', height: '100%' }}>
          <svg className="ngx-charts" width={donutWidth} height={height}>
            <g className="pie chart" transform={`translate(${donutWidth / 2}, ${height / 2})`}>
              {pieSlices.map((slice, i) => (
                <g key={slice.data.name}>
                  <g className="arc-group">
                    <title>{`${slice.data.name}: ${formatNumber(slice.data.value)}`}</title>
                    <path className="arc" fill={colors[i]} d={arc(slice) || ''} style={{ pointerEvents: 'auto' }} />
                  </g>
                </g>
              ))}
            </g>
          </svg>
        </div>
      </div>
      <div className="advanced-pie-legend-wrapper" style={{ flex: 1, height, minWidth: 0 }}>
        <div className="advanced-pie-legend" style={{ width: '100%' }}>
          <div className="total-value"> {formatNumber(total)} </div>
          <div className="total-label"> Total </div>
          <div className="legend-items-container">
            <div className="legend-items">
              {ADVANCED_PIE_RESULTS.map((item, i) => (
                <div key={item.name} tabIndex={-1} className="legend-item">
                  <div className="item-color" style={{ borderLeftColor: colors[i] }} />
                  <div className="item-value"> {formatNumber(item.value)} </div>
                  <div className="item-label">{item.name}</div>
                  <div className="item-percent"> {Math.round((item.value / total) * 100)}% </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- Area chart ----------------------------- */

const AREA_MULTI = [
  {
    name: 'Germany',
    series: [
      { name: '2010', value: 7300000 },
      { name: '2011', value: 8940000 },
    ],
  },
  {
    name: 'USA',
    series: [
      { name: '2010', value: 7870000 },
      { name: '2011', value: 8270000 },
    ],
  },
  {
    name: 'France',
    series: [
      { name: '2010', value: 5000002 },
      { name: '2011', value: 5800000 },
    ],
  },
];

export function D3AreaStack() {
  const colors = useSeriesColors();
  const { ref, width, height } = useContainerSize();
  const legend = AREA_MULTI.map((item, i) => ({ label: item.name, color: colors[i] }));

  return (
    <div ref={ref} style={{ width: '100%', height: '100%' }}>
      <ChartFrame width={width} height={height} legend={legend}>
        {(w, h) => {
          const margin = { top: 10, left: 113, right: 5, bottom: 54 };
          const innerW = Math.max(10, w - margin.left - margin.right);
          const innerH = Math.max(10, h - margin.top - margin.bottom);
          const years = ['2010', '2011'];
          const allValues = AREA_MULTI.flatMap((s) => s.series.map((p) => p.value));
          const min = Math.min(...allValues);
          const max = Math.max(...allValues);
          const x = d3.scalePoint<string>().domain(years).range([innerW * 0.07, innerW * 0.93]);
          const y = d3.scaleLinear().domain([min, max]).range([innerH, 0]).nice();
          const yTicks = y.ticks(7);
          const areaGen = d3
            .area<{ name: string; value: number }>()
            .x((d) => x(d.name)!)
            .y0(innerH)
            .y1((d) => y(d.value));
          const lineGen = d3
            .line<{ name: string; value: number }>()
            .x((d) => x(d.name)!)
            .y((d) => y(d.value));
          return (
            <g className="area-chart chart" transform={`translate(${margin.left}, ${margin.top})`}>
              <g className="x axis" transform={`translate(0, ${innerH})`}>
                {yTicks.map((tick) => (
                  <g key={tick} transform={`translate(0, ${y(tick)})`}>
                    <line className="gridline-path gridline-path-horizontal" x1={0} x2={innerW} stroke="var(--divider-color, #edf1f7)" />
                  </g>
                ))}
                {years.map((tick) => (
                  <g key={tick} transform={`translate(${x(tick)}, 20)`}>
                    <line className="gridline-path gridline-path-vertical" y1={0} y2={-innerH} stroke="var(--divider-color, #edf1f7)" />
                    <g className="tick">
                      <title>{tick}</title>
                      <text strokeWidth="0.01" textAnchor="middle" style={axisTextStyle}>
                        {' '}
                        {tick}{' '}
                      </text>
                    </g>
                  </g>
                ))}
                <text className="axis-label" x={innerW / 2} y={44} textAnchor="middle">
                  Country
                </text>
              </g>
              <g className="y axis">
                {yTicks.map((tick) => (
                  <g key={tick} className="tick" transform={`translate(0, ${y(tick)})`}>
                    <title>{formatNumber(tick)}</title>
                    <text strokeWidth="0.01" dy=".32em" x={-9} textAnchor="end" style={axisTextStyle}>
                      {' '}
                      {formatNumber(tick)}{' '}
                    </text>
                  </g>
                ))}
                <text x={-innerH / 2} y={-93} textAnchor="middle" transform="rotate(270)">
                  Population
                </text>
              </g>
              <g className="area-series">
                {AREA_MULTI.map((series, i) => (
                  <g key={series.name}>
                    <path className="area" d={areaGen(series.series) || ''} fill={colors[i]} style={{ opacity: 0.8 }}>
                      <title>{series.name}</title>
                    </path>
                    <path strokeWidth="1.5px" className="line" d={lineGen(series.series) || ''} fill="none" stroke={colors[i]} />
                    {series.series.map((point) => (
                      <circle key={point.name} cx={x(point.name)} cy={y(point.value)} r={3.5} fill={colors[i]}>
                        <title>{`${series.name} • ${point.name}: ${formatNumber(point.value)}`}</title>
                      </circle>
                    ))}
                  </g>
                ))}
              </g>
            </g>
          );
        }}
      </ChartFrame>
    </div>
  );
}

/* ---------------------------- Polar chart ---------------------------- */

const POLAR_MULTI = [
  {
    name: 'Germany',
    series: [
      { name: '1990', value: 31476 },
      { name: '2000', value: 36953 },
      { name: '2010', value: 40632 },
    ],
  },
  {
    name: 'USA',
    series: [
      { name: '1990', value: 37060 },
      { name: '2000', value: 45986 },
      { name: '2010', value: 49737 },
    ],
  },
  {
    name: 'France',
    series: [
      { name: '1990', value: 29476 },
      { name: '2000', value: 34774 },
      { name: '2010', value: 36240 },
    ],
  },
];

export function D3Polar() {
  const colors = useSeriesColors();
  const { ref, width, height } = useContainerSize();
  const legend = POLAR_MULTI.map((item, i) => ({ label: item.name, color: colors[i] }));

  return (
    <div ref={ref} style={{ width: '100%', height: '100%' }}>
      <ChartFrame width={width} height={height} legend={legend}>
        {(w, h) => {
          const years = ['1990', '2000', '2010'];
          const allValues = POLAR_MULTI.flatMap((s) => s.series.map((p) => p.value));
          const maxValue = Math.max(...allValues);
          const minValue = Math.min(...allValues);
          const cx = w / 2;
          const cy = h / 2;
          const radius = Math.min(w, h) * 0.3;
          const angleFor = (index: number) => (index / years.length) * Math.PI * 2 - Math.PI / 2;
          const rScale = d3.scaleLinear().domain([minValue, maxValue]).range([radius * 0.35, radius]);
          const radialTicks = 4;
          const radialValues = d3.scaleLinear().domain([minValue, maxValue]).ticks(radialTicks);
          return (
            <g className="polar-chart chart" transform={`translate(${cx}, ${cy})`}>
              {[0.25, 0.5, 0.75, 1].map((fraction) => (
                <circle
                  key={fraction}
                  r={radius * fraction}
                  fill="none"
                  stroke="var(--divider-color, #edf1f7)"
                />
              ))}
              {years.map((year, index) => {
                const angle = angleFor(index);
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;
                const labelX = Math.cos(angle) * (radius + 18);
                const labelY = Math.sin(angle) * (radius + 18);
                return (
                  <g key={year}>
                    <line x1={0} y1={0} x2={x} y2={y} stroke="var(--divider-color, #edf1f7)" />
                    <g className="tick">
                      <title>{year}</title>
                      <text
                        strokeWidth="0.01"
                        textAnchor="middle"
                        dy=".32em"
                        x={labelX}
                        y={labelY}
                        style={axisTextStyle}
                      >
                        {' '}
                        {year}{' '}
                      </text>
                    </g>
                  </g>
                );
              })}
              {radialValues.map((value, i) => (
                <g key={value} className="tick">
                  <title>{formatNumber(value)}</title>
                  <text
                    strokeWidth="0.01"
                    textAnchor="start"
                    x={4}
                    y={-rScale(value)}
                    style={{ ...axisTextStyle, fontSize: '10px' }}
                  >
                    {i === 0 ? '' : formatNumber(value)}
                  </text>
                </g>
              ))}
              {POLAR_MULTI.map((series, i) => {
                const points = series.series.map((point, idx) => {
                  const angle = angleFor(idx);
                  const r = rScale(point.value);
                  return [Math.cos(angle) * r, Math.sin(angle) * r] as [number, number];
                });
                const d = `${points.map((p, idx) => `${idx === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join('')}Z`;
                return (
                  <g key={series.name}>
                    <path d={d} fill="none" stroke={colors[i]} strokeWidth="1.5px">
                      <title>{series.name}</title>
                    </path>
                    {points.map((p, idx) => (
                      <circle key={idx} cx={p[0]} cy={p[1]} r={3.5} fill={colors[i]}>
                        <title>{`${series.name} • ${series.series[idx].name}: ${formatNumber(series.series[idx].value)}`}</title>
                      </circle>
                    ))}
                  </g>
                );
              })}
            </g>
          );
        }}
      </ChartFrame>
    </div>
  );
}

/* ------------------------------- Page -------------------------------- */

function D3Card({ title, tag, children }: { title: string; tag: string; children: ReactNode }) {
  return (
    <div className="col-lg-6">
      <nb-card className="ngx-scope-nb-card">
        <nb-card-header className="ngx-scope-nb-card-header">{title}</nb-card-header>
        <nb-card-body className="ngx-scope-nb-card-body">
          <AngularEl tag={tag}>{children}</AngularEl>
        </nb-card-body>
      </nb-card>
    </div>
  );
}

export function ChartsD3Page() {
  return (
    <AngularEl tag="ngx-d3">
      <div className="row">
        <D3Card title="Pie" tag="ngx-d3-pie"><D3Pie /></D3Card>
        <D3Card title="Bar" tag="ngx-d3-bar"><D3Bar /></D3Card>
        <D3Card title="Line" tag="ngx-d3-line"><D3Line /></D3Card>
        <D3Card title="Advanced Pie" tag="ngx-d3-advanced-pie"><D3AdvancedPie /></D3Card>
        <D3Card title="Area Chart" tag="ngx-d3-area-stack"><D3AreaStack /></D3Card>
        <D3Card title="Polar" tag="ngx-d3-polar"><D3Polar /></D3Card>
      </div>
    </AngularEl>
  );
}
