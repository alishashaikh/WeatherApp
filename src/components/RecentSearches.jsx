export default function RecentSearches({ items, onSelect, onClear }) {
  if (!items.length) return null;
  return (
    <div className="recent">
      {items.map((city) => <button className="glass chip" key={city} onClick={() => onSelect(city)}>{city.replace(',', ', ')}</button>)}
      <button className="chip" onClick={onClear}>Clear history</button>
    </div>
  );
}
