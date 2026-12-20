// @ts-nocheck
// Ported from Angular @core/mock/stats-progress-bar.service.ts (data preserved).
const observableOf = <T,>(value: T): T => value;

export class StatsProgressBarService {
  private progressInfoData: ProgressInfo[] = [
    {
      title: 'Today’s Profit',
      value: 572900,
      activeProgress: 70,
      description: 'Better than last week (70%)',
    },
    {
      title: 'New Orders',
      value: 6378,
      activeProgress: 30,
      description: 'Better than last week (30%)',
    },
    {
      title: 'New Comments',
      value: 200,
      activeProgress: 55,
      description: 'Better than last week (55%)',
    },
  ];

  getProgressInfoData() {
    return observableOf(this.progressInfoData);
  }
}
