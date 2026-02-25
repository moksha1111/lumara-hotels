import { useState, useEffect } from 'react';

const links = [
  { label: 'Home', href: '#' },
  { label: 'Hotels', href: '#hotels' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between h-18 py-3">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <div className="w-9 h-9 bg-gold rounded-lg flex items-center justify-center">
            <span className="text-white font-heading font-bold text-lg">L</span>
          </div>
          <span className="font-heading font-bold text-navy text-xl tracking-wide">Lumara</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7">
          {links.map(l => (
            <li key={l.label}>
              <a href={l.href} className="text-gray-600 hover:text-gold font-medium text-sm transition-colors duration-200 relative group">
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="#contact" className="text-gray-600 hover:text-navy font-medium text-sm transition-colors">Sign In</a>
          <a href="#hotels" className="btn-gold text-xs py-2.5 rounded-lg">Book Now</a>
        </div>

        {/* Mobile */}
        <button className="md:hidden p-2 text-gray-600" onClick={() => setOpen(!open)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            {open ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-5 py-4 shadow-lg">
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}
               className="block py-2.5 text-gray-600 hover:text-gold font-medium text-sm transition-colors border-b border-gray-50 last:border-0">
              {l.label}
            </a>
          ))}
          <a href="#hotels" className="btn-gold w-full justify-center mt-4 rounded-lg text-sm">Book Now</a>
        </div>
      )}
    </nav>
  );
}
