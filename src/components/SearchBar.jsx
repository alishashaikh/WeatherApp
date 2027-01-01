import { useState } from 'react';
import { Search } from 'lucide-react';

export default function SearchBar({ onSearch }) {
  const [city, setCity] = useState('');
  const submit = (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    onSearch(city.trim());
    setCity('');
  };
  return (
    <form className="glass search" onSubmit={submit}>
      <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Search city" aria-label="City name" />
      <button aria-label="Search"><Search size={18} /></button>
    </form>
  );
}
