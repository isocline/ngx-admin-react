// @ts-nocheck
// Ported from Angular @core/mock/temperature-humidity.service.ts (data preserved).
const observableOf = <T,>(value: T): T => value;

export class TemperatureHumidityService {

  private temperatureDate: Temperature = {
    value: 24,
    min: 12,
    max: 30,
  };

  private humidityDate: Temperature = {
    value: 87,
    min: 0,
    max: 100,
  };

  getTemperatureData() {
    return observableOf(this.temperatureDate);
  }

  getHumidityData() {
    return observableOf(this.humidityDate);
  }
}
