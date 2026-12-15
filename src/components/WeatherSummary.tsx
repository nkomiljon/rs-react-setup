import type { Weather } from '../types/SavedLocation';
import type { Units } from '../types/Units';
import { describeWeather } from '../utils/weather';

interface Props {
  weather: Weather;
  units: Units;
  size?: 'large' | 'small';
}

export function WeatherSummary({ weather, units, size = 'small' }: Props) {
  const { label, icon } = describeWeather(weather.code);
  return (
    <div className={`weather-summary weather-summary--${size}`}>
      <span className="weather-icon" aria-hidden="true">
        {icon}
      </span>
      <div>
        <div className="weather-temp">
          {weather.tempC} {units === 'metric' ? '°C' : '°F'}
        </div>
        <div className="weather-label">{label}</div>
      </div>
    </div>
  );
}
