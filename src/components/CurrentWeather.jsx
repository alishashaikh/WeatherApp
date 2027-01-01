import { MapPin } from 'lucide-react';
import WeatherIcon from './WeatherIcon';
import { date, temp } from '../utils';

const countries = new Intl.DisplayNames(['en'], { type: 'region' });

export default function CurrentWeather({ data, unit, now }) {
  const { name, sys, timezone, weather, main } = data;
  return (
    <div className="left">
      <h1><MapPin size={28} fill="currentColor" /> {name}{sys.country && `, ${countries.of(sys.country)}`}</h1>
      <p className="date">{date(now / 1000, timezone, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</p>
      <WeatherIcon code={weather[0].icon} label={weather[0].description} size={160} />
      <p className="condition">{weather[0].description}</p>
      <p className="temp">{temp(main.temp, unit)}<sup>°{unit}</sup></p>
      <p className="muted">Feels like {temp(main.feels_like, unit)}°{unit}</p>
    </div>
  );
}
