import { useInView } from '../../hooks/useInView';

const reasons = [
  { icon:'🔍', title:'Handpicked Properties',   desc:'Every hotel is personally vetted by our experts — no algorithms, only human judgment.' },
  { icon:'💰', title:'Best Price Guarantee',     desc:'Find it cheaper elsewhere? We will match it and give you an extra 10% off.' },
  { icon:'🛎️', title:'24/7 Concierge Support',  desc:'Our dedicated team is available around the clock to assist you anywhere in the world.' },
  { icon:'🔒', title:'Secure Booking',           desc:'Your data and payments are fully protected with bank-grade encryption.' },
  { icon:'⚡', title:'Instant Confirmation',     desc:'No waiting — receive your booking confirmation immediately after payment.' },
  { icon:'🎁', title:'Exclusive Member Perks',   desc:'Enjoy room upgrades, late checkouts, and surprise gifts as a Lumara member.' },
];

export default function WhyChooseUs() {
  const { ref, inView } = useInView();
  return (
    <section className="section-pad bg-cream">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="text-center mb-14"
          style={{ opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(28px)', transition:'opacity 0.6s ease, transform 0.6s ease' }}>
          <span className="overline-label">Our Edge</span>
          <h2 className="section-title mb-3">Why Choose Lumara?</h2>
          <p className="text-muted text-sm max-w-lg mx-auto">Six reasons why millions of travellers trust us with their most important journeys.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => {
            const { ref: rRef, inView: rInView } = useInView();
            return (
              <div key={r.title} ref={rRef} className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
                style={{ transitionDelay:`${i*80}ms`, opacity:rInView?1:0, transform:rInView?'translateY(0) translateY(0px)':'translateY(28px)', transition:'opacity 0.6s ease, transform 0.6s ease, box-shadow 0.3s' }}>
                <div className="w-12 h-12 bg-gold-pale rounded-xl flex items-center justify-center text-2xl mb-4">{r.icon}</div>
                <h3 className="font-heading font-semibold text-gray-800 text-base mb-2">{r.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{r.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
