// @ts-nocheck
// Ported from Angular @core/mock/orders-profit-chart.service.ts (data preserved).
const observableOf = <T,>(value: T): T => value;

export class OrdersProfitChartService {

  private summary = [
    {
      title: 'Marketplace',
      value: 3654,
    },
    {
      title: 'Last Month',
      value: 946,
    },
    {
      title: 'Last Week',
      value: 654,
    },
    {
      title: 'Today',
      value: 230,
    },
  ];

  constructor(private ordersChartService: OrdersChartData,
              private profitChartService: ProfitChartData) {

  }

  getOrderProfitChartSummary() {
    return observableOf(this.summary);
  }

  getOrdersChartData(period: string) {
    return observableOf(this.ordersChartService.getOrdersChartData(period));
  }

  getProfitChartData(period: string) {
    return observableOf(this.profitChartService.getProfitChartData(period));
  }
}
