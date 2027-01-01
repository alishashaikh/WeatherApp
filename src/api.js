// ▼▼▼ YOUR OPENWEATHERMAP API KEY ▼▼▼
const API_KEY = 'db16dfca305e2cf72ef451db26f19393';
// ▲▲▲

const BASE = 'https://api.openweathermap.org/data/2.5';

async function get(path, params) {
  const query = new URLSearchParams({ ...params, units: 'metric', appid: API_KEY });
  let res;
  try {
    res = await fetch(`${BASE}/${path}?${query}`);
  } catch {
    throw new Error('Could not reach the weather service. Check your internet connection.');
  }
  if (res.status === 404) throw new Error('City not found. Check the spelling and try again.');
  if (res.status === 401) throw new Error('The API key was rejected. A new key can take a few hours to activate.');
  if (res.status === 429) throw new Error('Too many requests. Wait a minute and try again.');
  if (!res.ok) throw new Error('The weather service is unavailable. Try again shortly.');
  return res.json();
}

// params is { q: city } or { lat, lon }
export async function fetchWeather(params) {
  const current = await get('weather', params);
  const { lat, lon } = current.coord;
  const forecast = await get('forecast', { lat, lon });
  return { current, forecast };
}
