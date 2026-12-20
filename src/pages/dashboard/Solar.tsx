import { useMemo } from 'react';
import { useTheme } from '../../app/ThemeContext';
import { EChart } from '../../lib/charts';
import { NbCard, NbCardBody, NbCardHeader } from '../../lib/nb';
import { makeLinearGradient } from './ui';

interface SolarProps {
  chartValue: number;
}

export function Solar({ chartValue }: SolarProps) {
  const { theme, themeOptions } = useTheme();

  const option = useMemo(() => {
    const variables = themeOptions.variables;
    const solarTheme = variables.solar;
    const fontSecondary =
      variables.fontSecondary ?? (theme === 'dark' || theme === 'cosmic' ? 'Raleway, sans-serif' : 'Raleway, sans-serif');
    const fgHeading =
      variables.fgHeading ?? (theme === 'dark' || theme === 'cosmic' ? '#ffffff' : '#1a2138');

    return {
      tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b} : {c} ({d}%)',
      },
      series: [
        {
          name: ' ',
          clockWise: true,
          hoverAnimation: false,
          type: 'pie',
          center: ['45%', '50%'],
          radius: solarTheme.radius,
          data: [
            {
              value: chartValue,
              name: ' ',
              label: {
                normal: {
                  position: 'center',
                  formatter: '{d}%',
                  textStyle: {
                    fontSize: '22',
                    fontFamily: fontSecondary,
                    fontWeight: '600',
                    color: fgHeading,
                  },
                },
              },
              tooltip: {
                show: false,
              },
              itemStyle: {
                normal: {
                  color: makeLinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: solarTheme.gradientLeft },
                    { offset: 1, color: solarTheme.gradientRight },
                  ]),
                  shadowColor: solarTheme.shadowColor,
                  shadowBlur: 0,
                  shadowOffsetX: 0,
                  shadowOffsetY: 3,
                },
              },
              hoverAnimation: false,
            },
            {
              value: 100 - chartValue,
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
                  color: solarTheme.secondSeriesFill,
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
          center: ['45%', '50%'],
          radius: solarTheme.radius,
          data: [
            {
              value: chartValue,
              name: ' ',
              label: {
                normal: {
                  position: 'inner',
                  show: false,
                },
              },
              tooltip: {
                show: false,
              },
              itemStyle: {
                normal: {
                  color: makeLinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: solarTheme.gradientLeft },
                    { offset: 1, color: solarTheme.gradientRight },
                  ]),
                  shadowColor: solarTheme.shadowColor,
                  shadowBlur: 7,
                },
              },
              hoverAnimation: false,
            },
            {
              value: 28,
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
                  color: 'none',
                },
              },
            },
          ],
        },
      ],
    };
  }, [chartValue, theme, themeOptions]);

  return (
    <ngx-solar className="ngx-scope-ngx-solar">
      <NbCard className="solar-card size-tiny" size="tiny">
        <NbCardHeader>Solar Energy Consumption</NbCardHeader>
        <NbCardBody>
          <EChart option={option} className="echart" />
          <div className="info">
            <div className="h4 value">6.421 kWh</div>
            <div className="details subtitle-2">
              <span>out of</span> 8.421 kWh
            </div>
          </div>
        </NbCardBody>
      </NbCard>
    </ngx-solar>
  );
}
