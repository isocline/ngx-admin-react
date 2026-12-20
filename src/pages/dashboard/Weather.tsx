import { NbCard, NbCardBody, NbIcon } from '../../lib/nb';

export function Weather() {
  return (
    <ngx-weather className="ngx-scope-ngx-weather">
      <NbCard className="size-medium" size="medium">
        <NbCardBody>
          <span className="h3 location">New York</span>
          <span className="date">Mon 29 May</span>

          <div className="today">
            <span className="today-temperature h1">20°</span>
            <NbIcon icon="sun-outline" pack="eva" className="today-icon" />
          </div>

          <div className="today-details">
            <div className="parameter">
              <span className="caption parameter-name">max</span>
              <span className="parameter-value">23°</span>
            </div>
            <div className="parameter">
              <span className="caption parameter-name">min</span>
              <span className="parameter-value">19°</span>
            </div>
            <div className="parameter">
              <span className="caption parameter-name">wind</span>
              <span className="parameter-value">4 km/h</span>
            </div>
            <div className="parameter">
              <span className="caption parameter-name">hum</span>
              <span className="parameter-value">87%</span>
            </div>
          </div>

          <div className="weekly-forecast">
            <div className="day">
              <span className="caption">Sun</span>
              <i className="weather-icon ion-ios-cloudy-outline"></i>
              <span className="temperature">17°</span>
            </div>
            <div className="day">
              <span className="caption">Mon</span>
              <i className="weather-icon ion-ios-sunny-outline"></i>
              <span className="temperature">19°</span>
            </div>
            <div className="day">
              <span className="caption">Tue</span>
              <i className="weather-icon ion-ios-rainy-outline"></i>
              <span className="temperature">22°</span>
            </div>
            <div className="day">
              <span className="caption">Wed</span>
              <i className="weather-icon ion-ios-partlysunny-outline"></i>
              <span className="temperature">21°</span>
            </div>
          </div>
        </NbCardBody>
      </NbCard>
    </ngx-weather>
  );
}
