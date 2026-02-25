import { useInView } from '../../hooks/useInView';

export default function MobileApp() {
  const { ref, inView } = useInView();
  return (
    <section className="bg-navy py-20 px-5 md:px-10 lg:px-16 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/8 rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center" ref={ref}>
        <div style={{ opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(28px)', transition:'opacity 0.7s ease, transform 0.7s ease' }}>
          <span className="text-gold font-semibold text-xs tracking-[0.25em] uppercase mb-3 block">Mobile App</span>
          <h2 className="font-heading font-bold text-white text-3xl md:text-4xl leading-tight mb-4">
            Book on the Go with<br />Our Mobile App
          </h2>
          <p className="text-white/60 text-sm leading-relaxed mb-8 max-w-md">
            Browse, compare, and book your perfect hotel from anywhere in the world. Get exclusive app-only deals and real-time notifications.
          </p>
          <ul className="space-y-3 mb-8">
            {['Exclusive app-only discounts up to 40%','Offline access to your bookings','Instant push notifications for deals'].map(t => (
              <li key={t} className="flex items-center gap-3 text-white/70 text-sm">
                <div className="w-5 h-5 bg-gold/20 rounded-full flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3 text-gold" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                </div>
                {t}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-4">
            <button className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-3 rounded-xl transition-colors">
              <span className="text-2xl">🍎</span>
              <div className="text-left">
                <p className="text-white/50 text-[10px]">Download on the</p>
                <p className="font-heading font-semibold text-sm">App Store</p>
              </div>
            </button>
            <button className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-3 rounded-xl transition-colors">
              <span className="text-2xl">▶</span>
              <div className="text-left">
                <p className="text-white/50 text-[10px]">Get it on</p>
                <p className="font-heading font-semibold text-sm">Google Play</p>
              </div>
            </button>
          </div>
        </div>
        {/* Phone mockup */}
        <div className="flex justify-center"
          style={{ opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(28px)', transition:'opacity 0.7s 0.2s ease, transform 0.7s 0.2s ease' }}>
          <div className="relative w-56 h-[480px] bg-gray-900 rounded-[3rem] border-4 border-gray-700 shadow-2xl overflow-hidden">
            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-20 h-5 bg-gray-800 rounded-full z-10" />
            <div className="w-full h-full bg-gradient-to-b from-navy-light to-navy flex flex-col items-center justify-center gap-4 p-6">
              <div className="w-16 h-16 bg-gold rounded-2xl flex items-center justify-center shadow-gold">
                <span className="text-white font-heading font-bold text-2xl">L</span>
              </div>
              <p className="text-white font-heading font-bold text-xl">Lumara</p>
              <p className="text-white/50 text-xs text-center">Find your perfect stay</p>
              <div className="w-full bg-white/10 rounded-xl p-3 mt-2">
                <p className="text-white/40 text-[10px] mb-1">Destination</p>
                <p className="text-white text-xs font-medium">Santorini, Greece</p>
              </div>
              <button className="w-full bg-gold text-white text-xs font-heading font-semibold py-2.5 rounded-xl">Search Hotels</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
