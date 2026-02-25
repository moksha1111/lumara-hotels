import { img } from '../../utils/images';
import { useInView } from '../../hooks/useInView';
import { team } from '../../data/team';

function TeamCard({ name, role, photoId, delay }) {
  const { ref, inView } = useInView();
  return (
    <div ref={ref} className="card text-center group"
      style={{ transitionDelay:`${delay}ms`, opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(28px)', transition:'opacity 0.65s ease, transform 0.65s ease' }}>
      <div className="overflow-hidden aspect-square">
        <img src={img(photoId, 400, 80)} alt={name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
      </div>
      <div className="p-5">
        <h3 className="font-heading font-semibold text-gray-800 text-base">{name}</h3>
        <p className="text-gold text-xs font-medium mt-1">{role}</p>
        <div className="flex justify-center gap-3 mt-3">
          {['in','tw','fb'].map(s => (
            <button key={s} className="w-8 h-8 border border-gray-200 rounded-full text-gray-400 hover:border-gold hover:text-gold transition-colors text-xs font-medium">{s}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function MeetTeam() {
  const { ref, inView } = useInView();
  return (
    <section className="section-pad bg-cream">
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="text-center mb-12"
          style={{ opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(28px)', transition:'opacity 0.6s ease, transform 0.6s ease' }}>
          <span className="overline-label">The People Behind Lumara</span>
          <h2 className="section-title mb-3">Meet Our Team</h2>
          <p className="text-muted text-sm max-w-lg mx-auto">Passionate travellers and hospitality experts dedicated to making every stay exceptional.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((t, i) => <TeamCard key={t.id} {...t} delay={i*100} />)}
        </div>
      </div>
    </section>
  );
}
