import { Sun, Sunrise, Sunset } from 'lucide-react';
import { time } from '../utils';

const Item = ({ icon: Icon, value, label }) => (
  <div className="item"><Icon className="amber" size={44} strokeWidth={1.4} /><div><strong>{value}</strong><span>{label}</span></div></div>
);

export default function SunInformation({ data, now }) {
  const { sys, timezone } = data;
  const length = sys.sunset - sys.sunrise;
  const hasSun = sys.sunrise && sys.sunset;
  return (
    <>
      <div className="clock"><strong>{time(now / 1000, timezone)}</strong><span>Local time</span></div>
      <div className="row">
        <Item icon={Sunrise} value={hasSun ? time(sys.sunrise, timezone) : 'None'} label="Sunrise" />
        <Item icon={Sunset} value={hasSun ? time(sys.sunset, timezone) : 'None'} label="Sunset" />
      </div>
      <div className="row">
        <Item icon={Sun} value={hasSun ? `${Math.floor(length / 3600)}h ${Math.floor((length % 3600) / 60)}m` : 'Unknown'} label="Day length" />
      </div>
    </>
  );
}
