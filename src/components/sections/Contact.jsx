import { useState } from 'react';
import { useInView } from '../../hooks/useInView';
import { img } from '../../utils/images';

const faqs = [
  { q:'Can I cancel my booking?',             a:'Yes. Most properties offer free cancellation up to 48 hours before check-in. The policy is clearly shown before you book.' },
  { q:'Is my payment secure?',               a:'Absolutely. We use bank-grade SSL encryption and never store your card details on our servers.' },
  { q:'How do I modify my reservation?',     a:'Log into your account, navigate to "My Bookings", and click "Modify". Changes are instant.' },
  { q:'Do you offer group bookings?',         a:'Yes! Contact our Groups desk for hotels with 10+ rooms. We offer dedicated support and negotiated rates.' },
];

export default function Contact() {
  const { ref, inView } = useInView();
  const [open, setOpen] = useState(null);
  const [form, setForm] = useState({ name:'', email:'', message:'' });

  return (
    <section id="contact" className="section-pad bg-white">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="text-center mb-14"
          style={{ opacity:inView?1:0, transform:inView?'translateY(0)':'translateY(28px)', transition:'opacity 0.6s ease, transform 0.6s ease' }}>
          <span className="overline-label">Get In Touch</span>
          <h2 className="section-title mb-3">We're Here to Help</h2>
          <p className="text-muted text-sm max-w-lg mx-auto">Have a question or need assistance? Our hospitality experts are standing by.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact form */}
          <div className="bg-cream rounded-3xl p-8">
            <h3 className="font-heading font-semibold text-gray-800 text-xl mb-6">Send Us a Message</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-gray-500 font-medium block mb-1.5">Full Name</label>
                <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your full name"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-gold transition-colors" />
              </div>
              <div>
                <label className="text-xs text-gray-500 font-medium block mb-1.5">Email Address</label>
                <input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-gold transition-colors" />
              </div>
              <div>
                <label className="text-xs text-gray-500 font-medium block mb-1.5">Message</label>
                <textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="How can we help you?" rows={5}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-gold transition-colors resize-none" />
              </div>
              <button className="btn-gold w-full justify-center py-3.5 rounded-xl">Send Message</button>
            </div>
          </div>

          {/* FAQ + info */}
          <div className="space-y-6">
            {/* Contact info cards */}
            <div className="grid grid-cols-2 gap-4">
              {[['📞','Call Us','+1 800 LUMARA','+1 800 586 272'],['✉️','Email Us','hello@lumara.com','support@lumara.com'],
                ['📍','Visit Us','12 Harbour Lane','Geneva, Switzerland'],['⏰','Hours','Mon–Fri: 8AM–10PM','Sat–Sun: 9AM–6PM']].map(([icon,title,...lines])=>(
                <div key={title} className="bg-cream rounded-2xl p-4">
                  <div className="w-9 h-9 bg-gold-pale rounded-lg flex items-center justify-center text-lg mb-2">{icon}</div>
                  <p className="font-heading font-semibold text-gray-700 text-xs mb-1">{title}</p>
                  {lines.map(l=><p key={l} className="text-muted text-xs">{l}</p>)}
                </div>
              ))}
            </div>

            {/* FAQ */}
            <div>
              <h3 className="font-heading font-semibold text-gray-800 text-base mb-4">Frequently Asked Questions</h3>
              <div className="space-y-2">
                {faqs.map((faq, i) => (
                  <div key={i} className="bg-cream rounded-xl overflow-hidden">
                    <button className="w-full flex items-center justify-between p-4 text-left" onClick={() => setOpen(open===i?null:i)}>
                      <span className="font-medium text-gray-700 text-sm">{faq.q}</span>
                      <svg className={`w-4 h-4 text-gold transition-transform shrink-0 ml-2 ${open===i?'rotate-180':''}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7"/></svg>
                    </button>
                    {open===i && <div className="px-4 pb-4 text-muted text-sm leading-relaxed">{faq.a}</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
