import { Outlet } from 'react-router';
import { NbLayout, NbLayoutHeader, NbLayoutColumn, NbLayoutFooter, NbSidebar } from '../../lib/nb';
import { Header } from './Header';
import { Footer } from './Footer';
import { SidebarMenu } from './SidebarMenu';
import { useLayout } from '../LayoutContext';

export function AppLayout() {
  const { sidebarExpanded } = useLayout();
  return (
    <NbLayout windowmode="" className="window-mode with-scroll">
      <div className="scrollable-container">
        <div className="layout">
          <NbLayoutHeader fixed="" className="fixed">
            <nav className="fixed">
              <Header />
            </nav>
          </NbLayoutHeader>
          <div className="layout-container">
            <NbSidebar
              tag="menu-sidebar"
              responsive=""
              className={`menu-sidebar left ${sidebarExpanded ? 'expanded' : 'compacted'}`}
            >
              <div className="main-container main-container-fixed">
                <div className="scrollable">
                  <SidebarMenu />
                </div>
              </div>
            </NbSidebar>
            <div className="content">
              <div className="columns">
                <NbLayoutColumn>
                  <div className="ngx-page-host">
                    <Outlet />
                  </div>
                </NbLayoutColumn>
              </div>
              <NbLayoutFooter fixed="" className="fixed">
                <nav className="fixed">
                  <Footer />
                </nav>
              </NbLayoutFooter>
            </div>
          </div>
        </div>
      </div>
    </NbLayout>
  );
}
