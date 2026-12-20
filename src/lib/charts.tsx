import { useEffect, useRef, type CSSProperties } from 'react';
import { useTheme } from '../app/ThemeContext';

declare global {
  interface Window {
    echarts?: any;
    Chart?: any;
  }
}

interface EChartProps {
  option: any;
  className?: string;
  style?: CSSProperties;
  onClick?: (params: any) => void;
  onReady?: (chart: any) => void;
}

/**
 * React wrapper around the original bundled ECharts 4 global (window.echarts).
 * Re-applies options when the option object or the ngx-admin theme changes and
 * resizes with its container (replacing LayoutService.onSafeChangeLayoutSize).
 */
export function EChart({ option, className = 'echart', style, onClick, onReady }: EChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<any>(null);
  const clickRef = useRef(onClick);
  clickRef.current = onClick;
  const { theme, themeOptions } = useTheme();

  useEffect(() => {
    const el = containerRef.current;
    const echarts = window.echarts;
    if (!el || !echarts) return;
    const chart = echarts.init(el);
    chartRef.current = chart;
    chart.on?.('click', (params: any) => clickRef.current?.(params));
    onReady?.(chart);
    const observer = new ResizeObserver(() => {
      try {
        chart.resize();
      } catch {
        // chart may already be disposed
      }
    });
    observer.observe(el);
    const onWindowResize = () => chart.resize();
    window.addEventListener('resize', onWindowResize);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', onWindowResize);
      chart.dispose();
      chartRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart || !option) return;
    chart.setOption(typeof option === 'function' ? option(themeOptions, theme) : option, true);
  }, [option, theme, themeOptions]);

  return <div ref={containerRef} className={className} style={style} />;
}

interface ChartJsProps {
  type: string;
  data: any;
  options?: any;
  className?: string;
  style?: CSSProperties;
  onReady?: (chart: any) => void;
}

/** React wrapper around the original bundled Chart.js 2 global (window.Chart). */
export function ChartJs({ type, data, options, className = 'chart', style, onReady }: ChartJsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<any>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const Chart = window.Chart;
    if (!canvas || !Chart) return;
    const chart = new Chart(canvas.getContext('2d'), { type, data, options });
    chartRef.current = chart;
    onReady?.(chart);
    return () => {
      chart.destroy();
      chartRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;
    chart.config.type = type;
    chart.config.data = data;
    chart.config.options = options ?? {};
    chart.update();
  }, [type, data, options, theme]);

  return (
    <div className={className} style={style}>
      <canvas ref={canvasRef} />
    </div>
  );
}
