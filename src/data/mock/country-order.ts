// @ts-nocheck
// Ported from Angular @core/mock/country-order.service.ts (data preserved).
const observableOf = <T,>(value: T): T => value;

export class CountryOrderService {

  private countriesCategories = [
    'Sofas',
    'Furniture',
    'Lighting',
    'Tables',
    'Textiles',
  ];
  private countriesCategoriesLength = this.countriesCategories.length;
  private generateRandomData(nPoints: number): number[] {
    return Array.from(Array(nPoints)).map(() => {
      return Math.round(Math.random() * 20);
    });
  }

  getCountriesCategories() {
    return observableOf(this.countriesCategories);
  }

  getCountriesCategoriesData(country: string) {
    return observableOf(this.generateRandomData(this.countriesCategoriesLength));
  }
}
