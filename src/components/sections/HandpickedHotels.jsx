import { img } from '../../utils/images';
import { useInView } from '../../hooks/useInView';
import { hotels } from '../../data/hotels';

function Star({ filled }) {
  return <svg className={`w-3.5 h-3.5 ${filled ? 'text-gold' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>;
}

function HotelCard({ name, location, stars, price, rating, reviews, photoId, delay }) {
  const { ref, inView } = useInView();
  return (
    <div ref={ref} className="card group cursor-pointer"
      style={{ transitionDelay:`${delay}ms`, opacity: inView?1:0, transform: inView?'translateY(0)':'translateY(28px)', transition:'opacity 0.65s ease, transform 0.65s ease, box-shadow 0.3s' }}>
      <div className="relative overflow-hidden aspect-[4/3]">
        <img src={img(photoId, 600, 80)} alt={name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        <div className="absolute top-3 right-3 bg-white rounded-full px-2.5 py-1 flex items-center gap-1 shadow">
          <svg className="w-3 h-3 text-gold" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
          <span className="text-gray-700 font-semibold text-xs">{rating}</span>
        </div>
      </div>
      <div className="p-4">
        <div className="flex gap-0.5 mb-1.5">
          {[1,2,3,4,5].map(i => <Star key={i} filled={i<=stars}/>)}
        </div>
        <h3 className="font-heading font-semibold text-gray-800 text-base mb-1 group-hover:text-gold transition-colors">{name}</h3>
        <p className="text-muted text-xs mb-3 flex items-center gap-1">
          <svg className="w-3 h-3 text-gold shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          {location}
        </p>
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <span className="font-heading font-bold text-navy text-lg">${price}</span>
            <span className="text-gray-400 text-xs"> / night</span>
          </div>
          <button className="bg-gold-pale text-gold font-semibold text-xs px-4 py-2 rounded-lg hover:bg-gold hover:text-white transition-colors">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default function HandpickedHotels() {
  const { ref, inView } = useInView();
  return (
    <section id="hotels" className="section-pad bg-white">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="text-center mb-12"
          style={{ opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(28px)', transition:'opacity 0.6s ease, transform 0.6s ease' }}>
          <span className="overline-label">Curated for You</span>
          <h2 className="section-title mb-3">Discover Handpicked Hotels</h2>
          <p className="text-muted text-sm max-w-lg mx-auto leading-relaxed">
            Each property is personally vetted for exceptional quality, service, and unforgettable experiences.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {hotels.map((h, i) => <HotelCard key={h.id} {...h} delay={i*100}/>)}
        </div>
        <div className="text-center">
          <button className="btn-outline-gold">View All Hotels</button>
        </div>
      </div>
    </section>
  );
}
