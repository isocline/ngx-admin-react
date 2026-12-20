import { useMemo, useState } from 'react';
import { NbCard, NbCardBody, NbCardHeader, NbIcon } from '../../../lib/nb';
import { EChart } from '../../../lib/charts';
import { useTheme } from '../../../app/ThemeContext';
import {
  getInnerLineChartData,
  getOutlineLineChartData,
  getPieChartData,
} from '../../../data';
import { buildVisitorsOption, buildVisitorsPieOption } from '../chartOptions';
import { LegendChart } from './LegendChart';

function VisitorsAnalyticsChart({ chartData }: { chartData: any }) {
  const option = useMemo(
    () => (themeOptions: any) =>
      buildVisitorsOption(themeOptions.variables.visitors, chartData),
    [chartData],
  );

  return (
    <ngx-visitors-analytics-chart className="ngx-scope-ngx-visitors-analytics-chart">
      <EChart option={option} className="echart" />
    </ngx-visitors-analytics-chart>
  );
}

function VisitorsStatistics({ value }: { value: number }) {
  const { themeOptions } = useTheme();
  const visitorsPieLegend = themeOptions.variables.visitorsPieLegend;

  const chartLegend = useMemo(
    () => [
      {
        iconColor: visitorsPieLegend.firstSection,
        title: 'New Visitors',
      },
      {
        iconColor: visitorsPieLegend.secondSection,
        title: 'Return Visitors',
      },
    ],
    [visitorsPieLegend],
  );

  const option = useMemo(
    () => (themeOptionsArg: any, themeName?: string) =>
      buildVisitorsPieOption(themeOptionsArg.variables, value, themeName),
    [value],
  );

  return (
    <ngx-visitors-statistics className="ngx-scope-ngx-visitors-statistics">
      <div className="visitors-statistics">
        <h4 className="h1">1,100</h4>
        <div className="visitors-title">New Visitors</div>
        <div className="statistics-chart">
          <EChart option={option} className="echart" />
        </div>
        <div className="statistics-footer">
          <div className="chart-values h5">
            <span className="chart-value">25%</span>
            <span className="chart-value">75%</span>
          </div>
          <LegendChart legendItems={chartLegend} className="visitors-statistics-legend" />
        </div>
      </div>
    </ngx-visitors-statistics>
  );
}

export function VisitorsAnalytics() {
  const { themeOptions } = useTheme();
  const visitorsLegend = themeOptions.variables.visitorsLegend;

  const [data] = useState(() => ({
    chartData: {
      innerLine: getInnerLineChartData(),
      outerLine: getOutlineLineChartData(),
    },
    pieValue: getPieChartData(),
  }));
  const [showStatistics, setShowStatistics] = useState(true);

  const chartLegend = useMemo(
    () => [
      {
        iconColor: visitorsLegend.firstIcon,
        title: 'Unique Visitors',
      },
      {
        iconColor: visitorsLegend.secondIcon,
        title: 'Page Views',
      },
    ],
    [visitorsLegend],
  );

  return (
    <ngx-ecommerce-visitors-analytics className="ngx-scope-ngx-ecommerce-visitors-analytics">
      <NbCard className="size-medium">
        <NbCardHeader>
          <h3>Visitors Analytics</h3>
          <div className="subtitle">Consumption</div>
        </NbCardHeader>
        <NbCardBody>
          <div className="chart-container">
            <div className="chart-header">
              <LegendChart legendItems={chartLegend} />
            </div>
            <VisitorsAnalyticsChart chartData={data.chartData} />
          </div>
        </NbCardBody>

        <ngx-slide-out className="ngx-scope-ngx-slide-out">
          <NbIcon
            icon={showStatistics ? 'arrow-forward-outline' : 'arrow-back-outline'}
            pack="eva"
            className="show-hide-toggle"
            onClick={() => setShowStatistics((v) => !v)}
          />
          <div
            className={`slide-out-container ${showStatistics ? 'expanded' : 'collapsed'}`}
          >
            <div className="content-wrapper">
              <VisitorsStatistics value={data.pieValue} />
            </div>
          </div>
        </ngx-slide-out>
      </NbCard>
    </ngx-ecommerce-visitors-analytics>
  );
}
