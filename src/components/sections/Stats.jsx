import { useInView } from '../../hooks/useInView';

const stats = [
  { value:'2M+',   label:'Happy Guests',      icon:'😊' },
  { value:'12K+',  label:'Hotels Worldwide',  icon:'🏨' },
  { value:'195',   label:'Countries',          icon:'🌍' },
  { value:'4.9★',  label:'Average Rating',    icon:'⭐' },
];

export default function Stats() {
  const { ref, inView } = useInView();
  return (
    <section className="bg-gold-pale py-14 px-5 md:px-10">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <p className="text-center text-gold font-semibold text-xs tracking-[0.3em] uppercase mb-8">Trusted by Millions Across the Globe</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={s.label} className="text-center"
              style={{ transitionDelay:`${i*100}ms`, opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(28px)', transition:'opacity 0.6s ease, transform 0.6s ease' }}>
              <div className="text-3xl mb-2">{s.icon}</div>
              <p className="font-heading font-bold text-navy text-3xl md:text-4xl">{s.value}</p>
              <p className="text-muted text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
