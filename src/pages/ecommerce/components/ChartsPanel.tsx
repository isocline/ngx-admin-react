import { useMemo, useRef, useState } from 'react';
import { NbCard, NbTab, NbTabs } from '../../../lib/nb';
import { NbSelect } from '../../../components/NbSelect';
import { EChart } from '../../../lib/charts';
import { useTheme } from '../../../app/ThemeContext';
import {
  getOrderProfitChartSummary,
  getOrdersChartData,
  getProfitChartData,
} from '../../../data';
import { buildOrdersOption, buildProfitOption } from '../chartOptions';
import { LegendChart } from './LegendChart';

const PERIODS = ['week', 'month', 'year'];
const TABS = ['Orders', 'Profit'];

function ChartPanelSummary({ summary }: { summary: { title: string; value: number }[] }) {
  return (
    <ngx-chart-panel-summary className="ngx-scope-ngx-chart-panel-summary">
      <div className="summary-container">
        {summary.map((item) => (
          <div key={item.title}>
            <div>{item.title}</div>
            <div className="h6">{item.value}</div>
          </div>
        ))}
      </div>
    </ngx-chart-panel-summary>
  );
}

function ChartPanelHeader({
  type,
  onPeriodChange,
}: {
  type: string;
  onPeriodChange: (period: string) => void;
}) {
  const { themeOptions } = useTheme();
  const orderProfitLegend = themeOptions.variables.orderProfitLegend;

  const chartLegend = useMemo(
    () => [
      {
        iconColor: orderProfitLegend.firstItem,
        title: 'Payment',
      },
      {
        iconColor: orderProfitLegend.secondItem,
        title: 'Canceled',
      },
      {
        iconColor: orderProfitLegend.thirdItem,
        title: 'All orders',
      },
    ],
    [orderProfitLegend],
  );

  return (
    <ngx-chart-panel-header className="ngx-scope-ngx-chart-panel-header">
      <LegendChart legendItems={chartLegend} />
      <NbSelect
        className="period-select"
        selected={type}
        options={PERIODS.map((period) => ({ value: period, label: period }))}
        onChange={onPeriodChange}
        ariaLabel="Chart period"
      />
    </ngx-chart-panel-header>
  );
}

function OrdersChart({
  ordersChartData,
  onReady,
}: {
  ordersChartData: any;
  onReady?: (chart: any) => void;
}) {
  const option = useMemo(
    () => (themeOptions: any) =>
      buildOrdersOption(themeOptions.variables.orders, ordersChartData),
    [ordersChartData],
  );

  return (
    <ngx-orders-chart className="ngx-scope-ngx-orders-chart">
      <EChart option={option} className="echart" onReady={onReady} />
    </ngx-orders-chart>
  );
}

function ProfitChart({
  profitChartData,
  onReady,
}: {
  profitChartData: any;
  onReady?: (chart: any) => void;
}) {
  const option = useMemo(
    () => (themeOptions: any) =>
      buildProfitOption(themeOptions.variables.profit, profitChartData),
    [profitChartData],
  );

  return (
    <ngx-profit-chart className="ngx-scope-ngx-profit-chart">
      <EChart option={option} className="echart" onReady={onReady} />
    </ngx-profit-chart>
  );
}

export function ChartsPanel() {
  const [summary] = useState(() => getOrderProfitChartSummary());
  const [period, setPeriod] = useState('week');
  const [ordersChartData, setOrdersChartData] = useState<any>(() => getOrdersChartData('week'));
  const [profitChartData, setProfitChartData] = useState<any>(() => getProfitChartData('week'));
  const [activeTab, setActiveTab] = useState('Orders');
  const [profitMounted, setProfitMounted] = useState(false);
  const ordersChartRef = useRef<any>(null);
  const profitChartRef = useRef<any>(null);

  const setPeriodAndGetChartData = (value: string) => {
    if (period !== value) {
      setPeriod(value);
    }
    setOrdersChartData(getOrdersChartData(value));
    setProfitChartData(getProfitChartData(value));
  };

  const changeTab = (selectedTab: string) => {
    setActiveTab(selectedTab);
    if (selectedTab === 'Profit') {
      if (!profitMounted) {
        setProfitMounted(true);
      }
      setTimeout(() => {
        profitChartRef.current?.resize();
      }, 0);
    } else {
      setTimeout(() => {
        ordersChartRef.current?.resize();
      }, 0);
    }
  };

  return (
    <ngx-ecommerce-charts className="ngx-scope-ngx-ecommerce-charts">
      <NbCard className="size-large">
        <NbTabs className="full-width">
          <ul className="tabset">
            {TABS.map((tabTitle) => (
              <li
                key={tabTitle}
                className={`tab${activeTab === tabTitle ? ' active' : ''}`}
                tabIndex={0}
                onClick={() => changeTab(tabTitle)}
                onKeyUp={(e) => {
                  if (e.key === ' ' || e.key === 'Enter') changeTab(tabTitle);
                }}
              >
                <a
                  href=""
                  tabIndex={-1}
                  className="tab-link"
                  onClick={(e) => e.preventDefault()}
                >
                  <span className="tab-text">{tabTitle}</span>
                </a>
              </li>
            ))}
          </ul>

          <NbTab className={activeTab === 'Orders' ? 'content-active' : ''}>
            <div className="chart-container">
              <ChartPanelSummary summary={summary} />
              <ChartPanelHeader type={period} onPeriodChange={setPeriodAndGetChartData} />
              <OrdersChart
                ordersChartData={ordersChartData}
                onReady={(chart) => {
                  ordersChartRef.current = chart;
                }}
              />
            </div>
          </NbTab>

          {profitMounted && (
            <NbTab className={activeTab === 'Profit' ? 'content-active' : ''}>
              <div className="chart-container">
                <ChartPanelSummary summary={summary} />
                <ChartPanelHeader type={period} onPeriodChange={setPeriodAndGetChartData} />
                <ProfitChart
                  profitChartData={profitChartData}
                  onReady={(chart) => {
                    profitChartRef.current = chart;
                  }}
                />
              </div>
            </NbTab>
          )}
        </NbTabs>
      </NbCard>
    </ngx-ecommerce-charts>
  );
}
