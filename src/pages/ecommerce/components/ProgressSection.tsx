import { useState } from 'react';
import { NbCard, NbCardBody, NbProgressBar } from '../../../lib/nb';
import { getProgressInfoData } from '../../../data';
import { numberWithCommas } from '../../../lib/pipes';

export function ProgressSection() {
  const [progressInfoData] = useState(() => getProgressInfoData());

  return (
    <ngx-progress-section className="ngx-scope-ngx-progress-section">
      <NbCard className="size-medium">
        <NbCardBody>
          {progressInfoData.map((item) => (
            <div className="progress-info" key={item.title}>
              <div className="subtitle">{item.title}</div>
              <div className="h3">{numberWithCommas(item.value)}</div>
              <NbProgressBar className="size-medium status-basic">
                <div className="progress-container">
                  <div
                    className="progress-value"
                    style={{ width: `${item.activeProgress}%` }}
                  ></div>
                </div>
              </NbProgressBar>
              <div className="caption description">
                <bdi>{item.description}</bdi>
              </div>
            </div>
          ))}
        </NbCardBody>
      </NbCard>
    </ngx-progress-section>
  );
}
