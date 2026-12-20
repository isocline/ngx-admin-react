import { useMemo } from 'react';
import { ChartJs } from '../../lib/charts';
import { useTheme } from '../../app/ThemeContext';
import { getChartVariables, hexToRgbA } from './chartTheme';
import { AngularEl } from './ui';

function randomValue() {
  return Math.round(Math.random() * 100);
}

function ChartCard({ title, tag, children }: { title: string; tag: string; children: React.ReactNode }) {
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

function ChartHost({ type, data, options }: { type: string; data: any; options: any }) {
  return (
    <ChartJs
      type={type}
      data={data}
      options={options}
      className="chart"
      style={{ display: 'block', height: '100%', width: '100%', position: 'relative' }}
    />
  );
}

export function ChartjsPie() {
  const { theme, themeOptions } = useTheme();
  const { data, options } = useMemo(() => {
    const colors = getChartVariables(theme, themeOptions);
    const chartjs = colors.chartjs;
    return {
      data: {
        labels: ['Download Sales', 'In-Store Sales', 'Mail Sales'],
        datasets: [
          {
            data: [300, 500, 100],
            backgroundColor: [colors.primaryLight, colors.infoLight, colors.successLight],
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
        responsive: true,
        scales: {
          xAxes: [{ display: false }],
          yAxes: [{ display: false }],
        },
        legend: {
          labels: {
            fontColor: chartjs.textColor,
          },
        },
      },
    };
  }, [theme, themeOptions]);

  return <ChartHost type="pie" data={data} options={options} />;
}

export function ChartjsBar() {
  const { theme, themeOptions } = useTheme();
  const { data, options } = useMemo(() => {
    const colors = getChartVariables(theme, themeOptions);
    const chartjs = colors.chartjs;
    return {
      data: {
        labels: ['2006', '2007', '2008', '2009', '2010', '2011', '2012'],
        datasets: [
          {
            data: [65, 59, 80, 81, 56, 55, 40],
            label: 'Series A',
            backgroundColor: hexToRgbA(colors.primaryLight, 0.8),
          },
          {
            data: [28, 48, 40, 19, 86, 27, 90],
            label: 'Series B',
            backgroundColor: hexToRgbA(colors.infoLight, 0.8),
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
        responsive: true,
        legend: {
          labels: {
            fontColor: chartjs.textColor,
          },
        },
        scales: {
          xAxes: [
            {
              gridLines: {
                display: false,
                color: chartjs.axisLineColor,
              },
              ticks: {
                fontColor: chartjs.textColor,
              },
            },
          ],
          yAxes: [
            {
              gridLines: {
                display: true,
                color: chartjs.axisLineColor,
              },
              ticks: {
                fontColor: chartjs.textColor,
              },
            },
          ],
        },
      },
    };
  }, [theme, themeOptions]);

  return <ChartHost type="bar" data={data} options={options} />;
}

export function ChartjsLine() {
  const { theme, themeOptions } = useTheme();
  const { data, options } = useMemo(() => {
    const colors = getChartVariables(theme, themeOptions);
    const chartjs = colors.chartjs;
    return {
      data: {
        labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
        datasets: [
          {
            data: [65, 59, 80, 81, 56, 55, 40],
            label: 'Series A',
            backgroundColor: hexToRgbA(colors.primary, 0.3),
            borderColor: colors.primary,
          },
          {
            data: [28, 48, 40, 19, 86, 27, 90],
            label: 'Series B',
            backgroundColor: hexToRgbA(colors.danger, 0.3),
            borderColor: colors.danger,
          },
          {
            data: [18, 48, 77, 9, 100, 27, 40],
            label: 'Series C',
            backgroundColor: hexToRgbA(colors.info, 0.3),
            borderColor: colors.info,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          xAxes: [
            {
              gridLines: {
                display: true,
                color: chartjs.axisLineColor,
              },
              ticks: {
                fontColor: chartjs.textColor,
              },
            },
          ],
          yAxes: [
            {
              gridLines: {
                display: true,
                color: chartjs.axisLineColor,
              },
              ticks: {
                fontColor: chartjs.textColor,
              },
            },
          ],
        },
        legend: {
          labels: {
            fontColor: chartjs.textColor,
          },
        },
      },
    };
  }, [theme, themeOptions]);

  return <ChartHost type="line" data={data} options={options} />;
}

export function ChartjsMultipleXaxis() {
  const { theme, themeOptions } = useTheme();
  const { data, options } = useMemo(() => {
    const colors = getChartVariables(theme, themeOptions);
    const chartjs = colors.chartjs;
    return {
      data: {
        labels: ['January', 'February', 'March', 'April', 'May', 'June'],
        datasets: [
          {
            label: 'dataset - big points',
            data: [randomValue(), randomValue(), randomValue(), randomValue(), randomValue(), randomValue()],
            borderColor: colors.primary,
            backgroundColor: colors.primary,
            fill: false,
            borderDash: [5, 5],
            pointRadius: 8,
            pointHoverRadius: 10,
          },
          {
            label: 'dataset - individual point sizes',
            data: [randomValue(), randomValue(), randomValue(), randomValue(), randomValue(), randomValue()],
            borderColor: colors.dangerLight,
            backgroundColor: colors.dangerLight,
            fill: false,
            borderDash: [5, 5],
            pointRadius: 8,
            pointHoverRadius: 10,
          },
          {
            label: 'dataset - large pointHoverRadius',
            data: [randomValue(), randomValue(), randomValue(), randomValue(), randomValue(), randomValue()],
            borderColor: colors.info,
            backgroundColor: colors.info,
            fill: false,
            pointRadius: 8,
            pointHoverRadius: 10,
          },
          {
            label: 'dataset - large pointHitRadius',
            data: [randomValue(), randomValue(), randomValue(), randomValue(), randomValue(), randomValue()],
            borderColor: colors.success,
            backgroundColor: colors.success,
            fill: false,
            pointRadius: 8,
            pointHoverRadius: 10,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        legend: {
          position: 'bottom',
          labels: {
            fontColor: chartjs.textColor,
          },
        },
        hover: {
          mode: 'index',
        },
        scales: {
          xAxes: [
            {
              display: true,
              scaleLabel: {
                display: true,
                labelString: 'Month',
              },
              gridLines: {
                display: true,
                color: chartjs.axisLineColor,
              },
              ticks: {
                fontColor: chartjs.textColor,
              },
            },
          ],
          yAxes: [
            {
              display: true,
              scaleLabel: {
                display: true,
                labelString: 'Value',
              },
              gridLines: {
                display: true,
                color: chartjs.axisLineColor,
              },
              ticks: {
                fontColor: chartjs.textColor,
              },
            },
          ],
        },
      },
    };
  }, [theme, themeOptions]);

  return <ChartHost type="line" data={data} options={options} />;
}

export function ChartjsBarHorizontal() {
  const { theme, themeOptions } = useTheme();
  const { data, options } = useMemo(() => {
    const colors = getChartVariables(theme, themeOptions);
    const chartjs = colors.chartjs;
    return {
      data: {
        labels: ['January', 'February', 'March', 'April', 'May', 'June'],
        datasets: [
          {
            label: 'Dataset 1',
            backgroundColor: colors.infoLight,
            borderWidth: 1,
            data: [randomValue(), randomValue(), randomValue(), randomValue(), randomValue(), randomValue()],
          },
          {
            label: 'Dataset 2',
            backgroundColor: colors.successLight,
            data: [randomValue(), randomValue(), randomValue(), randomValue(), randomValue(), randomValue()],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        elements: {
          rectangle: {
            borderWidth: 2,
          },
        },
        scales: {
          xAxes: [
            {
              gridLines: {
                display: true,
                color: chartjs.axisLineColor,
              },
              ticks: {
                fontColor: chartjs.textColor,
              },
            },
          ],
          yAxes: [
            {
              gridLines: {
                display: false,
                color: chartjs.axisLineColor,
              },
              ticks: {
                fontColor: chartjs.textColor,
              },
            },
          ],
        },
        legend: {
          position: 'right',
          labels: {
            fontColor: chartjs.textColor,
          },
        },
      },
    };
  }, [theme, themeOptions]);

  return <ChartHost type="horizontalBar" data={data} options={options} />;
}

export function ChartjsRadar() {
  const { theme, themeOptions } = useTheme();
  const { data, options } = useMemo(() => {
    const colors = getChartVariables(theme, themeOptions);
    const chartjs = colors.chartjs;
    return {
      data: {
        labels: ['Eating', 'Drinking', 'Sleeping', 'Designing', 'Coding', 'Cycling', 'Running'],
        datasets: [
          {
            data: [65, 59, 90, 81, 56, 55, 40],
            label: 'Series A',
            borderColor: colors.danger,
            backgroundColor: hexToRgbA(colors.dangerLight, 0.5),
          },
          {
            data: [28, 48, 40, 19, 96, 27, 100],
            label: 'Series B',
            borderColor: colors.warning,
            backgroundColor: hexToRgbA(colors.warningLight, 0.5),
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scaleFontColor: 'white',
        legend: {
          labels: {
            fontColor: chartjs.textColor,
          },
        },
        scale: {
          pointLabels: {
            fontSize: 14,
            fontColor: chartjs.textColor,
          },
          gridLines: {
            color: chartjs.axisLineColor,
          },
          angleLines: {
            color: chartjs.axisLineColor,
          },
        },
      },
    };
  }, [theme, themeOptions]);

  return <ChartHost type="radar" data={data} options={options} />;
}

export function ChartsChartjsPage() {
  return (
    <AngularEl tag="ngx-chartjs">
      <div className="row">
        <ChartCard title="Pie" tag="ngx-chartjs-pie"><ChartjsPie /></ChartCard>
        <ChartCard title="Bar" tag="ngx-chartjs-bar"><ChartjsBar /></ChartCard>
        <ChartCard title="Line" tag="ngx-chartjs-line"><ChartjsLine /></ChartCard>
        <ChartCard title="Multiple x-axis" tag="ngx-chartjs-multiple-xaxis"><ChartjsMultipleXaxis /></ChartCard>
        <ChartCard title="Bar Horizontal" tag="ngx-chartjs-bar-horizontal"><ChartjsBarHorizontal /></ChartCard>
        <ChartCard title="Radar" tag="ngx-chartjs-radar"><ChartjsRadar /></ChartCard>
      </div>
    </AngularEl>
  );
}
