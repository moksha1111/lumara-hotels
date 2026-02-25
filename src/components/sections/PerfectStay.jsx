import { img } from '../../utils/images';
import { useInView } from '../../hooks/useInView';

const perks = [
  { icon:'✓', text:'Instant confirmation on all bookings' },
  { icon:'✓', text:'Best price guarantee — we match any rate' },
  { icon:'✓', text:'24/7 concierge support wherever you are' },
  { icon:'✓', text:'Free cancellation on most properties' },
];

export default function PerfectStay() {
  const { ref, inView } = useInView();
  return (
    <section className="section-pad bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        {/* Image */}
        <div ref={ref} className="relative"
          style={{ opacity:inView?1:0, transform:inView?'translateX(0)':'translateX(-30px)', transition:'opacity 0.7s ease, transform 0.7s ease' }}>
          <img src={img('1542314831-068cd1dbfeeb', 800, 85)} alt="Luxury room" className="w-full rounded-3xl object-cover aspect-[4/3] shadow-card-hover" loading="lazy" />
          {/* Floating badge */}
          <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl shadow-card p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-gold-pale rounded-xl flex items-center justify-center text-xl">🏆</div>
            <div>
              <p className="font-heading font-bold text-navy text-sm">Best Rated</p>
              <p className="text-muted text-xs">4.9 / 5 from 50K+ reviews</p>
            </div>
          </div>
        </div>

        {/* Text */}
        <div style={{ opacity:inView?1:0, transform:inView?'translateX(0)':'translateX(30px)', transition:'opacity 0.7s 0.1s ease, transform 0.7s 0.1s ease' }}>
          <span className="overline-label">Why Lumara</span>
          <h2 className="section-title mb-4">Your Perfect Stay is<br /><span className="text-gold">Just a Tap Away</span></h2>
          <p className="text-muted text-sm leading-relaxed mb-8">
            We've reimagined the hotel booking experience from the ground up. With Lumara, you browse fewer options, book with confidence, and arrive to exactly what was promised — every single time.
          </p>
          <ul className="space-y-3 mb-8">
            {perks.map((p) => (
              <li key={p.text} className="flex items-center gap-3">
                <div className="w-6 h-6 bg-gold-pale rounded-full flex items-center justify-center shrink-0">
                  <span className="text-gold text-xs font-bold">{p.icon}</span>
                </div>
                <span className="text-gray-600 text-sm">{p.text}</span>
              </li>
            ))}
          </ul>
          <a href="#hotels" className="btn-gold">Explore Hotels</a>
        </div>
      </div>
    </section>
  );
}
