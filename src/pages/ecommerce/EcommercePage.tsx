import { NbLayoutColumn } from '../../lib/nb';
import './ecommerce.css';
import { ProfitCard } from './components/ProfitCard';
import { EarningCard } from './components/EarningCard';
import { TrafficRevealCard } from './components/TrafficRevealCard';
import { ChartsPanel } from './components/ChartsPanel';
import { CountryOrders } from './components/CountryOrders';
import { ProgressSection } from './components/ProgressSection';
import { VisitorsAnalytics } from './components/VisitorsAnalytics';
import { UserActivity } from './components/UserActivity';

export function EcommercePage() {
  return (
    <ngx-ecommerce className="ngx-scope-ngx-ecommerce" dir="ltr">
      <div className="row">
        <div className="col-xxl-5">
          <div className="row">
            <div className="col-md-6">
              <ProfitCard />
            </div>
            <div className="col-md-6">
              <EarningCard />
            </div>
          </div>

          <TrafficRevealCard />
        </div>

        <div className="col-xxl-7">
          <ChartsPanel />
        </div>
      </div>

      <div className="row">
        <div className="col-xxl-9">
          <CountryOrders />
        </div>

        <div className="col-xxl-3">
          <ProgressSection />
        </div>
      </div>

      <div className="row">
        <div className="col-xxl-9">
          <VisitorsAnalytics />
        </div>

        <div className="col-xxl-3">
          <UserActivity />
        </div>
      </div>
    </ngx-ecommerce>
  );
}

export { NbLayoutColumn };
