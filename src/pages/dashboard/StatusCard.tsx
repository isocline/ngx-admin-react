import { useState } from 'react';
import { NbCard } from '../../lib/nb';

export interface StatusCardProps {
  title: string;
  iconClass: string;
  type: string;
}

export function StatusCard({ title, iconClass, type }: StatusCardProps) {
  const [on, setOn] = useState(true);

  return (
    <ngx-status-card className="ngx-scope-ngx-status-card">
      <NbCard className={on ? '' : 'off'} onClick={() => setOn((value) => !value)}>
        <div className="icon-container">
          <div className={`icon status-${type}`}>
            <i className={iconClass}></i>
          </div>
        </div>

        <div className="details">
          <div className="title h5">{title}</div>
          <div className="status paragraph-2">{on ? 'ON' : 'OFF'}</div>
        </div>
      </NbCard>
    </ngx-status-card>
  );
}
