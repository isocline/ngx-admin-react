import { useEffect, useMemo, useRef, useState } from 'react';
import { NbCard, NbCardBody, NbCardHeader, NbIcon } from '../../../lib/nb';
import { NbSelect } from '../../../components/NbSelect';
import { EChart } from '../../../lib/charts';
import { useTheme } from '../../../app/ThemeContext';
import {
  getEarningCardData,
  getEarningLiveUpdateCardData,
  getEarningPieChartData,
} from '../../../data';
import { numberWithCommas } from '../../../lib/pipes';
import { buildEarningLineOption, buildEarningPieOption } from '../chartOptions';

const CURRENCIES = ['Bitcoin', 'Tether', 'Ethereum'];

interface EarningState {
  currency: string;
  data: any;
  liveChart: { value: [string, number] }[];
}

function EarningLiveUpdateChart({
  liveChart,
  liveChartRef,
}: {
  liveChart: { value: [string, number] }[];
  liveChartRef: { current: { value: [string, number] }[] };
}) {
  const chartRef = useRef<any>(null);

  // Keep the option builder stable; it always reads the latest data from the ref.
  const option = useMemo(
    () => (themeOptions: any) => {
      return buildEarningLineOption(themeOptions.variables.earningLine, liveChartRef.current);
    },
    [liveChartRef],
  );

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;
    chart.setOption({
      series: [
        {
          data: liveChart,
        },
      ],
    });
  }, [liveChart]);

  return (
    <ngx-earning-live-update-chart className="ngx-scope-ngx-earning-live-update-chart">
      <EChart
        option={option}
        className="echart"
        onReady={(chart) => {
          chartRef.current = chart;
        }}
      />
    </ngx-earning-live-update-chart>
  );
}

function EarningCardFront() {
  const [state, setState] = useState<EarningState>(() => {
    const data = getEarningCardData('Bitcoin');
    return {
      currency: 'Bitcoin',
      data,
      liveChart: [...data.liveChart],
    };
  });
  const liveChartRef = useRef(state.liveChart);
  liveChartRef.current = state.liveChart;

  useEffect(() => {
    const currency = state.currency;
    const interval = setInterval(() => {
      const liveUpdateChartData = getEarningLiveUpdateCardData(currency);
      setState((prev) =>
        prev.currency === currency ? { ...prev, liveChart: [...liveUpdateChartData] } : prev,
      );
    }, 200);

    return () => clearInterval(interval);
  }, [state.currency]);

  const changeCurrency = (currency: string) => {
    if (state.currency !== currency) {
      const data = getEarningCardData(currency);
      setState({
        currency,
        data,
        liveChart: [...data.liveChart],
      });
    }
  };

  const deltaUp = state.data.delta.up;

  return (
    <ngx-earning-card-front className="ngx-scope-ngx-earning-card-front">
      <NbCardHeader>
        <NbSelect
          selected={state.currency}
          options={CURRENCIES.map((currency) => ({ value: currency, label: currency }))}
          onChange={changeCurrency}
          ariaLabel="Currency"
        />
      </NbCardHeader>
      <NbCardBody>
        <div className="chart-info">
          <div>Daily Income</div>
          <div className="h6">{numberWithCommas(state.data.dailyIncome)}</div>
          <div className={`delta ${deltaUp ? 'up' : 'down'}`}>
            <NbIcon
              icon={deltaUp ? 'arrow-up' : 'arrow-down'}
              pack="eva"
              className="direction"
            />
            {' '}
            {state.data.delta.value}%
          </div>
        </div>
        <EarningLiveUpdateChart liveChart={state.liveChart} liveChartRef={liveChartRef} />
      </NbCardBody>
    </ngx-earning-card-front>
  );
}

function EarningCardBack() {
  const { themeOptions } = useTheme();
  const [pieChartData] = useState(() => getEarningPieChartData());
  const [selectedName, setSelectedName] = useState('Bitcoin');

  useEffect(() => {
    setSelectedName('Bitcoin');
  }, [themeOptions]);

  const selectedIndex = Math.max(
    0,
    pieChartData.findIndex((item: any) => item.name === selectedName),
  );
  const selectedData = pieChartData[selectedIndex] ?? pieChartData[0];
  const earningPie: any = themeOptions.variables.earningPie;
  const color =
    selectedIndex === 0
      ? earningPie.firstPieGradientLeft
      : selectedIndex === 1
        ? earningPie.secondPieGradientLeft
        : earningPie.thirdPieGradientLeft;

  const option = useMemo(
    () => (themeOptionsArg: any, themeName?: string) =>
      buildEarningPieOption(themeOptionsArg.variables, pieChartData, themeName),
    [pieChartData],
  );

  const onPieClick = (event: any) => {
    if (event?.name && pieChartData.some((item: any) => item.name === event.name)) {
      setSelectedName(event.name);
    }
  };

  return (
    <ngx-earning-card-back className="ngx-scope-ngx-earning-card-back">
      <NbCardHeader>Earnings</NbCardHeader>
      <NbCardBody>
        <div className="chart-info">
          <div style={{ color }}>{selectedData?.name}</div>
          <div className="time-period caption">Last week:</div>
          <div className="h6">{selectedData?.value}%</div>
        </div>
        <ngx-earning-pie-chart className="ngx-scope-ngx-earning-pie-chart">
          <EChart
            option={option}
            className="echart"
            onClick={onPieClick}
          />
        </ngx-earning-pie-chart>
      </NbCardBody>
    </ngx-earning-card-back>
  );
}

export function EarningCard() {
  const [flipped, setFlipped] = useState(false);
  const toggleView = () => setFlipped((v) => !v);

  return (
    <ngx-earning-card className="ngx-scope-ngx-earning-card">
      <nb-flip-card className={`ngx-scope-nb-flip-card${flipped ? ' flipped' : ''}`}>
        <div className="flipcard-body">
          <div className="front-container">
            <nb-card-front>
              <nb-card className="ngx-scope-nb-card size-tiny">
                <EarningCardFront />
                <NbIcon
                  icon="chevron-right-outline"
                  pack="eva"
                  className="flip-icon"
                  onClick={toggleView}
                />
              </nb-card>
            </nb-card-front>
          </div>
          <div className="back-container">
            <nb-card-back>
              <nb-card className="ngx-scope-nb-card size-tiny">
                <EarningCardBack />
                <NbIcon
                  icon="chevron-right-outline"
                  pack="eva"
                  className="flip-icon"
                  onClick={toggleView}
                />
              </nb-card>
            </nb-card-back>
          </div>
        </div>
      </nb-flip-card>
    </ngx-earning-card>
  );
}
