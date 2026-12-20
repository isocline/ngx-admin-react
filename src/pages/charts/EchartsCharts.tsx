import { useMemo } from 'react';
import { EChart } from '../../lib/charts';
import { useTheme } from '../../app/ThemeContext';
import { getChartVariables } from './chartTheme';
import { AngularEl } from './ui';

function EchartBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="row">
      {children}
    </div>
  );
}

function CardWithChart({ title, tag, children }: { title: string; tag: string; children: React.ReactNode }) {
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

const chartStyle = { height: '100%', width: '100%' };

export function EchartsPie() {
  const { theme, themeOptions } = useTheme();
  const option = useMemo(() => {
    const colors = getChartVariables(theme, themeOptions);
    const echarts = colors.echarts;
    return {
      backgroundColor: echarts.bg,
      color: [colors.warningLight, colors.infoLight, colors.dangerLight, colors.successLight, colors.primaryLight],
      tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b} : {c} ({d}%)',
      },
      legend: {
        orient: 'vertical',
        left: 'left',
        data: ['USA', 'Germany', 'France', 'Canada', 'Russia'],
        textStyle: {
          color: echarts.textColor,
        },
      },
      series: [
        {
          name: 'Countries',
          type: 'pie',
          radius: '80%',
          center: ['50%', '50%'],
          data: [
            { value: 335, name: 'Germany' },
            { value: 310, name: 'France' },
            { value: 234, name: 'Canada' },
            { value: 135, name: 'Russia' },
            { value: 1548, name: 'USA' },
          ],
          itemStyle: {
            emphasis: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: echarts.itemHoverShadowColor,
            },
          },
          label: {
            normal: {
              textStyle: {
                color: echarts.textColor,
              },
            },
          },
          labelLine: {
            normal: {
              lineStyle: {
                color: echarts.axisLineColor,
              },
            },
          },
        },
      ],
    };
  }, [theme, themeOptions]);

  return <EChart option={option} className="echart" style={chartStyle} />;
}

export function EchartsBar() {
  const { theme, themeOptions } = useTheme();
  const option = useMemo(() => {
    const colors = getChartVariables(theme, themeOptions);
    const echarts = colors.echarts;
    return {
      backgroundColor: echarts.bg,
      color: [colors.primaryLight],
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true,
      },
      xAxis: [
        {
          type: 'category',
          data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          axisTick: {
            alignWithLabel: true,
          },
          axisLine: {
            lineStyle: {
              color: echarts.axisLineColor,
            },
          },
          axisLabel: {
            textStyle: {
              color: echarts.textColor,
            },
          },
        },
      ],
      yAxis: [
        {
          type: 'value',
          axisLine: {
            lineStyle: {
              color: echarts.axisLineColor,
            },
          },
          splitLine: {
            lineStyle: {
              color: echarts.splitLineColor,
            },
          },
          axisLabel: {
            textStyle: {
              color: echarts.textColor,
            },
          },
        },
      ],
      series: [
        {
          name: 'Score',
          type: 'bar',
          barWidth: '60%',
          data: [10, 52, 200, 334, 390, 330, 220],
        },
      ],
    };
  }, [theme, themeOptions]);

  return <EChart option={option} className="echart" style={chartStyle} />;
}

export function EchartsLine() {
  const { theme, themeOptions } = useTheme();
  const option = useMemo(() => {
    const colors = getChartVariables(theme, themeOptions);
    const echarts = colors.echarts;
    return {
      backgroundColor: echarts.bg,
      color: [colors.danger, colors.primary, colors.info],
      tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b} : {c}',
      },
      legend: {
        left: 'left',
        data: ['Line 1', 'Line 2', 'Line 3'],
        textStyle: {
          color: echarts.textColor,
        },
      },
      xAxis: [
        {
          type: 'category',
          data: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
          axisTick: {
            alignWithLabel: true,
          },
          axisLine: {
            lineStyle: {
              color: echarts.axisLineColor,
            },
          },
          axisLabel: {
            textStyle: {
              color: echarts.textColor,
            },
          },
        },
      ],
      yAxis: [
        {
          type: 'log',
          axisLine: {
            lineStyle: {
              color: echarts.axisLineColor,
            },
          },
          splitLine: {
            lineStyle: {
              color: echarts.splitLineColor,
            },
          },
          axisLabel: {
            textStyle: {
              color: echarts.textColor,
            },
          },
        },
      ],
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true,
      },
      series: [
        {
          name: 'Line 1',
          type: 'line',
          data: [1, 3, 9, 27, 81, 247, 741, 2223, 6669],
        },
        {
          name: 'Line 2',
          type: 'line',
          data: [1, 2, 4, 8, 16, 32, 64, 128, 256],
        },
        {
          name: 'Line 3',
          type: 'line',
          data: [1 / 2, 1 / 4, 1 / 8, 1 / 16, 1 / 32, 1 / 64, 1 / 128, 1 / 256, 1 / 512],
        },
      ],
    };
  }, [theme, themeOptions]);

  return <EChart option={option} className="echart" style={chartStyle} />;
}

export function EchartsMultipleXaxis() {
  const { theme, themeOptions } = useTheme();
  const option = useMemo(() => {
    const colors = getChartVariables(theme, themeOptions);
    const echarts = colors.echarts;
    const axisPointerFormatter = (params: any) => {
      return 'Precipitation  ' + params.value + (params.seriesData.length ? '：' + params.seriesData[0].data : '');
    };
    return {
      backgroundColor: echarts.bg,
      color: [colors.success, colors.info],
      tooltip: {
        trigger: 'none',
        axisPointer: {
          type: 'cross',
        },
      },
      legend: {
        data: ['2015 Precipitation', '2016 Precipitation'],
        textStyle: {
          color: echarts.textColor,
        },
      },
      grid: {
        top: 70,
        bottom: 50,
      },
      xAxis: [
        {
          type: 'category',
          axisTick: {
            alignWithLabel: true,
          },
          axisLine: {
            onZero: false,
            lineStyle: {
              color: colors.info,
            },
          },
          axisLabel: {
            textStyle: {
              color: echarts.textColor,
            },
          },
          axisPointer: {
            label: {
              formatter: axisPointerFormatter,
            },
          },
          data: [
            '2016-1',
            '2016-2',
            '2016-3',
            '2016-4',
            '2016-5',
            '2016-6',
            '2016-7',
            '2016-8',
            '2016-9',
            '2016-10',
            '2016-11',
            '2016-12',
          ],
        },
        {
          type: 'category',
          axisTick: {
            alignWithLabel: true,
          },
          axisLine: {
            onZero: false,
            lineStyle: {
              color: colors.success,
            },
          },
          axisLabel: {
            textStyle: {
              color: echarts.textColor,
            },
          },
          axisPointer: {
            label: {
              formatter: axisPointerFormatter,
            },
          },
          data: [
            '2015-1',
            '2015-2',
            '2015-3',
            '2015-4',
            '2015-5',
            '2015-6',
            '2015-7',
            '2015-8',
            '2015-9',
            '2015-10',
            '2015-11',
            '2015-12',
          ],
        },
      ],
      yAxis: [
        {
          type: 'value',
          axisLine: {
            lineStyle: {
              color: echarts.axisLineColor,
            },
          },
          splitLine: {
            lineStyle: {
              color: echarts.splitLineColor,
            },
          },
          axisLabel: {
            textStyle: {
              color: echarts.textColor,
            },
          },
        },
      ],
      series: [
        {
          name: '2015 Precipitation',
          type: 'line',
          xAxisIndex: 1,
          smooth: true,
          data: [2.6, 5.9, 9.0, 26.4, 28.7, 70.7, 175.6, 182.2, 48.7, 18.8, 6.0, 2.3],
        },
        {
          name: '2016 Precipitation',
          type: 'line',
          smooth: true,
          data: [3.9, 5.9, 11.1, 18.7, 48.3, 69.2, 231.6, 46.6, 55.4, 18.4, 10.3, 0.7],
        },
      ],
    };
  }, [theme, themeOptions]);

  return <EChart option={option} className="echart" style={chartStyle} />;
}

export function EchartsAreaStack() {
  const { theme, themeOptions } = useTheme();
  const option = useMemo(() => {
    const colors = getChartVariables(theme, themeOptions);
    const echarts = colors.echarts;
    return {
      backgroundColor: echarts.bg,
      color: [colors.warningLight, colors.infoLight, colors.dangerLight, colors.successLight, colors.primaryLight],
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'cross',
          label: {
            backgroundColor: echarts.tooltipBackgroundColor,
          },
        },
      },
      legend: {
        data: ['Mail marketing', 'Affiliate advertising', 'Video ad', 'Direct interview', 'Search engine'],
        textStyle: {
          color: echarts.textColor,
        },
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true,
      },
      xAxis: [
        {
          type: 'category',
          boundaryGap: false,
          data: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          axisTick: {
            alignWithLabel: true,
          },
          axisLine: {
            lineStyle: {
              color: echarts.axisLineColor,
            },
          },
          axisLabel: {
            textStyle: {
              color: echarts.textColor,
            },
          },
        },
      ],
      yAxis: [
        {
          type: 'value',
          axisLine: {
            lineStyle: {
              color: echarts.axisLineColor,
            },
          },
          splitLine: {
            lineStyle: {
              color: echarts.splitLineColor,
            },
          },
          axisLabel: {
            textStyle: {
              color: echarts.textColor,
            },
          },
        },
      ],
      series: [
        {
          name: 'Mail marketing',
          type: 'line',
          stack: 'Total amount',
          areaStyle: { normal: { opacity: echarts.areaOpacity } },
          data: [120, 132, 101, 134, 90, 230, 210],
        },
        {
          name: 'Affiliate advertising',
          type: 'line',
          stack: 'Total amount',
          areaStyle: { normal: { opacity: echarts.areaOpacity } },
          data: [220, 182, 191, 234, 290, 330, 310],
        },
        {
          name: 'Video ad',
          type: 'line',
          stack: 'Total amount',
          areaStyle: { normal: { opacity: echarts.areaOpacity } },
          data: [150, 232, 201, 154, 190, 330, 410],
        },
        {
          name: 'Direct interview',
          type: 'line',
          stack: 'Total amount',
          areaStyle: { normal: { opacity: echarts.areaOpacity } },
          data: [320, 332, 301, 334, 390, 330, 320],
        },
        {
          name: 'Search engine',
          type: 'line',
          stack: 'Total amount',
          label: {
            normal: {
              show: true,
              position: 'top',
              textStyle: {
                color: echarts.textColor,
              },
            },
          },
          areaStyle: { normal: { opacity: echarts.areaOpacity } },
          data: [820, 932, 901, 934, 1290, 1330, 1320],
        },
      ],
    };
  }, [theme, themeOptions]);

  return <EChart option={option} className="echart" style={chartStyle} />;
}

export function EchartsBarAnimation() {
  const { theme, themeOptions } = useTheme();
  const option = useMemo(() => {
    const xAxisData: string[] = [];
    const data1: number[] = [];
    const data2: number[] = [];
    for (let i = 0; i < 100; i++) {
      xAxisData.push('Category ' + i);
      data1.push((Math.sin(i / 5) * (i / 5 - 10) + i / 6) * 5);
      data2.push((Math.cos(i / 5) * (i / 5 - 10) + i / 6) * 5);
    }

    const colors = getChartVariables(theme, themeOptions);
    const echarts = colors.echarts;

    return {
      backgroundColor: echarts.bg,
      color: [colors.primaryLight, colors.infoLight],
      legend: {
        data: ['bar', 'bar2'],
        align: 'left',
        textStyle: {
          color: echarts.textColor,
        },
      },
      xAxis: [
        {
          data: xAxisData,
          silent: false,
          axisTick: {
            alignWithLabel: true,
          },
          axisLine: {
            lineStyle: {
              color: echarts.axisLineColor,
            },
          },
          axisLabel: {
            textStyle: {
              color: echarts.textColor,
            },
          },
        },
      ],
      yAxis: [
        {
          axisLine: {
            lineStyle: {
              color: echarts.axisLineColor,
            },
          },
          splitLine: {
            lineStyle: {
              color: echarts.splitLineColor,
            },
          },
          axisLabel: {
            textStyle: {
              color: echarts.textColor,
            },
          },
        },
      ],
      series: [
        {
          name: 'bar',
          type: 'bar',
          data: data1,
          animationDelay: (idx: number) => idx * 10,
        },
        {
          name: 'bar2',
          type: 'bar',
          data: data2,
          animationDelay: (idx: number) => idx * 10 + 100,
        },
      ],
      animationEasing: 'elasticOut',
      animationDelayUpdate: (idx: number) => idx * 5,
    };
  }, [theme, themeOptions]);

  return <EChart option={option} className="echart" style={chartStyle} />;
}

export function EchartsRadar() {
  const { theme, themeOptions } = useTheme();
  const option = useMemo(() => {
    const colors = getChartVariables(theme, themeOptions);
    const echarts = colors.echarts;
    return {
      backgroundColor: echarts.bg,
      color: [colors.danger, colors.warning],
      tooltip: {},
      legend: {
        data: ['Allocated Budget', 'Actual Spending'],
        textStyle: {
          color: echarts.textColor,
        },
      },
      radar: {
        name: {
          textStyle: {
            color: echarts.textColor,
          },
        },
        indicator: [
          { name: 'Sales', max: 6500 },
          { name: 'Administration', max: 16000 },
          { name: 'Information Techology', max: 30000 },
          { name: 'Customer Support', max: 38000 },
          { name: 'Development', max: 52000 },
          { name: 'Marketing', max: 25000 },
        ],
        splitArea: {
          areaStyle: {
            color: 'transparent',
          },
        },
      },
      series: [
        {
          name: 'Budget vs Spending',
          type: 'radar',
          data: [
            {
              value: [4300, 10000, 28000, 35000, 50000, 19000],
              name: 'Allocated Budget',
            },
            {
              value: [5000, 14000, 28000, 31000, 42000, 21000],
              name: 'Actual Spending',
            },
          ],
        },
      ],
    };
  }, [theme, themeOptions]);

  return <EChart option={option} className="echart" style={chartStyle} />;
}

export function ChartsEchartsPage() {
  return (
    <AngularEl tag="ngx-echarts">
      <EchartBox>
        <CardWithChart title="Pie" tag="ngx-echarts-pie"><EchartsPie /></CardWithChart>
        <CardWithChart title="Bar" tag="ngx-echarts-bar"><EchartsBar /></CardWithChart>
        <CardWithChart title="Line" tag="ngx-echarts-line"><EchartsLine /></CardWithChart>
        <CardWithChart title="Multiple x-axis" tag="ngx-echarts-multiple-xaxis"><EchartsMultipleXaxis /></CardWithChart>
        <CardWithChart title="Area Stack" tag="ngx-echarts-area-stack"><EchartsAreaStack /></CardWithChart>
        <CardWithChart title="Bar Animation" tag="ngx-echarts-bar-animation"><EchartsBarAnimation /></CardWithChart>
        <CardWithChart title="Radar" tag="ngx-echarts-radar"><EchartsRadar /></CardWithChart>
      </EchartBox>
    </AngularEl>
  );
}
