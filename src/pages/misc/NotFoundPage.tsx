import { useNavigate } from 'react-router';
import { NbCard, NbCardBody } from '../../lib/nb';

export function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <ngx-not-found className="ngx-scope-ngx-not-found">
      <div className="row">
        <div className="col-md-12">
          <NbCard>
            <NbCardBody>
              <div className="not-found">
                <div className="title">404</div>
                <div className="sub-title">Page Not Found</div>
                <a
                  href="#"
                  className="link"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/pages/dashboard');
                  }}
                >
                  Back to Home
                </a>
              </div>
            </NbCardBody>
          </NbCard>
        </div>
      </div>
    </ngx-not-found>
  );
}
