interface WeatherCardProps {
  city: string;
  temperature: number;
  temperatureUnit: string;
  weatherCode: number;
}

export const WeatherCard = ({
  city,
  temperature,
  temperatureUnit,
  weatherCode,
}: WeatherCardProps) => {
  return (
    <div className="weather-card">
      <h2 className="city">{city}</h2>
      <p className="temperature">
        Temperature: {temperature} {temperatureUnit}
      </p>
      <p className="weather-code">Weather Code: {weatherCode}</p>
    </div>
  );
};
