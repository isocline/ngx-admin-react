import { useState } from 'react';
import { useTheme } from '../../app/ThemeContext';
import { getHumidityData, getTemperatureData } from '../../data';
import { NbCard } from '../../lib/nb';
import { round } from '../../lib/pipes';
import { SimpleTabs, useStable } from './ui';
import { TemperatureDragger } from './TemperatureDragger';

const MODES = [
  { value: 'cool', icon: 'nb-snowy-circled' },
  { value: 'warm', icon: 'nb-sunny-circled' },
  { value: 'heat', icon: 'nb-flame-circled' },
  { value: 'fan', icon: 'nb-loop-circled' },
];

function ModeRadios({
  name,
  value,
  onChange,
}: {
  name: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <nb-radio-group name={name} className="ngx-scope-nb-radio-group">
      {MODES.map((mode) => (
        <nb-radio key={mode.value} value={mode.value} className="ngx-scope-nb-radio status-basic">
          <label>
            <input
              type="radio"
              className="native-input visually-hidden"
              name={name}
              value={mode.value}
              checked={value === mode.value}
              onChange={() => onChange(mode.value)}
            />
            <span className="outer-circle"></span>
            <span className="inner-circle"></span>
            <span className="text">
              <i className={mode.icon}></i>
            </span>
          </label>
        </nb-radio>
      ))}
    </nb-radio-group>
  );
}

export function Temperature() {
  const { themeOptions } = useTheme();
  const theme = themeOptions.variables.temperature;
  const temperatureData = useStable(() => getTemperatureData());
  const humidityData = useStable(() => getHumidityData());

  const [temperature, setTemperature] = useState<number>(temperatureData.value);
  const [temperatureOff, setTemperatureOff] = useState(false);
  const [temperatureMode, setTemperatureMode] = useState('cool');

  const [humidity, setHumidity] = useState<number>(humidityData.value);
  const [humidityOff, setHumidityOff] = useState(false);
  const [humidityMode, setHumidityMode] = useState('heat');

  const [activeTab, setActiveTab] = useState('temperature');

  const tabs = [
    {
      key: 'temperature',
      title: 'Temperature',
      content: (
        <>
          <div className="slider-container">
            <TemperatureDragger
              value={temperature}
              onChange={setTemperature}
              onPower={(powered) => setTemperatureOff(!powered)}
              min={temperatureData.min}
              max={temperatureData.max}
              disableArcColor={theme.arcEmpty}
              fillColors={theme.arcFill}
              thumbBg={theme.thumbBg}
              thumbBorderColor={theme.thumbBorder}
            >
              <div className={`slider-value-container${temperatureOff ? ' off' : ''}`}>
                <div className="value temperature h1">
                  {temperatureOff ? '--' : round(temperature)}
                </div>
                <div className="desc">Celsius</div>
              </div>
            </TemperatureDragger>
          </div>

          <ModeRadios
            name="temperature-mode"
            value={temperatureMode}
            onChange={setTemperatureMode}
          />
        </>
      ),
    },
    {
      key: 'humidity',
      title: 'Humidity',
      content: (
        <>
          <div className="slider-container">
            <TemperatureDragger
              value={humidity}
              onChange={setHumidity}
              onPower={(powered) => setHumidityOff(!powered)}
              min={humidityData.min}
              max={humidityData.max}
              disableArcColor={theme.arcEmpty}
              fillColors={theme.arcFill}
              thumbBg={theme.thumbBg}
              thumbBorderColor={theme.thumbBorder}
            >
              <div className={`slider-value-container${humidityOff ? ' off' : ''}`}>
                <div className="value humidity h1">
                  {humidityOff ? '--' : round(humidity)}
                </div>
              </div>
            </TemperatureDragger>
          </div>

          <ModeRadios name="humidity-mode" value={humidityMode} onChange={setHumidityMode} />
        </>
      ),
    },
  ];

  return (
    <ngx-temperature className="ngx-scope-unknown-56">
      <NbCard className="size-large" size="large">
        <SimpleTabs tabs={tabs} active={activeTab} onChange={setActiveTab} />
      </NbCard>
    </ngx-temperature>
  );
}
