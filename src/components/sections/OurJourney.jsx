import { useInView } from '../../hooks/useInView';

const milestones = [
  { year:'2015', title:'Founded in Geneva',          desc:'Lumara launched with 50 curated hotels across Europe, driven by a passion for authentic travel.' },
  { year:'2017', title:'Reached 100K Guests',        desc:'Two years in, we celebrated our 100,000th happy guest and expanded to Asia and the Americas.' },
  { year:'2019', title:'Mobile App Launch',          desc:'Our award-winning mobile app launched, making seamless booking available right from your pocket.' },
  { year:'2021', title:'Global Expansion',           desc:'Lumara crossed 5,000 hotel partners across 100+ countries, becoming a truly global platform.' },
  { year:'2023', title:'2 Million Guests',           desc:'We reached a milestone of 2 million guests served and launched our exclusive loyalty programme.' },
  { year:'2025', title:'The Future of Travel',       desc:'With AI-powered recommendations and new wellness partnerships, we are redefining luxury travel.' },
];

export default function OurJourney() {
  const { ref, inView } = useInView();
  return (
    <section className="section-pad bg-white">
      <div className="max-w-4xl mx-auto">
        <div ref={ref} className="text-center mb-14"
          style={{ opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(28px)', transition:'opacity 0.6s ease, transform 0.6s ease' }}>
          <span className="overline-label">Our History</span>
          <h2 className="section-title mb-3">Our Journey</h2>
          <p className="text-muted text-sm max-w-lg mx-auto">A decade of turning travel dreams into extraordinary realities.</p>
        </div>
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gold/25 hidden md:block" />
          <div className="space-y-8">
            {milestones.map((m, i) => {
              const { ref: mRef, inView: mInView } = useInView();
              return (
                <div key={m.year} ref={mRef} className="flex gap-6 items-start"
                  style={{ transitionDelay:`${i*100}ms`, opacity:mInView?1:0, transform:mInView?'translateX(0)':'translateX(-20px)', transition:'opacity 0.6s ease, transform 0.6s ease' }}>
                  {/* Dot */}
                  <div className="shrink-0 hidden md:flex flex-col items-center">
                    <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center shadow-gold z-10">
                      <span className="text-white font-heading font-bold text-xs">{m.year}</span>
                    </div>
                  </div>
                  {/* Content */}
                  <div className="bg-cream rounded-2xl p-5 flex-1 hover:shadow-card transition-shadow">
                    <div className="md:hidden inline-block bg-gold text-white text-xs font-bold px-2.5 py-1 rounded-full mb-2">{m.year}</div>
                    <h3 className="font-heading font-semibold text-gray-800 text-base mb-1">{m.title}</h3>
                    <p className="text-muted text-sm leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
