import ForecastCard from './ForecastCard';
import { fiveDays } from '../utils';

export default function WeatherForecast({ data, unit }) {
  return (
    <section className="glass forecast" aria-label="Five-day forecast">
      {fiveDays(data).map((day) => <ForecastCard key={day.key} day={day} unit={unit} />)}
    </section>
  );
}
