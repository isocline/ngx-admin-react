import './dashboard.css';
import { useTheme } from '../../app/ThemeContext';
import { getSolarData } from '../../data';
import { Contacts } from './Contacts';
import { Electricity } from './Electricity';
import { Kitten } from './Kitten';
import { Rooms } from './Rooms';
import { SecurityCameras } from './SecurityCameras';
import { Solar } from './Solar';
import { StatusCard, type StatusCardProps } from './StatusCard';
import { Temperature } from './Temperature';
import { Traffic } from './Traffic';
import { Weather } from './Weather';

export function IotDashboardPage() {
  const { theme } = useTheme();
  const solarValue = getSolarData();

  const commonStatusCards: StatusCardProps[] = [
    { title: 'Light', iconClass: 'nb-lightbulb', type: 'primary' },
    { title: 'Roller Shades', iconClass: 'nb-roller-shades', type: 'success' },
    { title: 'Wireless Audio', iconClass: 'nb-audio', type: 'info' },
    { title: 'Coffee Maker', iconClass: 'nb-coffee-maker', type: 'warning' },
  ];

  const corporateStatusCards: StatusCardProps[] = [
    { title: 'Light', iconClass: 'nb-lightbulb', type: 'warning' },
    { title: 'Roller Shades', iconClass: 'nb-roller-shades', type: 'primary' },
    { title: 'Wireless Audio', iconClass: 'nb-audio', type: 'danger' },
    { title: 'Coffee Maker', iconClass: 'nb-coffee-maker', type: 'info' },
  ];

  const statusCards = theme === 'corporate' ? corporateStatusCards : commonStatusCards;

  return (
    <ngx-dashboard className="ngx-scope-ngx-dashboard" dir="ltr">
      <div className="row">
        {statusCards.map((statusCard) => (
          <div key={statusCard.title} className="col-xxxl-3 col-md-6">
            <StatusCard
              title={statusCard.title}
              iconClass={statusCard.iconClass}
              type={statusCard.type}
            />
          </div>
        ))}
      </div>

      <div className="row">
        <div className="col-xxxl-3 col-xxl-4 col-lg-5 col-md-6">
          <Temperature />
        </div>

        <div className="col-xxxl-9 col-xxl-8 col-lg-7 col-md-6">
          <Electricity />
        </div>
      </div>

      <div className="row">
        <div className="col-xxxl-9 col-xl-12">
          <Rooms />
        </div>

        <div className="col-xxxl-3 col-xxl-4 col-lg-7 col-md-6">
          <Contacts />
        </div>

        <div className="col-xxxl-3 col-xxl-4 col-lg-5 col-md-6">
          <Solar chartValue={solarValue} />

          <Kitten />
        </div>

        <div className="col-xxxl-3 col-xxl-4 col-md-5">
          <Traffic />
          <Weather />
        </div>

        <div className="col-xxxl-6 col-xxl-12 col-md-7">
          <SecurityCameras />
        </div>
      </div>
    </ngx-dashboard>
  );
}
