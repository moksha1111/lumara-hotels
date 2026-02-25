import { img } from '../../utils/images';
import { useInView } from '../../hooks/useInView';
import { destinations } from '../../data/destinations';

function DestCard({ name, country, hotels: count, photoId, delay, large }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden rounded-2xl cursor-pointer ${large ? 'md:row-span-2' : ''}`}
      style={{
        transitionDelay: `${delay}ms`,
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(28px)',
        transition: 'opacity 0.65s ease, transform 0.65s ease',
        height: large ? '100%' : '220px',
        minHeight: large ? '460px' : 'auto',
      }}
    >
      <img
        src={img(photoId, large ? 800 : 600, 80)}
        alt={name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 p-5">
        <h3 className="text-white font-heading font-bold text-lg leading-tight">{name}</h3>
        <p className="text-white/70 text-xs mt-0.5">{country} · {count} hotels</p>
      </div>
    </div>
  );
}

export default function PopularDestinations() {
  const { ref, inView } = useInView();
  const [first, ...rest] = destinations;

  return (
    <section id="destinations" className="section-pad bg-cream">
      <div className="max-w-7xl mx-auto">
        <div
          ref={ref}
          className="text-center mb-12"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(28px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
        >
          <span className="overline-label">Explore the World</span>
          <h2 className="section-title mb-3">Popular Destinations</h2>
          <p className="text-muted text-sm max-w-lg mx-auto">From sun-kissed beaches to romantic city escapes — find your next great adventure.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-2 gap-4">
          <DestCard {...first} large delay={0} />
          {rest.map((d, i) => (
            <DestCard key={d.id} {...d} delay={(i + 1) * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}
