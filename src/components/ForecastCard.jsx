import WeatherIcon from './WeatherIcon';
import { date, temp } from '../utils';

export default function ForecastCard({ day, unit }) {
  return (
    <article>
      <h2>{date(day.dt, day.offset, { weekday: 'short' })}</h2>
      <span className="muted">{date(day.dt, day.offset, { month: 'short', day: 'numeric' })}</span>
      <WeatherIcon code={day.icon} label="Forecast conditions" />
      <strong>{temp(day.max, unit)}°</strong>
      <span>{temp(day.min, unit)}°</span>
    </article>
  );
}
