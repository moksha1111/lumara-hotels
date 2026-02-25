import { useState } from 'react';
import { img } from '../../utils/images';

function SearchIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>;
}
function MapPinIcon() {
  return <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>;
}
function CalendarIcon() {
  return <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
}
function UsersIcon() {
  return <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
}

export default function Hero() {
  const [location, setLocation] = useState('');
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');
  const [guests, setGuests] = useState(2);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={img('1436491865332-7a61a109cc05', 1920, 85)} alt="Luxury hotel" className="w-full h-full object-cover" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/50 to-navy/60" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 pt-28 pb-16 w-full text-center">
        {/* Overline */}
        <p className="text-gold font-semibold text-xs tracking-[0.3em] uppercase mb-4"
           style={{ animation: 'fadeUp 0.5s 0.2s ease forwards', opacity: 0 }}>
          Trusted by 2M+ Travellers
        </p>
        {/* Heading */}
        <h1 className="font-heading font-bold text-white text-4xl md:text-6xl lg:text-7xl leading-tight mb-4"
            style={{ animation: 'fadeUp 0.6s 0.35s ease forwards', opacity: 0 }}>
          Find Your Perfect Stay
        </h1>
        <p className="text-white/70 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
           style={{ animation: 'fadeUp 0.6s 0.5s ease forwards', opacity: 0 }}>
          Discover handpicked luxury hotels, boutique retreats, and unique stays curated for every kind of journey.
        </p>

        {/* Search Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-5 md:p-6 text-left"
             style={{ animation: 'fadeUp 0.7s 0.65s ease forwards', opacity: 0 }}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            {/* Location */}
            <div className="md:col-span-1">
              <label className="text-xs text-gray-400 font-medium block mb-1.5">Where</label>
              <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 focus-within:border-gold transition-colors">
                <MapPinIcon />
                <input value={location} onChange={e => setLocation(e.target.value)}
                  placeholder="City or hotel name..." className="flex-1 text-sm text-gray-700 outline-none bg-transparent placeholder-gray-300" />
              </div>
            </div>
            {/* Check-in */}
            <div>
              <label className="text-xs text-gray-400 font-medium block mb-1.5">Check-in</label>
              <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 focus-within:border-gold transition-colors">
                <CalendarIcon />
                <input type="date" value={checkin} onChange={e => setCheckin(e.target.value)}
                  className="flex-1 text-sm text-gray-700 outline-none bg-transparent" />
              </div>
            </div>
            {/* Check-out */}
            <div>
              <label className="text-xs text-gray-400 font-medium block mb-1.5">Check-out</label>
              <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 focus-within:border-gold transition-colors">
                <CalendarIcon />
                <input type="date" value={checkout} onChange={e => setCheckout(e.target.value)}
                  className="flex-1 text-sm text-gray-700 outline-none bg-transparent" />
              </div>
            </div>
            {/* Guests */}
            <div>
              <label className="text-xs text-gray-400 font-medium block mb-1.5">Guests</label>
              <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 focus-within:border-gold transition-colors">
                <UsersIcon />
                <select value={guests} onChange={e => setGuests(e.target.value)}
                  className="flex-1 text-sm text-gray-700 outline-none bg-transparent cursor-pointer">
                  {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} Guest{n>1?'s':''}</option>)}
                </select>
              </div>
            </div>
          </div>
          <button className="btn-gold w-full justify-center py-3.5 rounded-xl text-base font-heading font-semibold gap-2">
            <SearchIcon /> Search Hotels
          </button>
        </div>

        {/* Quick tags */}
        <div className="flex flex-wrap justify-center gap-3 mt-6" style={{ animation: 'fadeUp 0.6s 0.9s ease forwards', opacity: 0 }}>
          {['Beach Resorts','City Hotels','Mountain Retreats','Boutique Stays'].map(tag => (
            <button key={tag} className="bg-white/15 backdrop-blur text-white text-xs px-4 py-2 rounded-full hover:bg-white/25 transition-colors border border-white/20">
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
