// @ts-nocheck
// Ported from Angular @core/mock/stats-bar.service.ts (data preserved).
const observableOf = <T,>(value: T): T => value;

export class StatsBarService {

  private statsBarData: number[] = [
    300, 520, 435, 530,
    730, 620, 660, 860,
  ];

  getStatsBarData() {
    return observableOf(this.statsBarData);
  }
}
