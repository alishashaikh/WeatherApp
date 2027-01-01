import { Droplet, Droplets, Wind } from 'lucide-react';

export default function WeatherDetails({ data: { current, forecast }, unit }) {
  // Highest rain probability over the next 24 hours (eight 3-hour slots).
  const rain = Math.round(Math.max(0, ...forecast.list.slice(0, 8).map((i) => i.pop || 0)) * 100);
  const wind = unit === 'C' ? `${Math.round(current.wind.speed * 3.6)} km/h` : `${Math.round(current.wind.speed * 2.237)} mph`;
  const items = [
    [Droplet, `${rain}%`, 'Rain chance, 24h'],
    [Droplets, `${current.main.humidity}%`, 'Humidity'],
    [Wind, wind, 'Wind speed'],
  ];
  return (
    <div className="details">
      {items.map(([Icon, value, label]) => (
        <div className="item" key={label}><Icon size={24} /><div><strong>{value}</strong><span>{label}</span></div></div>
      ))}
    </div>
  );
}
