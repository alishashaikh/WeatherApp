import { LocateFixed } from 'lucide-react';
import SearchBar from './SearchBar';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ unit, setUnit, theme, setTheme, onSearch, onLocate }) {
  return (
    <nav>
      <SearchBar onSearch={onSearch} />
      <button className="glass btn" onClick={onLocate} aria-label="Use my location" title="Use my location"><LocateFixed size={18} /></button>
      <div className="glass units" role="group" aria-label="Temperature unit">
        {['C', 'F'].map((u) => (
          <button key={u} aria-pressed={unit === u} onClick={() => setUnit(u)}>°{u}</button>
        ))}
      </div>
      <ThemeToggle theme={theme} setTheme={setTheme} />
    </nav>
  );
}
