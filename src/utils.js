// Shift by the city's UTC offset, then format as UTC to show the city's own time.
const fmt = (unix, offset, options) =>
  new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' }).format(new Date((unix + offset) * 1000));

export const time = (unix, offset) => fmt(unix, offset, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
export const date = (unix, offset, options) => fmt(unix, offset, options);
export const temp = (c, unit) => Math.round(unit === 'C' ? c : (c * 9) / 5 + 32);

export function fiveDays({ current, forecast }) {
  const offset = forecast.city.timezone;
  const days = new Map();
  // Include the current reading so that today is never missing.
  [current, ...forecast.list].forEach((item) => {
    const key = date(item.dt, offset, { year: 'numeric', month: '2-digit', day: '2-digit' });
    const noonGap = Math.abs(((item.dt + offset) % 86400) - 43200);
    const day = days.get(key) || { key, dt: item.dt, offset, min: Infinity, max: -Infinity, noonGap: Infinity };
    day.min = Math.min(day.min, item.main.temp_min);
    day.max = Math.max(day.max, item.main.temp_max);
    if (noonGap < day.noonGap) Object.assign(day, { noonGap, icon: item.weather[0].icon });
    days.set(key, day);
  });
  return [...days.values()].slice(0, 5);
}
