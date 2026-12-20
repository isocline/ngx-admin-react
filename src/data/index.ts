import { PeriodsService } from './mock/periods';
import { UserService } from './mock/users';
import { StatsBarService } from './mock/stats-bar';
import { ProfitBarAnimationChartService } from './mock/profit-bar-animation-chart';
import { OrdersChartService } from './mock/orders-chart';
import { ProfitChartService } from './mock/profit-chart';
import { OrdersProfitChartService } from './mock/orders-profit-chart';
import { TrafficBarService } from './mock/traffic-bar';
import { TrafficListService } from './mock/traffic-list';
import { EarningService } from './mock/earning';
import { UserActivityService } from './mock/user-activity';
import { CountryOrderService } from './mock/country-order';
import { StatsProgressBarService } from './mock/stats-progress-bar';
import { VisitorsAnalyticsService } from './mock/visitors-analytics';
import { SecurityCamerasService } from './mock/security-cameras';
import { TemperatureHumidityService } from './mock/temperature-humidity';
import { SolarService } from './mock/solar';
import { TrafficChartService } from './mock/traffic-chart';
import { ElectricityService } from './mock/electricity';
import { SmartTableService } from './mock/smart-table';

const periodsService = new PeriodsService();
const userService = new UserService();
const statsBarService = new StatsBarService();
const profitBarAnimationChartService = new ProfitBarAnimationChartService();
const ordersChartService = new OrdersChartService(periodsService);
const profitChartService = new ProfitChartService(periodsService);
const ordersProfitChartService = new OrdersProfitChartService(ordersChartService, profitChartService);
const trafficBarService = new TrafficBarService(periodsService);
const trafficListService = new TrafficListService(periodsService);
const earningService = new EarningService();
const userActivityService = new UserActivityService(periodsService);
const countryOrderService = new CountryOrderService();
const statsProgressBarService = new StatsProgressBarService();
const visitorsAnalyticsService = new VisitorsAnalyticsService(periodsService);
const securityCamerasService = new SecurityCamerasService();
const temperatureHumidityService = new TemperatureHumidityService();
const solarService = new SolarService();
const trafficChartService = new TrafficChartService();
const electricityService = new ElectricityService();
const smartTableService = new SmartTableService();

export const mockData = {
  periods: periodsService,
  users: userService,
  statsBar: statsBarService,
  profitBarAnimationChart: profitBarAnimationChartService,
  ordersChart: ordersChartService,
  profitChart: profitChartService,
  ordersProfitChart: ordersProfitChartService,
  trafficBar: trafficBarService,
  trafficList: trafficListService,
  earning: earningService,
  userActivity: userActivityService,
  countryOrder: countryOrderService,
  statsProgressBar: statsProgressBarService,
  visitorsAnalytics: visitorsAnalyticsService,
  securityCameras: securityCamerasService,
  temperatureHumidity: temperatureHumidityService,
  solar: solarService,
  trafficChart: trafficChartService,
  electricity: electricityService,
  smartTable: smartTableService,
};

export {
  periodsService,
  userService,
  statsBarService,
  profitBarAnimationChartService,
  ordersChartService,
  profitChartService,
  ordersProfitChartService,
  trafficBarService,
  trafficListService,
  earningService,
  userActivityService,
  countryOrderService,
  statsProgressBarService,
  visitorsAnalyticsService,
  securityCamerasService,
  temperatureHumidityService,
  solarService,
  trafficChartService,
  electricityService,
  smartTableService,
};

export const getUsers = () => userService.getUsers();
export const getContacts = () => userService.getContacts();
export const getRecentUsers = () => userService.getRecentUsers();
export const getStatsBarData = () => statsBarService.getStatsBarData();
export const getProfitBarAnimationData = () => profitBarAnimationChartService.getChartData();
export const getOrdersChartData = (period: string) => ordersChartService.getOrdersChartData(period);
export const getProfitChartData = (period: string) => profitChartService.getProfitChartData(period);
export const getOrderProfitChartSummary = () => ordersProfitChartService.getOrderProfitChartSummary();
export const getTrafficBarData = (period: string) => trafficBarService.getTrafficBarData(period);
export const getTrafficListData = (period: string) => trafficListService.getTrafficListData(period);
export const getEarningPieChartData = () => earningService.getEarningPieChartData();
export const getEarningCardData = (currency: string) => earningService.getEarningCardData(currency);
export const getEarningLiveUpdateCardData = (currency: string) => earningService.getEarningLiveUpdateCardData(currency);
export const getUserActivityData = (period: string) => userActivityService.getUserActivityData(period);
export const getCountriesCategories = () => countryOrderService.getCountriesCategories();
export const getCountriesCategoriesData = (country: string) => countryOrderService.getCountriesCategoriesData(country);
export const getProgressInfoData = () => statsProgressBarService.getProgressInfoData();
export const getInnerLineChartData = () => visitorsAnalyticsService.getInnerLineChartData();
export const getOutlineLineChartData = () => visitorsAnalyticsService.getOutlineLineChartData();
export const getPieChartData = () => visitorsAnalyticsService.getPieChartData();
export const getCamerasData = () => securityCamerasService.getCamerasData();
export const getTemperatureData = () => temperatureHumidityService.getTemperatureData();
export const getHumidityData = () => temperatureHumidityService.getHumidityData();
export const getSolarData = () => solarService.getSolarData();
export const getTrafficChartData = () => trafficChartService.getTrafficChartData();
export const getElectricityListData = () => electricityService.getListData();
export const getElectricityChartData = () => electricityService.getChartData();
export const getSmartTableData = () => smartTableService.getData();
