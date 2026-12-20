/*
 * ECharts option builders ported from the Angular e-commerce components.
 * Gradients are created from the global ECharts 4 instance (window.echarts).
 */

function linearGradient(x1: number, y1: number, x2: number, y2: number, stops?: any[]) {
  const ec = (window as any).echarts;
  return new ec.graphic.LinearGradient(x1, y1, x2, y2, stops);
}

export function resolveBaseVariables(variables: any, themeName?: string) {
  const isDark = themeName === 'dark' || themeName === 'cosmic';
  const layoutBg =
    themeName === 'cosmic' ? '#151a30' : themeName === 'dark' ? '#1b1b38' : '#f7f9fc';
  return {
    fontSecondary: variables.fontSecondary ?? 'Raleway, sans-serif',
    fgHeading: variables.fgHeading ?? (isDark ? '#ffffff' : '#1a2138'),
    layoutBg: variables.layoutBg ?? layoutBg,
  };
}

export function buildProfitBarAnimationOption(
  chartVariables: any,
  linesData: { firstLine: number[]; secondLine: number[] },
) {
  return {
    color: [chartVariables.firstAnimationBarColor, chartVariables.secondAnimationBarColor],
    grid: {
      left: 0,
      top: 0,
      right: 0,
      bottom: 0,
    },
    legend: {
      data: ['transactions', 'orders'],
      borderWidth: 0,
      borderRadius: 0,
      itemWidth: 15,
      itemHeight: 15,
      textStyle: {
        color: chartVariables.textColor,
      },
    },
    tooltip: {
      axisPointer: {
        type: 'shadow',
      },
      textStyle: {
        color: chartVariables.tooltipTextColor,
        fontWeight: chartVariables.tooltipFontWeight,
        fontSize: chartVariables.tooltipFontSize,
      },
      position: 'top',
      backgroundColor: chartVariables.tooltipBg,
      borderColor: chartVariables.tooltipBorderColor,
      borderWidth: chartVariables.tooltipBorderWidth,
      formatter: (params: any) => `$ ${Math.round(parseInt(params.value, 10))}`,
      extraCssText: chartVariables.tooltipExtraCss,
    },
    xAxis: [
      {
        data: linesData.firstLine.map((_, index) => index),
        silent: false,
        axisLine: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
        axisTick: {
          show: false,
        },
      },
    ],
    yAxis: [
      {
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
            color: chartVariables.splitLineStyleColor,
            opacity: chartVariables.splitLineStyleOpacity,
            width: chartVariables.splitLineStyleWidth,
          },
        },
      },
    ],
    series: [
      {
        name: 'transactions',
        type: 'bar',
        data: linesData.firstLine,
        animationDelay: (idx: number) => idx * 10,
      },
      {
        name: 'orders',
        type: 'bar',
        data: linesData.secondLine,
        animationDelay: (idx: number) => idx * 10 + 100,
      },
    ],
    animationEasing: 'elasticOut',
    animationDelayUpdate: (idx: number) => idx * 5,
  };
}

export function buildStatsAreaOption(trafficTheme: any, points: number[]) {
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
      formatter: '$ {c0}',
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
            color: linearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: trafficTheme.gradFrom,
              },
              {
                offset: 1,
                color: trafficTheme.gradTo,
              },
            ]),
            opacity: 1,
          },
        },
        data: points,
      },
    ],
  };
}

export function buildEarningLineOption(
  earningLineTheme: any,
  liveUpdateChartData: { value: [string, number] }[],
) {
  return {
    grid: {
      left: 0,
      top: 0,
      right: 0,
      bottom: 0,
    },
    xAxis: {
      type: 'time',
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
        show: false,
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
        show: false,
      },
    },
    tooltip: {
      axisPointer: {
        type: 'shadow',
      },
      textStyle: {
        color: earningLineTheme.tooltipTextColor,
        fontWeight: earningLineTheme.tooltipFontWeight,
        fontSize: earningLineTheme.tooltipFontSize,
      },
      position: 'top',
      backgroundColor: earningLineTheme.tooltipBg,
      borderColor: earningLineTheme.tooltipBorderColor,
      borderWidth: earningLineTheme.tooltipBorderWidth,
      formatter: (params: any) => `$ ${Math.round(parseInt(params.value[1], 10))}`,
      extraCssText: earningLineTheme.tooltipExtraCss,
    },
    series: [
      {
        type: 'line',
        symbol: 'circle',
        sampling: 'average',
        itemStyle: {
          normal: {
            opacity: 0,
          },
          emphasis: {
            opacity: 0,
          },
        },
        lineStyle: {
          normal: {
            width: 0,
          },
        },
        areaStyle: {
          normal: {
            color: linearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: earningLineTheme.gradFrom,
              },
              {
                offset: 1,
                color: earningLineTheme.gradTo,
              },
            ]),
            opacity: 1,
          },
        },
        data: liveUpdateChartData,
      },
    ],
    animation: true,
  };
}

export function buildEarningPieOption(variables: any, values: { value: number; name: string }[], themeName?: string) {
  const earningPie: any = variables.earningPie;
  const base = resolveBaseVariables(variables, themeName);

  const makeItem = (
    item: { value: number; name: string },
    gradients: { left: string; right: string; shadow: string },
  ) => ({
    value: item.value,
    name: item.name,
    label: {
      normal: {
        position: 'center',
        formatter: '',
        textStyle: {
          fontSize: '22',
          fontFamily: base.fontSecondary,
          fontWeight: '600',
          color: base.fgHeading,
        },
      },
    },
    tooltip: {
      show: false,
    },
    itemStyle: {
      normal: {
        color: linearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: gradients.left,
          },
          {
            offset: 1,
            color: gradients.right,
          },
        ]),
        shadowColor: gradients.shadow,
        shadowBlur: 0,
        shadowOffsetX: 0,
        shadowOffsetY: 3,
      },
    },
  });

  return {
    tooltip: {
      trigger: 'item',
      formatter: '',
    },
    series: [
      {
        name: ' ',
        clockWise: true,
        hoverAnimation: false,
        type: 'pie',
        center: earningPie.center,
        radius: earningPie.radius,
        data: [
          makeItem(values[0], {
            left: earningPie.firstPieGradientLeft,
            right: earningPie.firstPieGradientRight,
            shadow: earningPie.firstPieShadowColor,
          }),
          makeItem(values[1], {
            left: earningPie.secondPieGradientLeft,
            right: earningPie.secondPieGradientRight,
            shadow: earningPie.secondPieShadowColor,
          }),
          makeItem(values[2], {
            left: earningPie.thirdPieGradientLeft,
            right: earningPie.thirdPieGradientRight,
            shadow: earningPie.thirdPieShadowColor,
          }),
        ],
      },
    ],
  };
}

export function buildTrafficBarOption(
  trafficTheme: any,
  data: number[],
  labels: string[],
  formatter: string,
) {
  return {
    grid: {
      left: 0,
      top: 0,
      right: 0,
      bottom: 0,
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: labels,
      axisLabel: {
        color: trafficTheme.axisTextColor,
        fontSize: trafficTheme.axisFontSize,
      },
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
    },
    yAxis: {
      show: false,
      axisLine: {
        show: false,
      },
      axisLabel: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      boundaryGap: [0, '5%'],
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
      formatter,
      extraCssText: trafficTheme.tooltipExtraCss,
    },
    series: [
      {
        type: 'bar',
        barWidth: '40%',
        data,
        itemStyle: {
          normal: {
            color: linearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: trafficTheme.gradientFrom,
              },
              {
                offset: 1,
                color: trafficTheme.gradientTo,
              },
            ]),
            opacity: 1,
            shadowColor: trafficTheme.gradientFrom,
            shadowBlur: trafficTheme.shadowBlur,
          },
        },
      },
    ],
  };
}

export function buildOrdersOption(eTheme: any, ordersChartData: any) {
  const chartLabel: string[] = ordersChartData?.chartLabel ?? [];
  const linesData: number[][] = ordersChartData?.linesData ?? [[], [], []];

  const firstLine = {
    type: 'line',
    smooth: true,
    symbolSize: 20,
    itemStyle: {
      normal: {
        opacity: 0,
      },
      emphasis: {
        opacity: 0,
      },
    },
    lineStyle: {
      normal: {
        width: 0,
      },
    },
    areaStyle: {
      normal: {
        color: linearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: eTheme.firstAreaGradFrom,
          },
          {
            offset: 1,
            color: eTheme.firstAreaGradTo,
          },
        ]),
        opacity: 1,
      },
    },
    data: linesData[0] ?? [],
  };

  const secondLine = {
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
        color: linearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: eTheme.secondLineGradFrom,
          },
          {
            offset: 1,
            color: eTheme.secondLineGradTo,
          },
        ]),
      },
    },
    areaStyle: {
      normal: {
        color: linearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: eTheme.secondAreaGradFrom,
          },
          {
            offset: 1,
            color: eTheme.secondAreaGradTo,
          },
        ]),
      },
    },
    data: linesData[1] ?? [],
  };

  const thirdLine = {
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
        color: linearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: eTheme.thirdLineGradFrom,
          },
          {
            offset: 1,
            color: eTheme.thirdLineGradTo,
          },
        ]),
      },
    },
    areaStyle: {
      normal: {
        color: linearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: eTheme.thirdAreaGradFrom,
          },
          {
            offset: 1,
            color: eTheme.thirdAreaGradTo,
          },
        ]),
      },
    },
    data: linesData[2] ?? [],
  };

  return {
    grid: {
      left: 40,
      top: 20,
      right: 0,
      bottom: 40,
    },
    tooltip: {
      trigger: 'item',
      axisPointer: {
        type: 'line',
        lineStyle: {
          color: eTheme.tooltipLineColor,
          width: eTheme.tooltipLineWidth,
        },
      },
      textStyle: {
        color: eTheme.tooltipTextColor,
        fontSize: eTheme.tooltipFontSize,
        fontWeight: eTheme.tooltipFontWeight,
      },
      position: 'top',
      backgroundColor: eTheme.tooltipBg,
      borderColor: eTheme.tooltipBorderColor,
      borderWidth: 1,
      formatter: (params: any) => Math.round(parseInt(params.value, 10)),
      extraCssText: eTheme.tooltipExtraCss,
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      offset: 5,
      data: chartLabel,
      axisTick: {
        show: false,
      },
      axisLabel: {
        color: eTheme.axisTextColor,
        fontSize: eTheme.axisFontSize,
      },
      axisLine: {
        lineStyle: {
          color: eTheme.axisLineColor,
          width: '2',
        },
      },
    },
    yAxis: {
      type: 'value',
      boundaryGap: false,
      axisLine: {
        lineStyle: {
          color: eTheme.axisLineColor,
          width: '1',
        },
      },
      axisLabel: {
        color: eTheme.axisTextColor,
        fontSize: eTheme.axisFontSize,
      },
      axisTick: {
        show: false,
      },
      splitLine: {
        lineStyle: {
          color: eTheme.yAxisSplitLine,
          width: '1',
        },
      },
    },
    series: [firstLine, secondLine, thirdLine],
  };
}

export function buildProfitOption(eTheme: any, profitChartData: any) {
  const chartLabel: string[] = profitChartData?.chartLabel ?? [];
  const data: number[][] = profitChartData?.data ?? [[], [], []];

  return {
    backgroundColor: eTheme.bg,
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
        shadowStyle: {
          color: 'rgba(0, 0, 0, 0.3)',
        },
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
        data: chartLabel,
        axisTick: {
          alignWithLabel: true,
        },
        axisLine: {
          lineStyle: {
            color: eTheme.axisLineColor,
          },
        },
        axisLabel: {
          color: eTheme.axisTextColor,
          fontSize: eTheme.axisFontSize,
        },
      },
    ],
    yAxis: [
      {
        type: 'value',
        axisLine: {
          lineStyle: {
            color: eTheme.axisLineColor,
          },
        },
        splitLine: {
          lineStyle: {
            color: eTheme.splitLineColor,
          },
        },
        axisLabel: {
          color: eTheme.axisTextColor,
          fontSize: eTheme.axisFontSize,
        },
      },
    ],
    series: [
      {
        name: 'Canceled',
        type: 'bar',
        barGap: 0,
        barWidth: '20%',
        itemStyle: {
          normal: {
            color: linearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: eTheme.firstLineGradFrom,
              },
              {
                offset: 1,
                color: eTheme.firstLineGradTo,
              },
            ]),
          },
        },
        data: data[0] ?? [],
      },
      {
        name: 'Payment',
        type: 'bar',
        barWidth: '20%',
        itemStyle: {
          normal: {
            color: linearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: eTheme.secondLineGradFrom,
              },
              {
                offset: 1,
                color: eTheme.secondLineGradTo,
              },
            ]),
          },
        },
        data: data[1] ?? [],
      },
      {
        name: 'All orders',
        type: 'bar',
        barWidth: '20%',
        itemStyle: {
          normal: {
            color: linearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: eTheme.thirdLineGradFrom,
              },
              {
                offset: 1,
                color: eTheme.thirdLineGradTo,
              },
            ]),
          },
        },
        data: data[2] ?? [],
      },
    ],
  };
}

export function buildCountryChartOption(
  countriesTheme: any,
  data: number[],
  labels: string[],
  maxValue: number,
) {
  return {
    grid: {
      left: '3%',
      right: '3%',
      bottom: '3%',
      top: '3%',
      containLabel: true,
    },
    xAxis: {
      axisLabel: {
        color: countriesTheme.chartAxisTextColor,
        fontSize: countriesTheme.chartAxisFontSize,
      },
      axisLine: {
        lineStyle: {
          color: countriesTheme.chartAxisLineColor,
          width: '2',
        },
      },
      axisTick: {
        show: false,
      },
      splitLine: {
        lineStyle: {
          color: countriesTheme.chartAxisSplitLine,
          width: '1',
        },
      },
    },
    yAxis: {
      data: labels,
      axisLabel: {
        color: countriesTheme.chartAxisTextColor,
        fontSize: countriesTheme.chartAxisFontSize,
      },
      axisLine: {
        lineStyle: {
          color: countriesTheme.chartAxisLineColor,
          width: '2',
        },
      },
      axisTick: {
        show: false,
      },
    },
    series: [
      {
        // For shadow
        type: 'bar',
        data: data.map(() => maxValue),
        cursor: 'default',
        itemStyle: {
          normal: {
            color: countriesTheme.chartInnerLineColor,
          },
          opacity: 1,
        },
        barWidth: '40%',
        barGap: '-100%',
        barCategoryGap: '30%',
        animation: false,
        z: 1,
      },
      {
        // For bottom line
        type: 'bar',
        data,
        cursor: 'default',
        itemStyle: {
          normal: {
            color: countriesTheme.chartLineBottomShadowColor,
          },
          opacity: 1,
        },
        barWidth: '40%',
        barGap: '-100%',
        barCategoryGap: '30%',
        z: 2,
      },
      {
        type: 'bar',
        barWidth: '35%',
        data,
        cursor: 'default',
        itemStyle: {
          normal: {
            color: linearGradient(1, 0, 0, 0, [
              {
                offset: 0,
                color: countriesTheme.chartGradientFrom,
              },
              {
                offset: 1,
                color: countriesTheme.chartGradientTo,
              },
            ]),
          },
        },
        z: 3,
      },
    ],
  };
}

export function buildVisitorsOption(eTheme: any, chartData: any) {
  const outerLine: { label: string; value: number }[] = chartData?.outerLine ?? [];
  const innerLine: number[] = chartData?.innerLine ?? [];

  const inner = {
    type: 'line',
    smooth: true,
    symbolSize: 20,
    tooltip: {
      show: false,
      extraCssText: '',
    },
    itemStyle: {
      normal: {
        opacity: 0,
      },
      emphasis: {
        opacity: 0,
      },
    },
    lineStyle: {
      normal: {
        width: eTheme.innerLineWidth,
        type: eTheme.innerLineStyle,
        color: linearGradient(0, 0, 0, 1),
      },
    },
    areaStyle: {
      normal: {
        color: linearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: eTheme.innerAreaGradFrom,
          },
          {
            offset: 1,
            color: eTheme.innerAreaGradTo,
          },
        ]),
        opacity: 1,
      },
    },
    data: innerLine,
  };

  const outer = {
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
        color: linearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: eTheme.lineGradFrom,
          },
          {
            offset: 1,
            color: eTheme.lineGradTo,
          },
        ]),
        shadowColor: eTheme.lineShadow,
        shadowBlur: 6,
        shadowOffsetY: 12,
      },
    },
    areaStyle: {
      normal: {
        color: linearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: eTheme.areaGradFrom,
          },
          {
            offset: 1,
            color: eTheme.areaGradTo,
          },
        ]),
      },
    },
    data: outerLine.map((i) => i.value),
  };

  return {
    grid: {
      left: 40,
      top: 20,
      right: 0,
      bottom: 60,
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
      formatter: (params: any) => Math.round(parseInt(params[0].value, 10)),
      extraCssText: eTheme.tooltipExtraCss,
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      offset: 25,
      data: outerLine.map((i) => i.label),
      axisTick: {
        show: false,
      },
      axisLabel: {
        color: eTheme.axisTextColor,
        fontSize: eTheme.axisFontSize,
      },
      axisLine: {
        lineStyle: {
          color: eTheme.axisLineColor,
          width: '2',
        },
      },
    },
    yAxis: {
      type: 'value',
      boundaryGap: false,
      axisLine: {
        lineStyle: {
          color: eTheme.axisLineColor,
          width: '1',
        },
      },
      axisLabel: {
        color: eTheme.axisTextColor,
        fontSize: eTheme.axisFontSize,
      },
      axisTick: {
        show: false,
      },
      splitLine: {
        lineStyle: {
          color: eTheme.yAxisSplitLine,
          width: '1',
        },
      },
    },
    series: [inner, outer],
  };
}

export function buildVisitorsPieOption(variables: any, value: number, themeName?: string) {
  const visitorsPie: any = variables.visitorsPie;
  const base = resolveBaseVariables(variables, themeName);

  return {
    tooltip: {
      trigger: 'item',
      formatter: '',
    },
    series: [
      {
        name: ' ',
        clockWise: true,
        hoverAnimation: false,
        type: 'pie',
        center: ['50%', '50%'],
        radius: visitorsPie.firstPieRadius,
        data: [
          {
            value,
            name: ' ',
            label: {
              normal: {
                position: 'center',
                formatter: '',
                textStyle: {
                  fontSize: '22',
                  fontFamily: base.fontSecondary,
                  fontWeight: '600',
                  color: base.fgHeading,
                },
              },
            },
            tooltip: {
              show: false,
            },
            itemStyle: {
              normal: {
                color: linearGradient(0, 0, 0, 1, [
                  {
                    offset: 0,
                    color: visitorsPie.firstPieGradientLeft,
                  },
                  {
                    offset: 1,
                    color: visitorsPie.firstPieGradientRight,
                  },
                ]),
                shadowColor: visitorsPie.firstPieShadowColor,
                shadowBlur: 0,
                shadowOffsetX: 0,
                shadowOffsetY: 3,
              },
            },
            hoverAnimation: false,
          },
          {
            value: 100 - value,
            name: ' ',
            tooltip: {
              show: false,
            },
            label: {
              normal: {
                position: 'inner',
              },
            },
            itemStyle: {
              normal: {
                color: base.layoutBg,
              },
            },
          },
        ],
      },
      {
        name: ' ',
        clockWise: true,
        hoverAnimation: false,
        type: 'pie',
        center: ['50%', '50%'],
        radius: visitorsPie.secondPieRadius,
        data: [
          {
            value,
            name: ' ',
            label: {
              normal: {
                position: 'center',
                formatter: '',
                textStyle: {
                  fontSize: '22',
                  fontFamily: base.fontSecondary,
                  fontWeight: '600',
                  color: base.fgHeading,
                },
              },
            },
            tooltip: {
              show: false,
            },
            itemStyle: {
              normal: {
                color: linearGradient(0, 0, 0, 1),
              },
            },
            hoverAnimation: false,
          },
          {
            value: 100 - value,
            name: ' ',
            tooltip: {
              show: false,
            },
            label: {
              normal: {
                position: 'inner',
              },
            },
            itemStyle: {
              normal: {
                color: linearGradient(0, 0, 0, 1, [
                  {
                    offset: 0,
                    color: visitorsPie.secondPieGradientLeft,
                  },
                  {
                    offset: 1,
                    color: visitorsPie.secondPieGradientRight,
                  },
                ]),
                shadowColor: visitorsPie.secondPieShadowColor,
                shadowBlur: 0,
                shadowOffsetX: visitorsPie.shadowOffsetX,
                shadowOffsetY: visitorsPie.shadowOffsetY,
              },
            },
          },
        ],
      },
    ],
  };
}
