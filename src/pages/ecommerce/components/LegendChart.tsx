export interface LegendItem {
  iconColor: string;
  title: string;
}

export function LegendChart({
  legendItems,
  className = '',
}: {
  legendItems: LegendItem[];
  className?: string;
}) {
  return (
    <ngx-legend-chart className={`ngx-scope-ngx-legend-chart ${className}`.trim()}>
      {legendItems.map((legend) => (
        <div className="legend" key={legend.title}>
          <div className="legend-item-color" style={{ background: legend.iconColor }}></div>
          <div className="legend-title">{legend.title}</div>
        </div>
      ))}
    </ngx-legend-chart>
  );
}
