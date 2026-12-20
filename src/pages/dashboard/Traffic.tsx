import { useMemo, useState } from 'react';
import { NbSelect } from '../../components/NbSelect';
import { getTrafficChartData } from '../../data';
import { useTheme } from '../../app/ThemeContext';
import { EChart } from '../../lib/charts';
import { NbCard, NbCardHeader } from '../../lib/nb';
import { makeLinearGradient, useStable } from './ui';

function TrafficChart({ points }: { points: number[] }) {
  const { theme, themeOptions } = useTheme();

  const option = useMemo(() => {
    const trafficTheme = themeOptions.variables.traffic;

    return {
      grid: {
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: points,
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
            color: trafficTheme.yAxisSplitLine,
            width: '1',
          },
        },
      },
      tooltip: {
        axisPointer: {
          type: 'shadow',
        },
        textStyle: {
          color: trafficTheme.tooltipTextColor,
          fontWeight: trafficTheme.tooltipFontWeight,
          fontSize: 16,
        },
        position: 'top',
        backgroundColor: trafficTheme.tooltipBg,
        borderColor: trafficTheme.tooltipBorderColor,
        borderWidth: 1,
        formatter: '{c0} MB',
        extraCssText: trafficTheme.tooltipExtraCss,
      },
      series: [
        {
          type: 'line',
          symbol: 'circle',
          symbolSize: 8,
          sampling: 'average',
          silent: true,
          itemStyle: {
            normal: {
              color: trafficTheme.shadowLineDarkBg,
            },
            emphasis: {
              color: 'rgba(0,0,0,0)',
              borderColor: 'rgba(0,0,0,0)',
              borderWidth: 0,
            },
          },
          lineStyle: {
            normal: {
              width: 2,
              color: trafficTheme.shadowLineDarkBg,
            },
          },
          data: points.map((p) => p - 15),
        },
        {
          type: 'line',
          symbol: 'circle',
          symbolSize: 6,
          sampling: 'average',
          itemStyle: {
            normal: {
              color: trafficTheme.itemColor,
              borderColor: trafficTheme.itemBorderColor,
              borderWidth: 2,
            },
            emphasis: {
              color: 'white',
              borderColor: trafficTheme.itemEmphasisBorderColor,
              borderWidth: 2,
            },
          },
          lineStyle: {
            normal: {
              width: 2,
              color: trafficTheme.lineBg,
              shadowColor: trafficTheme.lineBg,
              shadowBlur: trafficTheme.lineShadowBlur,
            },
          },
          areaStyle: {
            normal: {
              color: makeLinearGradient(0, 0, 0, 1, [
                { offset: 0, color: trafficTheme.gradFrom },
                { offset: 1, color: trafficTheme.gradTo },
              ]),
              opacity: 1,
            },
          },
          data: points,
        },
      ],
    };
    // theme is included because themeOptions changes with it
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [points, themeOptions, theme]);

  return (
    <ngx-traffic-chart>
      <EChart option={option} className="echart" />
    </ngx-traffic-chart>
  );
}

export function Traffic() {
  const [type, setType] = useState('month');
  const points = useStable(() => getTrafficChartData());
  const types = ['week', 'month', 'year'];

  return (
    <ngx-traffic className="ngx-scope-ngx-traffic">
      <NbCard className="size-tiny" size="tiny">
        <NbCardHeader>
          <span>Traffic Consumption</span>

          <NbSelect
            selected={type}
            options={types.map((t) => ({ value: t, label: t }))}
            onChange={setType}
          />
        </NbCardHeader>

        <TrafficChart points={points} />
      </NbCard>
    </ngx-traffic>
  );
}
