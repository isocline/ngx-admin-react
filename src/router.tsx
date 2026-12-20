import { createBrowserRouter, Navigate, Outlet } from 'react-router';
import { AppLayout } from './app/components/AppLayout';
import { EcommercePage } from './pages/ecommerce/EcommercePage';
import { IotDashboardPage } from './pages/dashboard/IotDashboardPage';
import {
  LayoutStepperPage,
  LayoutListPage,
  LayoutInfiniteListPage,
  LayoutAccordionPage,
  LayoutTabsPage,
  LayoutTab1Page,
  LayoutTab2Page,
} from './pages/layout/LayoutPages';
import {
  FormsInputsPage,
  FormsLayoutsPage,
  FormsButtonsPage,
  FormsDatepickerPage,
} from './pages/forms/FormsPages';
import {
  UiGridPage,
  UiIconsPage,
  UiTypographyPage,
  UiSearchFieldsPage,
} from './pages/ui-features/UiPages';
import {
  ModalDialogPage,
  ModalWindowPage,
  ModalPopoverPage,
  ModalTooltipPage,
  ModalToastrPage,
} from './pages/modal/ModalPages';
import {
  ExtraCalendarPage,
  ExtraProgressPage,
  ExtraSpinnerPage,
  ExtraAlertPage,
  ExtraCalendarKitPage,
  ExtraChatPage,
} from './pages/extra/ExtraPages';
import {
  MapsGooglePage,
  MapsLeafletPage,
  MapsBubblePage,
  MapsSearchPage,
} from './pages/maps/MapsPages';
import {
  ChartsEchartsPage,
  ChartsChartjsPage,
  ChartsD3Page,
} from './pages/charts/ChartsPages';
import { EditorsTinymcePage, EditorsCkeditorPage } from './pages/editors/EditorsPages';
import { TablesSmartPage, TablesTreeGridPage } from './pages/tables/TablesPages';
import { NotFoundPage } from './pages/misc/NotFoundPage';
import {
  AuthLoginPage,
  AuthRegisterPage,
  AuthLogoutPage,
  AuthRequestPasswordPage,
  AuthResetPasswordPage,
} from './auth/AuthPages';

function EmptyArea() {
  return <Outlet />;
}

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/pages/dashboard" replace /> },
  {
    path: '/pages',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="dashboard" replace /> },
      { path: 'dashboard', Component: EcommercePage },
      { path: 'iot-dashboard', Component: IotDashboardPage },
      {
        path: 'layout',
        element: <EmptyArea />,
        children: [
          { path: 'stepper', Component: LayoutStepperPage },
          { path: 'list', Component: LayoutListPage },
          { path: 'infinite-list', Component: LayoutInfiniteListPage },
          { path: 'accordion', Component: LayoutAccordionPage },
          {
            path: 'tabs',
            Component: LayoutTabsPage,
            children: [
              { index: true, element: <Navigate to="tab1" replace /> },
              { path: 'tab1', Component: LayoutTab1Page },
              { path: 'tab2', Component: LayoutTab2Page },
            ],
          },
        ],
      },
      {
        path: 'forms',
        element: <EmptyArea />,
        children: [
          { path: 'inputs', Component: FormsInputsPage },
          { path: 'layouts', Component: FormsLayoutsPage },
          { path: 'buttons', Component: FormsButtonsPage },
          { path: 'datepicker', Component: FormsDatepickerPage },
        ],
      },
      {
        path: 'ui-features',
        element: <EmptyArea />,
        children: [
          { path: 'grid', Component: UiGridPage },
          { path: 'icons', Component: UiIconsPage },
          { path: 'typography', Component: UiTypographyPage },
          { path: 'search-fields', Component: UiSearchFieldsPage },
        ],
      },
      {
        path: 'modal-overlays',
        element: <EmptyArea />,
        children: [
          { path: 'dialog', Component: ModalDialogPage },
          { path: 'window', Component: ModalWindowPage },
          { path: 'popover', Component: ModalPopoverPage },
          { path: 'tooltip', Component: ModalTooltipPage },
          { path: 'toastr', Component: ModalToastrPage },
        ],
      },
      {
        path: 'extra-components',
        element: <EmptyArea />,
        children: [
          { path: 'calendar', Component: ExtraCalendarPage },
          { path: 'progress-bar', Component: ExtraProgressPage },
          { path: 'spinner', Component: ExtraSpinnerPage },
          { path: 'alert', Component: ExtraAlertPage },
          { path: 'calendar-kit', Component: ExtraCalendarKitPage },
          { path: 'chat', Component: ExtraChatPage },
        ],
      },
      {
        path: 'maps',
        element: <EmptyArea />,
        children: [
          { path: 'gmaps', Component: MapsGooglePage },
          { path: 'leaflet', Component: MapsLeafletPage },
          { path: 'bubble', Component: MapsBubblePage },
          { path: 'searchmap', Component: MapsSearchPage },
        ],
      },
      {
        path: 'charts',
        element: <EmptyArea />,
        children: [
          { path: 'echarts', Component: ChartsEchartsPage },
          { path: 'chartjs', Component: ChartsChartjsPage },
          { path: 'd3', Component: ChartsD3Page },
        ],
      },
      {
        path: 'editors',
        element: <EmptyArea />,
        children: [
          { path: 'tinymce', Component: EditorsTinymcePage },
          { path: 'ckeditor', Component: EditorsCkeditorPage },
        ],
      },
      {
        path: 'tables',
        element: <EmptyArea />,
        children: [
          { path: 'smart-table', Component: TablesSmartPage },
          { path: 'tree-grid', Component: TablesTreeGridPage },
        ],
      },
      {
        path: 'miscellaneous',
        element: <EmptyArea />,
        children: [{ path: '404', Component: NotFoundPage }],
      },
      { path: '*', Component: NotFoundPage },
    ],
  },
  { path: '/auth', Component: AuthLoginPage },
  { path: '/auth/login', Component: AuthLoginPage },
  { path: '/auth/register', Component: AuthRegisterPage },
  { path: '/auth/logout', Component: AuthLogoutPage },
  { path: '/auth/request-password', Component: AuthRequestPasswordPage },
  { path: '/auth/reset-password', Component: AuthResetPasswordPage },
  { path: '*', element: <Navigate to="/pages" replace /> },
]);
