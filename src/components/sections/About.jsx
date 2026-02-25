import { img } from '../../utils/images';
import { useInView } from '../../hooks/useInView';

export default function About() {
  const { ref, inView } = useInView();
  return (
    <section id="about" className="section-pad bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center" ref={ref}>
        {/* Text */}
        <div style={{ opacity:inView?1:0, transform:inView?'translateX(0)':'translateX(-30px)', transition:'opacity 0.7s ease, transform 0.7s ease' }}>
          <span className="overline-label">Who We Are</span>
          <h2 className="section-title mb-4">Redefining Hospitality<br /><span className="text-gold">For Every Traveller</span></h2>
          <p className="text-muted text-sm leading-relaxed mb-5">
            Founded in 2015, Lumara was built with one mission: to make exceptional travel accessible to everyone. We believe every journey deserves a stay that feels like home — only better.
          </p>
          <p className="text-muted text-sm leading-relaxed mb-8">
            Our team of 200+ travel experts personally inspects every listed property. We partner only with hotels that meet our strict standards for comfort, service, and authenticity.
          </p>
          <div className="grid grid-cols-2 gap-6 mb-8">
            {[['2015','Founded','Year of establishment'],['200+','Experts','Personal hotel inspectors'],['50+','Awards','Global hospitality awards'],['98%','Satisfaction','Guest satisfaction rate']].map(([val, label, sub]) => (
              <div key={label} className="border-l-2 border-gold pl-4">
                <p className="font-heading font-bold text-navy text-2xl">{val}</p>
                <p className="text-gray-700 font-medium text-sm">{label}</p>
                <p className="text-muted text-xs">{sub}</p>
              </div>
            ))}
          </div>
          <a href="#contact" className="btn-gold">Learn Our Story</a>
        </div>
        {/* Image grid */}
        <div className="grid grid-cols-2 gap-4"
          style={{ opacity:inView?1:0, transform:inView?'translateX(0)':'translateX(30px)', transition:'opacity 0.7s 0.15s ease, transform 0.7s 0.15s ease' }}>
          <img src={img('1571896349842-33c89424de2d', 500, 80)} alt="Hotel pool" className="rounded-2xl w-full aspect-[3/4] object-cover mt-8 shadow-card" loading="lazy" />
          <img src={img('1464822759023-fed622ff2c3b', 500, 80)} alt="Hotel view" className="rounded-2xl w-full aspect-[3/4] object-cover shadow-card" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
