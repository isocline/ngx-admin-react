import { useMemo, useState } from 'react';
import { NbCard, NbCardBody, NbCardHeader, NbIcon } from '../../../lib/nb';
import { EChart } from '../../../lib/charts';
import { getProfitBarAnimationData, getStatsBarData } from '../../../data';
import {
  buildProfitBarAnimationOption,
  buildStatsAreaOption,
} from '../chartOptions';

function StatsBarAnimationChart({
  linesData,
}: {
  linesData: { firstLine: number[]; secondLine: number[] };
}) {
  const option = useMemo(
    () => (themeOptions: any) =>
      buildProfitBarAnimationOption(themeOptions.variables.profitBarAnimationEchart, linesData),
    [linesData],
  );

  return (
    <ngx-stats-bar-animation-chart>
      <EChart option={option} className="echart" />
    </ngx-stats-bar-animation-chart>
  );
}

function StatsCardFront() {
  const linesData = getProfitBarAnimationData();

  return (
    <ngx-stats-card-front className="ngx-scope-ngx-stats-card-front">
      <NbCardHeader>
        <i className="ion-social-usd"></i>
        <span className="title">Profit</span>
      </NbCardHeader>
      <NbCardBody>
        <StatsBarAnimationChart linesData={linesData} />
      </NbCardBody>
    </ngx-stats-card-front>
  );
}

function StatsAreaChart({ points }: { points: number[] }) {
  const option = useMemo(
    () => (themeOptions: any) => buildStatsAreaOption(themeOptions.variables.traffic, points),
    [points],
  );

  return (
    <ngx-stats-ares-chart className="ngx-scope-ngx-stats-ares-chart">
      <EChart option={option} className="echart" />
    </ngx-stats-ares-chart>
  );
}

function StatsCardBack() {
  const chartData = getStatsBarData();

  return (
    <ngx-stats-card-back className="ngx-scope-ngx-stats-card-back">
      <NbCardHeader>
        <i className="ion-social-usd"></i>
        <span className="title">Profit</span>
      </NbCardHeader>
      <NbCardBody>
        <div className="info">
          <div className="period">
            <div className="caption">Jun 1 - Jun 30</div>
            <div className="label">
              <span className="currency">$</span>300
            </div>
          </div>
          <div className="period latest">
            <div className="caption">Jul 1 - Jul 31</div>
            <div className="label">
              <span className="currency">$</span>860
            </div>
          </div>
        </div>
        <StatsAreaChart points={chartData} />
      </NbCardBody>
    </ngx-stats-card-back>
  );
}

export function ProfitCard() {
  const [flipped, setFlipped] = useState(false);
  const toggleView = () => setFlipped((v) => !v);

  return (
    <ngx-profit-card className="ngx-scope-ngx-profit-card">
      <nb-flip-card className={`ngx-scope-nb-flip-card${flipped ? ' flipped' : ''}`}>
        <div className="flipcard-body">
          <div className="front-container">
            <nb-card-front>
              <NbCard className="size-tiny">
                <StatsCardFront />
                <NbIcon
                  icon="chevron-right-outline"
                  pack="eva"
                  className="flip-icon"
                  onClick={toggleView}
                />
              </NbCard>
            </nb-card-front>
          </div>
          <div className="back-container">
            <nb-card-back>
              <NbCard className="size-tiny">
                <StatsCardBack />
                <NbIcon
                  icon="chevron-right-outline"
                  pack="eva"
                  className="flip-icon"
                  onClick={toggleView}
                />
              </NbCard>
            </nb-card-back>
          </div>
        </div>
      </nb-flip-card>
    </ngx-profit-card>
  );
}
