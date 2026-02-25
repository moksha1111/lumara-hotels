import { useInView } from '../../hooks/useInView';

const steps = [
  { step:'01', icon:'🔍', title:'Search Your Destination', desc:'Enter your destination, dates, and preferences to browse our curated selection of properties.' },
  { step:'02', icon:'🏨', title:'Choose Your Hotel',        desc:'Compare hotels side by side with verified photos, honest reviews, and transparent pricing.' },
  { step:'03', icon:'💳', title:'Book Securely',            desc:'Complete your booking with our encrypted payment system in under 2 minutes.' },
  { step:'04', icon:'🛎️', title:'Enjoy Your Stay',          desc:'Arrive to a warm welcome. Our team is on standby throughout your journey if needed.' },
];

export default function HowItWorks() {
  const { ref, inView } = useInView();
  return (
    <section className="section-pad bg-white">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="text-center mb-14"
          style={{ opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(28px)', transition:'opacity 0.6s ease, transform 0.6s ease' }}>
          <span className="overline-label">Simple Process</span>
          <h2 className="section-title mb-3">How Lumara Works</h2>
          <p className="text-muted text-sm max-w-lg mx-auto">From search to checkout in four effortless steps.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector line */}
          <div className="absolute top-12 left-1/4 right-1/4 h-px bg-gold/20 hidden lg:block" />
          {steps.map((s, i) => {
            const { ref: sRef, inView: sInView } = useInView();
            return (
              <div key={s.step} ref={sRef} className="text-center relative"
                style={{ transitionDelay:`${i*120}ms`, opacity:sInView?1:0, transform:sInView?'translateY(0)':'translateY(28px)', transition:'opacity 0.6s ease, transform 0.6s ease' }}>
                <div className="relative inline-flex">
                  <div className="w-20 h-20 bg-gold-pale border-2 border-gold/20 rounded-full flex items-center justify-center text-3xl mx-auto mb-4 relative z-10">
                    {s.icon}
                  </div>
                  <span className="absolute -top-1 -right-1 bg-gold text-white text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center z-20">{s.step}</span>
                </div>
                <h3 className="font-heading font-semibold text-gray-800 text-base mb-2">{s.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
