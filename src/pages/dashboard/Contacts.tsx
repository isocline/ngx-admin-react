import { useState } from 'react';
import { NbCard, NbIcon, NbList, NbListItem } from '../../lib/nb';
import { getContacts, getRecentUsers } from '../../data';
import { formatShortTime, NbUser, SimpleTabs, useStable } from './ui';

export function Contacts() {
  const contacts = useStable(() => getContacts());
  const recent = useStable(() => getRecentUsers());
  const [activeTab, setActiveTab] = useState('contacts');

  const tabs = [
    {
      key: 'contacts',
      title: 'Contacts',
      content: (
        <NbList>
          {contacts.map((c: any, index: number) => (
            <NbListItem key={`${c.user.name}-${index}`} className="contact">
              <NbUser picture={c.user.picture} name={c.user.name} title={c.type} />
              <NbIcon icon="phone-outline" pack="eva" />
            </NbListItem>
          ))}
        </NbList>
      ),
    },
    {
      key: 'recent',
      title: 'Recent',
      content: (
        <NbList>
          {recent.map((c: any, index: number) => (
            <NbListItem key={`${c.user.name}-${index}`} className="contact">
              <NbUser picture={c.user.picture} name={c.user.name} title={c.type} />
              <span className="caption">{formatShortTime(c.time)}</span>
            </NbListItem>
          ))}
        </NbList>
      ),
    },
  ];

  return (
    <ngx-contacts className="ngx-scope-ngx-contacts">
      <NbCard className="size-giant" size="giant">
        <SimpleTabs tabs={tabs} active={activeTab} onChange={setActiveTab} />
      </NbCard>
    </ngx-contacts>
  );
}
