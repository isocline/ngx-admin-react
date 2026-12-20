// @ts-nocheck
// Ported from Angular @core/mock/solar.service.ts (data preserved).
const observableOf = <T,>(value: T): T => value;

export class SolarService {
  private value = 42;

  getSolarData() {
    return observableOf(this.value);
  }
}
