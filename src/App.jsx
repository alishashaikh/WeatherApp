import { useCallback, useEffect, useRef, useState } from 'react';
import { LoaderCircle } from 'lucide-react';
import { fetchWeather } from './api';
import Navbar from './components/Navbar';
import RecentSearches from './components/RecentSearches';
import CurrentWeather from './components/CurrentWeather';
import SunInformation from './components/SunInformation';
import WeatherDetails from './components/WeatherDetails';
import WeatherForecast from './components/WeatherForecast';

const DEFAULT_CITY = 'Kyiv';
const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [unit, setUnit] = useState(() => load('unit', 'C'));
  const [theme, setTheme] = useState(() => load('theme', 'light'));
  const [recent, setRecent] = useState(() => load('recent', []));
  const [now, setNow] = useState(Date.now());
  const latest = useRef(0); // ignores responses from older requests

  const search = useCallback(async (params, id = ++latest.current) => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchWeather(params);
      if (id !== latest.current) return;
      setData(result);
      const { name, sys } = result.current;
      const label = [name, sys.country].filter(Boolean).join(',');
      if (params.q) setRecent((list) => [label, ...list.filter((c) => c !== label)].slice(0, 5));
    } catch (e) {
      if (id === latest.current) setError(e.message);
    } finally {
      if (id === latest.current) setLoading(false);
    }
  }, []);

  const locate = useCallback((fallback) => {
    const id = ++latest.current;
    const fail = (message) => {
      if (id !== latest.current) return;
      if (fallback) search({ q: DEFAULT_CITY }, id);
      else { setError(message); setLoading(false); }
    };
    setLoading(true);
    setError('');
    if (!navigator.geolocation) return fail('This browser does not support location. Search for a city instead.');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => { if (id === latest.current) search({ lat: coords.latitude, lon: coords.longitude }, id); },
      () => fail('Location is unavailable. Allow location access or search for a city.'),
      { timeout: 8000 }
    );
  }, [search]);

  useEffect(() => { locate(true); }, [locate]);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem('unit', JSON.stringify(unit));
      localStorage.setItem('theme', JSON.stringify(theme));
      localStorage.setItem('recent', JSON.stringify(recent));
    } catch { /* storage blocked: settings last for this visit only */ }
  }, [unit, theme, recent]);

  return (
    <div className={`app ${theme}`}>
      <main>
        <Navbar unit={unit} setUnit={setUnit} theme={theme} setTheme={setTheme}
          onSearch={(q) => search({ q })} onLocate={() => locate(false)} />
        <RecentSearches items={recent} onSelect={(q) => search({ q })} onClear={() => setRecent([])} />
        {error && <p className="notice glass" role="alert">{error}</p>}
        {loading && <p className="notice glass" role="status"><LoaderCircle className="spin" size={18} /> Loading weather</p>}
        {data && (
          <>
            <section className="glass card">
              <CurrentWeather data={data.current} unit={unit} now={now} />
              <div className="right">
                <SunInformation data={data.current} now={now} />
                <WeatherDetails data={data} unit={unit} />
              </div>
            </section>
            <WeatherForecast data={data} unit={unit} />
          </>
        )}
      </main>
    </div>
  );
}
