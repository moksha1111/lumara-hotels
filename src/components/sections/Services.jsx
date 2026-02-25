import { useInView } from '../../hooks/useInView';
import { services } from '../../data/services';

export default function Services() {
  const { ref, inView } = useInView();
  return (
    <section className="section-pad bg-cream">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="text-center mb-14"
          style={{ opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(28px)', transition:'opacity 0.6s ease, transform 0.6s ease' }}>
          <span className="overline-label">What We Offer</span>
          <h2 className="section-title mb-3">Services Tailored for You</h2>
          <p className="text-muted text-sm max-w-lg mx-auto">Everything you need for the perfect trip — all in one place.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const { ref: sRef, inView: sInView } = useInView();
            return (
              <div key={s.id} ref={sRef} className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 group"
                style={{ transitionDelay:`${i*80}ms`, opacity:sInView?1:0, transform:sInView?'translateY(0) translateY(0px)':'translateY(28px)', transition:'opacity 0.6s ease, transform 0.6s ease, box-shadow 0.3s' }}>
                <div className="w-12 h-12 bg-gold-pale group-hover:bg-gold rounded-xl flex items-center justify-center text-2xl mb-4 transition-colors duration-300">
                  <span className="group-hover:scale-110 transition-transform inline-block">{s.icon}</span>
                </div>
                <h3 className="font-heading font-semibold text-gray-800 text-base mb-2">{s.title}</h3>
                <p className="text-muted text-sm leading-relaxed mb-4">{s.desc}</p>
                <a href="#" className="text-gold font-semibold text-xs hover:text-gold-dark transition-colors flex items-center gap-1">
                  Learn more
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
