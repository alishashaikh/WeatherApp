// Soft white icons matching the reference, chosen by OpenWeatherMap icon code.
const CLOUD = 'M26 62a17 17 0 0 1-1-34 24 24 0 0 1 45-4 19 19 0 0 1 5 38Z';

export default function WeatherIcon({ code, label, size = 56 }) {
  const type = code.slice(0, 2);
  const night = code.endsWith('n');
  const clear = type === '01';
  const orb = night ? '#dfe6ff' : '#ffb63d';
  return (
    <svg width={size} height={size * 0.85} viewBox="0 0 100 85" role="img" aria-label={label}>
      <defs>
        <linearGradient id="cloud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#c9c7d4" />
        </linearGradient>
      </defs>
      {(clear || type === '02' || type === '10') && <circle cx={clear ? 50 : 27} cy={clear ? 42 : 26} r={clear ? 27 : 18} fill={orb} />}
      {!clear && type !== '50' && <path d={CLOUD} fill="url(#cloud)" />}
      {(type === '09' || type === '10' || type === '11') && type !== '11' &&
        <path d="M34 68l-4 10M52 68l-4 10M70 68l-4 10" stroke="#7cc4ff" strokeWidth="5" strokeLinecap="round" />}
      {type === '11' && <path d="M52 54 40 72h10l-5 13 19-21H53l6-10Z" fill="#ffc938" />}
      {type === '13' && [32, 50, 68].map((x) => <circle key={x} cx={x} cy="74" r="4" fill="#fff" />)}
      {type === '50' && <path d="M15 28h60M25 43h60M15 58h60" stroke="#fff" strokeWidth="7" strokeLinecap="round" />}
    </svg>
  );
}
