import { useMemo, useState } from 'react';
import { NbSelect } from '../../components/NbSelect';
import { getElectricityChartData, getElectricityListData } from '../../data';
import { useTheme } from '../../app/ThemeContext';
import { EChart } from '../../lib/charts';
import { NbCard, NbCardBody, NbCardHeader, NbIcon, NbList, NbListItem } from '../../lib/nb';
import { makeLinearGradient, SimpleTabs, useStable } from './ui';

function ElectricityChart({ data }: { data: Array<{ label: string; value: number }> }) {
  const { theme, themeOptions } = useTheme();

  const option = useMemo(() => {
    const eTheme = themeOptions.variables.electricity;

    return {
      grid: {
        left: 0,
        top: 0,
        right: 0,
        bottom: 80,
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'line',
          lineStyle: {
            color: eTheme.tooltipLineColor,
            width: eTheme.tooltipLineWidth,
          },
        },
        textStyle: {
          color: eTheme.tooltipTextColor,
          fontSize: 20,
          fontWeight: eTheme.tooltipFontWeight,
        },
        position: 'top',
        backgroundColor: eTheme.tooltipBg,
        borderColor: eTheme.tooltipBorderColor,
        borderWidth: 1,
        formatter: '{c0} kWh',
        extraCssText: eTheme.tooltipExtraCss,
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        offset: 25,
        data: data.map((i) => i.label),
        axisTick: {
          show: false,
        },
        axisLabel: {
          color: eTheme.xAxisTextColor,
          fontSize: 18,
        },
        axisLine: {
          lineStyle: {
            color: eTheme.axisLineColor,
            width: '2',
          },
        },
      },
      yAxis: {
        boundaryGap: [0, '5%'],
        axisLine: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          show: true,
          lineStyle: {
            color: eTheme.yAxisSplitLine,
            width: '1',
          },
        },
      },
      series: [
        {
          type: 'line',
          smooth: true,
          symbolSize: 20,
          itemStyle: {
            normal: {
              opacity: 0,
            },
            emphasis: {
              color: '#ffffff',
              borderColor: eTheme.itemBorderColor,
              borderWidth: 2,
              opacity: 1,
            },
          },
          lineStyle: {
            normal: {
              width: eTheme.lineWidth,
              type: eTheme.lineStyle,
              color: makeLinearGradient(0, 0, 0, 1, [
                { offset: 0, color: eTheme.lineGradFrom },
                { offset: 1, color: eTheme.lineGradTo },
              ]),
              shadowColor: eTheme.lineShadow,
              shadowBlur: 6,
              shadowOffsetY: 12,
            },
          },
          areaStyle: {
            normal: {
              color: makeLinearGradient(0, 0, 0, 1, [
                { offset: 0, color: eTheme.areaGradFrom },
                { offset: 1, color: eTheme.areaGradTo },
              ]),
            },
          },
          data: data.map((i) => i.value),
        },
        {
          type: 'line',
          smooth: true,
          symbol: 'none',
          lineStyle: {
            normal: {
              width: eTheme.lineWidth,
              type: eTheme.lineStyle,
              color: makeLinearGradient(0, 0, 0, 1, [
                { offset: 0, color: eTheme.lineGradFrom },
                { offset: 1, color: eTheme.lineGradTo },
              ]),
              shadowColor: eTheme.shadowLineDarkBg,
              shadowBlur: 14,
              opacity: 1,
            },
          },
          data: data.map((i) => i.value),
        },
      ],
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, themeOptions, theme]);

  return (
    <ngx-electricity-chart className="ngx-scope-ngx-electricity-chart">
      <EChart option={option} className="echart" />
    </ngx-electricity-chart>
  );
}

export function Electricity() {
  const listData = useStable(() => getElectricityListData());
  const chartData = useStable(() => getElectricityChartData());
  const [activeYear, setActiveYear] = useState<string>(() => {
    const active = listData.find((year: any) => year.active);
    return active ? active.title : listData[0]?.title ?? '2016';
  });
  const [type, setType] = useState('week');
  const types = ['week', 'month', 'year'];

  const tabDefs = listData.map((year: any) => ({
    key: year.title,
    title: year.title,
    content: (
      <NbList>
        {year.months.map((month: any) => (
          <NbListItem key={month.month}>
            <span className="month">{month.month}</span>
            <span>
              <NbIcon
                className={month.down ? 'down' : 'up'}
                icon={month.down ? 'arrow-down' : 'arrow-up'}
                pack="eva"
              />
              {month.delta}
            </span>
            <span className="results">
              {month.kWatts} <span className="caption">kWh</span> / {month.cost}{' '}
              <span className="caption">USD</span>
            </span>
          </NbListItem>
        ))}
      </NbList>
    ),
  }));

  return (
    <ngx-electricity className="ngx-scope-ngx-electricity">
      <NbCard className="cards-container">
        <NbCard className="table-card size-large" size="large">
          <NbCardHeader>Electricity Consumption</NbCardHeader>

          <SimpleTabs tabs={tabDefs} active={activeYear} onChange={setActiveYear} />
        </NbCard>

        <NbCard className="chart-card size-large" size="large">
          <NbCardHeader>
            <span className="stats">
              <span className="caption">Consumed</span>
              <span>
                816 <span className="caption">kWh</span>
              </span>
            </span>
            <span className="stats">
              <span className="caption">Spent</span>
              <span>
                291 <span className="caption">USD</span>
              </span>
            </span>

            <NbSelect
              selected={type}
              options={types.map((t) => ({ value: t, label: t }))}
              onChange={setType}
              className="type-select"
            />
          </NbCardHeader>

          <ElectricityChart data={chartData} />
        </NbCard>
      </NbCard>
    </ngx-electricity>
  );
}
