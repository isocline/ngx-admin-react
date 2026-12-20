import { useMemo, useState } from 'react';
import {
  NbCard,
  NbCardBody,
  NbCardHeader,
  NbIcon,
  NbList,
  NbListItem,
} from '../../../lib/nb';
import { NbSelect } from '../../../components/NbSelect';
import { EChart } from '../../../lib/charts';
import { getTrafficBarData, getTrafficListData } from '../../../data';
import { buildTrafficBarOption } from '../chartOptions';

const PERIODS = ['week', 'month', 'year'];

function TrafficCardsHeader({
  type,
  onPeriodChange,
}: {
  type: string;
  onPeriodChange: (period: string) => void;
}) {
  return (
    <ngx-traffic-cards-header className="ngx-scope-ngx-traffic-cards-header">
      <NbCardHeader>
        <span>Traffic</span>
        <NbSelect
          selected={type}
          options={PERIODS.map((period) => ({ value: period, label: period }))}
          onChange={onPeriodChange}
          ariaLabel="Traffic period"
        />
      </NbCardHeader>
    </ngx-traffic-cards-header>
  );
}

function TrafficBar({
  barData,
  successDelta,
}: {
  barData: { prevDate: string; prevValue: number; nextDate: string; nextValue: number };
  successDelta: boolean;
}) {
  return (
    <ngx-traffic-bar className="ngx-scope-ngx-traffic-bar">
      <span className="value-prev caption">{barData.prevDate}</span>
      <div className="progress-line-container" style={{ height: `${barData.prevValue}%` }}>
        <div className="progress-line-prev"></div>
      </div>
      <div className="progress-line-container" style={{ height: `${barData.nextValue}%` }}>
        <div className={`progress-line-now ${successDelta ? 'success' : 'failure'}`}></div>
      </div>
      <span className="value-now caption">{barData.nextDate}</span>
    </ngx-traffic-bar>
  );
}

function TrafficFrontCard({ frontCardData }: { frontCardData: any[] }) {
  return (
    <ngx-traffic-front-card className="ngx-scope-ngx-traffic-front-card">
      <NbList role="list">
        {frontCardData.map((item) => (
          <NbListItem className="item" role="listitem" key={item.date}>
            <span>{item.date}</span>
            <span>{item.value}</span>
            <span className={`delta ${item.delta.up ? 'up' : 'down'}`}>
              <NbIcon icon={item.delta.up ? 'arrow-up' : 'arrow-down'} pack="eva" />
              {' '}
              {item.delta.value}%
            </span>
            <TrafficBar barData={item.comparison} successDelta={item.delta.up} />
          </NbListItem>
        ))}
      </NbList>
    </ngx-traffic-front-card>
  );
}

function TrafficBarChart({
  data,
  labels,
  formatter,
}: {
  data: number[];
  labels: string[];
  formatter: string;
}) {
  const option = useMemo(
    () => (themeOptions: any) =>
      buildTrafficBarOption(themeOptions.variables.trafficBarEchart, data, labels, formatter),
    [data, labels, formatter],
  );

  return (
    <ngx-traffic-bar-chart>
      <EChart option={option} className="echart" />
    </ngx-traffic-bar-chart>
  );
}

function TrafficBackCard({ trafficBarData }: { trafficBarData: any }) {
  return (
    <ngx-traffic-back-card className="ngx-scope-ngx-traffic-back-card">
      <NbCardBody>
        <TrafficBarChart
          data={trafficBarData.data}
          labels={trafficBarData.labels}
          formatter={trafficBarData.formatter}
        />
      </NbCardBody>
    </ngx-traffic-back-card>
  );
}

export function TrafficRevealCard() {
  const [period, setPeriod] = useState('week');
  const [revealed, setRevealed] = useState(false);
  const [trafficListData, setTrafficListData] = useState<any[]>(() => getTrafficListData('week'));
  const [trafficBarData, setTrafficBarData] = useState<any>(() => getTrafficBarData('week'));

  const toggleView = () => setRevealed((v) => !v);

  const setPeriodAndGetData = (value: string) => {
    setPeriod(value);
    setTrafficListData(getTrafficListData(value));
    setTrafficBarData(getTrafficBarData(value));
  };

  return (
    <ngx-traffic-reveal-card className="ngx-scope-ngx-traffic-reveal-card">
      <nb-reveal-card className={`ngx-scope-nb-reveal-card${revealed ? ' revealed' : ''}`}>
        <nb-card-front>
          <NbCard className="size-small">
            <TrafficCardsHeader type={period} onPeriodChange={setPeriodAndGetData} />
            <TrafficFrontCard frontCardData={trafficListData} />
            <NbIcon
              className="toggle-icon"
              icon="chevron-up-outline"
              pack="eva"
              onClick={toggleView}
            />
          </NbCard>
        </nb-card-front>
        <div className="second-card-container">
          <nb-card-back>
            <NbCard className="size-small">
              <TrafficCardsHeader type={period} onPeriodChange={setPeriodAndGetData} />
              <TrafficBackCard trafficBarData={trafficBarData} />
              <NbIcon
                className="toggle-icon"
                icon="chevron-down-outline"
                pack="eva"
                onClick={toggleView}
              />
            </NbCard>
          </nb-card-back>
        </div>
      </nb-reveal-card>
    </ngx-traffic-reveal-card>
  );
}
