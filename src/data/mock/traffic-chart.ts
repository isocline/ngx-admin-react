// @ts-nocheck
// Ported from Angular @core/mock/traffic-chart.service.ts (data preserved).
const observableOf = <T,>(value: T): T => value;

export class TrafficChartService {

  private data: number[] = [
    300, 520, 435, 530,
    730, 620, 660, 860,
  ];

  getTrafficChartData() {
    return observableOf(this.data);
  }
}
