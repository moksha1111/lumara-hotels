const cols = {
  'Explore': ['Hotels','Destinations','Deals','Luxury Collection','Last Minute'],
  'Company': ['About Us','Our Team','Careers','Press Room','Partners'],
  'Support': ['Help Center','Cancellation Policy','Privacy Policy','Terms of Service','Sitemap'],
};

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      {/* Newsletter */}
      <div className="border-b border-white/10 px-5 md:px-10 lg:px-16 py-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-heading font-bold text-xl mb-1">Stay in the Loop</h3>
            <p className="text-white/50 text-sm">Get exclusive hotel deals and travel inspiration straight to your inbox.</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <input type="email" placeholder="Enter your email"
              className="flex-1 md:w-64 bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-gold/60" />
            <button className="btn-gold rounded-xl whitespace-nowrap">Subscribe</button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gold rounded-lg flex items-center justify-center">
                <span className="text-white font-heading font-bold text-lg">L</span>
              </div>
              <span className="font-heading font-bold text-xl tracking-wide">Lumara</span>
            </div>
            <p className="text-white/45 text-sm leading-relaxed max-w-xs mb-6">
              Your trusted partner for discovering the world's most extraordinary hotel stays since 2015.
            </p>
            <div className="flex gap-3">
              {['fb','tw','ig','yt'].map(s => (
                <button key={s} className="w-9 h-9 border border-white/15 rounded-full hover:border-gold/60 hover:text-gold text-white/40 text-xs font-bold transition-colors uppercase">{s}</button>
              ))}
            </div>
          </div>
          {Object.entries(cols).map(([group, links]) => (
            <div key={group}>
              <p className="font-heading font-semibold text-white text-sm mb-4 tracking-wide">{group}</p>
              <ul className="space-y-2.5">
                {links.map(l => (
                  <li key={l}><a href="#" className="text-white/45 hover:text-white text-sm transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-5 md:px-10 lg:px-16 py-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-white/35 text-xs">
          <p>© 2025 Lumara Hotels & Stays. All rights reserved.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {['Visa','Mastercard','Amex','PayPal','Apple Pay','Google Pay'].map(p => (
              <span key={p} className="border border-white/15 rounded px-2.5 py-1">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
