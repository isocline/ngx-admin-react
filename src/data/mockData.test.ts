import { describe, expect, it } from 'vitest';
import {
  getCamerasData,
  getContacts,
  getCountriesCategories,
  getElectricityChartData,
  getElectricityListData,
  getHumidityData,
  getOrderProfitChartSummary,
  getOrdersChartData,
  getProgressInfoData,
  getSmartTableData,
  getSolarData,
  getStatsBarData,
  getTemperatureData,
  getTrafficBarData,
  getTrafficChartData,
  getTrafficListData,
  getUsers,
} from './index';

describe('ported mock data', () => {
  it('returns users and contacts with original shapes', () => {
    expect(getUsers().nick).toEqual({ name: 'Nick Jones', picture: 'assets/images/nick.png' });
    expect(getContacts()).toHaveLength(6);
    expect(getContacts()[0]).toEqual({
      user: { name: 'Nick Jones', picture: 'assets/images/nick.png' },
      type: 'mobile',
    });
  });

  it('returns e-commerce chart data for every period', () => {
    for (const period of ['week', 'month', 'year']) {
      const orders = getOrdersChartData(period);
      expect(orders.linesData).toHaveLength(3);
      expect(orders.chartLabel.length).toBeGreaterThan(0);
      expect(orders.linesData[0].length).toBeGreaterThan(0);
    }
    const summary = getOrderProfitChartSummary();
    expect(summary.map((s: any) => s.title)).toEqual(['Marketplace', 'Last Month', 'Last Week', 'Today']);
    expect(summary[0].value).toBe(3654);
  });

  it('returns traffic data for each period', () => {
    expect(getTrafficBarData('week').labels).toEqual(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']);
    expect(getTrafficListData('week')).toHaveLength(7);
    expect(getTrafficChartData()).toEqual([300, 520, 435, 530, 730, 620, 660, 860]);
  });

  it('returns IoT dashboard values', () => {
    expect(getTemperatureData()).toEqual({ value: 24, min: 12, max: 30 });
    expect(getHumidityData()).toEqual({ value: 87, min: 0, max: 100 });
    expect(getSolarData()).toBe(42);
    expect(getCamerasData()).toHaveLength(4);
    expect(getElectricityListData()).toHaveLength(3);
    expect(getElectricityChartData()).toHaveLength(47);
  });

  it('returns remaining mock datasets', () => {
    expect(getStatsBarData()).toHaveLength(8);
    expect(getCountriesCategories()).toEqual(['Sofas', 'Furniture', 'Lighting', 'Tables', 'Textiles']);
    expect(getProgressInfoData()).toHaveLength(3);
    expect(getSmartTableData()).toHaveLength(60);
    expect(getSmartTableData()[0]).toMatchObject({ id: 1, firstName: 'Mark', lastName: 'Otto' });
  });
});
