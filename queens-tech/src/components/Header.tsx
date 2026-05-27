import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const serviceLinks = [
  { label: 'Biotechnology', to: '/services/biotechnology' },
  { label: 'Medical Devices', to: '/services/medical-devices' },
  { label: 'Clinical AI', to: '/services/clinical-ai' },
  { label: 'Medical Software', to: '/services/medical-software' },
  { label: 'MedTech Platforms', to: '/services/medtech-platforms' },
  { label: 'B2B Solutions', to: '/services/b2b-solutions' },
  { label: 'Consumer Health', to: '/services/consumer-health' },
  { label: 'Consulting', to: '/services/consulting' },
];

const mainLinks = [
  { label: 'About', to: '/about' },
  { label: 'AI & Technology', to: '/ai-technology' },
  { label: 'Leadership', to: '/leadership' },
  { label: 'Research', to: '/research' },
  { label: 'Contact', to: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const isHeroPage = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const headerBg = scrolled || !isHeroPage
    ? 'bg-white shadow-sm border-b border-gray-100'
    : 'bg-transparent';

  const textColor = scrolled || !isHeroPage ? 'text-gray-700' : 'text-white';
  const logoColor = scrolled || !isHeroPage ? 'text-[#1A3556]' : 'text-white';
  const activeCheck = (to: string) => location.pathname.startsWith(to);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${headerBg}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: scrolled || !isHeroPage ? '#1A3556' : 'rgba(255,255,255,0.2)', border: '1.5px solid rgba(255,255,255,0.3)' }}
            >
              <span className="text-white font-black text-xl leading-none">Q</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className={`font-bold text-sm tracking-tight transition-colors ${logoColor}`}>
                Queens Technologies
              </span>
              <span className={`text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors ${scrolled || !isHeroPage ? 'text-[#B8861A]' : 'text-white/70'}`}>
                Inc.
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link to="/about" className={`px-3 py-2 rounded text-sm font-medium transition-colors ${textColor} hover:text-[#B8861A] ${activeCheck('/about') ? 'text-[#B8861A]' : ''}`}>
              About
            </Link>

            {/* Services dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className={`flex items-center gap-1 px-3 py-2 rounded text-sm font-medium transition-colors ${textColor} hover:text-[#B8861A] ${activeCheck('/services') ? 'text-[#B8861A]' : ''}`}
              >
                Services
                <ChevronDown size={14} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>

              {servicesOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-100 py-3 z-50">
                  <div className="px-4 pb-2 mb-1 border-b border-gray-100">
                    <Link
                      to="/services"
                      className="text-xs font-semibold text-[#B8861A] uppercase tracking-wider hover:underline"
                    >
                      All Services →
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-0.5 px-2">
                    {serviceLinks.map((s) => (
                      <Link
                        key={s.to}
                        to={s.to}
                        className="px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50 hover:text-[#1A3556] font-medium transition-colors"
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {mainLinks.slice(1).map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-2 rounded text-sm font-medium transition-colors ${textColor} hover:text-[#B8861A] ${activeCheck(link.to) ? 'text-[#B8861A]' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/contact"
              className="btn-gold px-5 py-2.5 rounded-lg text-sm inline-block"
            >
              Schedule Consultation
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${textColor}`}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col divide-y divide-gray-100">
            <Link to="/about" className="py-3 text-sm font-medium text-gray-700 hover:text-[#1A3556]">About</Link>

            <div>
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="w-full flex items-center justify-between py-3 text-sm font-medium text-gray-700"
              >
                Services
                <ChevronDown size={14} className={`transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileServicesOpen && (
                <div className="pb-2 pl-3 grid grid-cols-2 gap-1">
                  {serviceLinks.map((s) => (
                    <Link key={s.to} to={s.to} className="py-1.5 text-sm text-gray-600 hover:text-[#1A3556]">
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {mainLinks.slice(1).map((link) => (
              <Link key={link.to} to={link.to} className="py-3 text-sm font-medium text-gray-700 hover:text-[#1A3556]">
                {link.label}
              </Link>
            ))}

            <div className="pt-4">
              <Link to="/contact" className="btn-gold block text-center py-3 px-5 rounded-lg text-sm">
                Schedule Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
