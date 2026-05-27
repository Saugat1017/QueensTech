import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, ArrowRight } from 'lucide-react';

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

const companyLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Leadership', to: '/leadership' },
  { label: 'Research & Expertise', to: '/research' },
  { label: 'AI & Technology', to: '/ai-technology' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: '#0E2139' }}>
      {/* Gold top bar */}
      <div style={{ height: 4, background: 'linear-gradient(90deg, #B8861A 0%, #D4A030 50%, #B8861A 100%)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-10">
        <div className="grid lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5 group">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: '#1A3556', border: '1px solid rgba(255,255,255,0.15)' }}>
                <span className="text-white font-black text-xl leading-none">Q</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold text-sm text-white tracking-tight">Queens Technologies</span>
                <span className="text-[10px] font-semibold tracking-[0.18em] uppercase" style={{ color: '#D4A030' }}>Inc.</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Advancing healthcare through integrated biotechnology, precision medical devices,
              and clinical artificial intelligence — built for the demands of modern medicine.
            </p>
            <div className="space-y-2.5">
              {[
                { icon: MapPin, text: 'Queens, New York, USA' },
                { icon: Mail, text: 'info@queenstechnologies.com' },
                { icon: Phone, text: '+1 (718) 000-0000' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5">
                  <Icon size={14} style={{ color: '#B8861A', flexShrink: 0 }} />
                  <span className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.12em] mb-5" style={{ color: '#B8861A' }}>
              Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm transition-colors hover:text-white flex items-center gap-1.5 group"
                    style={{ color: 'rgba(255,255,255,0.5)' }}
                  >
                    <ArrowRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: '#B8861A' }} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.12em] mb-5" style={{ color: '#B8861A' }}>
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm transition-colors hover:text-white flex items-center gap-1.5 group"
                    style={{ color: 'rgba(255,255,255,0.5)' }}
                  >
                    <ArrowRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: '#B8861A' }} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.12em] mb-5" style={{ color: '#B8861A' }}>
              Work With Us
            </h4>
            <p className="text-sm mb-5" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Ready to explore how Queens Technologies can support your healthcare goals?
            </p>
            <Link
              to="/contact"
              className="btn-gold inline-block px-5 py-2.5 rounded-lg text-sm"
            >
              Schedule a Consultation
            </Link>
            <div className="mt-6 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <p className="text-xs mb-3" style={{ color: 'rgba(255,255,255,0.35)' }}>Markets Served</p>
              {['Health Systems', 'Pharmaceutical', 'Research Institutions', 'Medical Device Manufacturers'].map(m => (
                <div key={m} className="text-xs mb-1" style={{ color: 'rgba(255,255,255,0.45)' }}>· {m}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
            © {year} Queens Technologies, Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'HIPAA Notice'].map((label) => (
              <button key={label} className="text-xs transition-colors hover:text-white" style={{ color: 'rgba(255,255,255,0.35)' }}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
