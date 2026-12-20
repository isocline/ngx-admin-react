import { useState } from 'react';
import { NbCard, NbCardHeader, NbIcon, NbList, NbListItem } from '../../../lib/nb';
import { NbSelect } from '../../../components/NbSelect';
import { getUserActivityData } from '../../../data';

const TYPES = ['week', 'month', 'year'];

export function UserActivity() {
  const [type, setType] = useState('month');
  const [userActivity, setUserActivity] = useState<any[]>(() => getUserActivityData('month'));

  const getUserActivity = (period: string) => {
    setType(period);
    setUserActivity(getUserActivityData(period));
  };

  return (
    <ngx-user-activity className="ngx-scope-ngx-user-activity">
      <NbCard className="size-medium">
        <NbCardHeader>
          <span>User Activity</span>
          <NbSelect
            selected={type}
            options={TYPES.map((t) => ({ value: t, label: t }))}
            onChange={getUserActivity}
            ariaLabel="User activity period"
          />
        </NbCardHeader>

        <NbList className="user-activity-list" role="list">
          {userActivity.map((item) => (
            <NbListItem role="listitem" key={item.date}>
              <div className="visited-date">{item.date}</div>
              <div className="visited-pages-count">
                <div className="caption">Pages Visit</div>
                <div className="value">{item.pagesVisitCount}</div>
              </div>
              <div className="visited-percentages">
                <div className="caption">New visits, %</div>
                <div className={`delta value ${item.deltaUp ? 'up' : 'down'}`}>
                  <NbIcon icon={item.deltaUp ? 'arrow-up' : 'arrow-down'} pack="eva" />
                  {' '}
                  {item.newVisits}%
                </div>
              </div>
            </NbListItem>
          ))}
        </NbList>
      </NbCard>
    </ngx-user-activity>
  );
}
