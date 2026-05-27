import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { services } from '../data/services';

const UNS = 'https://images.unsplash.com/photo';

const stats = [
  { value: '8', label: 'Core Service Domains' },
  { value: 'FDA', label: 'Regulatory Expertise' },
  { value: 'AI-First', label: 'Technology Approach' },
  { value: 'B2B & B2C', label: 'Market Coverage' },
];

const whyItems = [
  'Leadership team with advanced doctoral credentials in medicine and technology',
  'Deep regulatory expertise across FDA, CE marking, and global frameworks',
  'AI systems designed for clinical validation and real-world deployment',
  'Integrated approach spanning research, development, and commercialization',
  'End-to-end support from concept through post-market surveillance',
];

export default function Home() {
  const featuredServices = services.slice(0, 6);

  return (
    <div className="flex flex-col">
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <img
          src={`${UNS}-1579165466741-7f35e4755660?auto=format&fit=crop&w=1920&q=85`}
          alt="Medical research laboratory"
          className="absolute inset-0 img-cover"
        />
        <div className="absolute inset-0 hero-overlay" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full pt-24 pb-20">
          <div className="max-w-2xl">
            <p className="section-label mb-5">Healthcare Technology & Life Sciences</p>

            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white tracking-tight leading-tight mb-6">
              Where Science<br />
              Meets <span style={{ color: '#D4A030' }}>Innovation</span>
            </h1>

            <p className="text-lg lg:text-xl mb-10 max-w-xl leading-relaxed" style={{ color: 'rgba(255,255,255,0.8)' }}>
              Queens Technologies, Inc. delivers integrated solutions across biotechnology,
              medical devices, clinical AI, and healthcare consulting — built for organizations
              that demand scientific rigor and operational excellence.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/services" className="btn-gold px-7 py-3.5 rounded-lg text-sm inline-flex items-center gap-2">
                Explore Our Services
                <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn-outline-white px-7 py-3.5 rounded-lg text-sm inline-block">
                Schedule a Consultation
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div
            className="w-px h-14 animate-pulse"
            style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.5), transparent)' }}
          />
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section style={{ background: '#1A3556' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl lg:text-4xl font-extrabold text-white mb-1">{s.value}</div>
                <div className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.55)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT INTRO ── */}
      <section className="py-24 lg:py-32" style={{ background: '#F8F9FB' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label mb-4">Who We Are</p>
              <div className="divider mb-6" />
              <h2 className="text-3xl lg:text-4xl font-extrabold mb-6" style={{ color: '#0E2139' }}>
                A Specialized Healthcare Technology Company Built for the Demands of Modern Medicine
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Queens Technologies, Inc. was founded to close the gap between cutting-edge science
                and practical clinical application. We partner with healthcare organizations, research
                institutions, and life sciences companies to solve complex challenges at the intersection
                of biology, technology, and patient care.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Our multidisciplinary leadership — combining doctoral expertise in medicine, technology,
                and business — ensures that every engagement is grounded in scientific integrity and
                commercial practicality.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/about" className="btn-navy px-6 py-3 rounded-lg text-sm inline-flex items-center gap-2">
                  Learn About Us
                  <ArrowRight size={15} />
                </Link>
                <Link to="/leadership" className="btn-outline-navy px-6 py-3 rounded-lg text-sm inline-block">
                  Meet the Team
                </Link>
              </div>
            </div>

            <div className="relative">
              <img
                src={`${UNS}-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80`}
                alt="Queens Technologies leadership team in discussion"
                className="rounded-2xl w-full h-[420px] object-cover shadow-xl"
              />
              {/* Floating card */}
              <div
                className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-5 max-w-[220px]"
                style={{ border: '1px solid #E2E6EC' }}
              >
                <div className="text-2xl font-extrabold mb-1" style={{ color: '#1A3556' }}>3</div>
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Senior Leaders</div>
                <div className="divider" style={{ width: 32 }} />
                <p className="text-xs text-gray-500 mt-2 leading-snug">PhD & MD credentials across medicine and technology</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ── */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <p className="section-label mb-4">Our Capabilities</p>
              <div className="divider mb-6" />
              <h2 className="text-3xl lg:text-4xl font-extrabold" style={{ color: '#0E2139' }}>
                Eight Integrated Domains<br />of Healthcare Expertise
              </h2>
            </div>
            <Link
              to="/services"
              className="btn-outline-navy px-6 py-3 rounded-lg text-sm inline-flex items-center gap-2 shrink-0"
            >
              All Services
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredServices.map((svc) => (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className="group block rounded-2xl overflow-hidden card-shadow bg-white"
                style={{ border: '1px solid #E2E6EC' }}
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={svc.image}
                    alt={svc.name}
                    className="img-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 service-img-overlay" />
                  <div className="absolute bottom-4 left-4">
                    <span
                      className="text-[10px] font-bold uppercase tracking-[0.1em] px-2.5 py-1 rounded-full"
                      style={{ background: 'rgba(184,134,26,0.9)', color: '#ffffff' }}
                    >
                      {svc.category}
                    </span>
                  </div>
                </div>
                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-2.5" style={{ color: '#0E2139' }}>{svc.name}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4">{svc.shortDesc}</p>
                  <span
                    className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors group-hover:text-[#B8861A]"
                    style={{ color: '#1A3556' }}
                  >
                    Learn More <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="btn-navy px-8 py-3.5 rounded-lg text-sm inline-flex items-center gap-2">
              View All 8 Services
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── AI SPOTLIGHT ── */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <img
          src={`${UNS}-1576091160550-2173dba999ef?auto=format&fit=crop&w=1920&q=80`}
          alt="Clinical AI technology"
          className="absolute inset-0 img-cover"
        />
        <div className="absolute inset-0" style={{ background: 'rgba(14,33,57,0.85)' }} />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label mb-4" style={{ color: '#D4A030' }}>AI & Medical Technology</p>
              <div className="divider mb-6" style={{ background: '#B8861A' }} />
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-6">
                Clinical Intelligence Designed for the Real World
              </h2>
              <p className="text-base leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.72)' }}>
                Our AI and medical software division develops next-generation clinical tools grounded
                in scientific evidence and regulatory compliance. We build systems that clinicians
                trust and patients benefit from — not theoretical prototypes.
              </p>
              <Link
                to="/ai-technology"
                className="btn-gold px-7 py-3.5 rounded-lg text-sm inline-flex items-center gap-2"
              >
                Explore AI & Technology
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { title: 'Predictive Analytics', desc: 'Risk stratification and early warning models across major clinical domains.' },
                { title: 'Medical NLP', desc: 'Clinical note processing, coding automation, and documentation intelligence.' },
                { title: 'Imaging AI', desc: 'Deep learning for radiology, pathology, and ophthalmology image analysis.' },
                { title: 'FHIR Integration', desc: 'Interoperable data exchange connecting AI tools to existing clinical systems.' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl p-5"
                  style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}
                >
                  <h4 className="text-white font-bold text-sm mb-2">{item.title}</h4>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY QUEENS TECH ── */}
      <section className="py-24 lg:py-32" style={{ background: '#F8F9FB' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img
                src={`${UNS}-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=900&q=80`}
                alt="Research laboratory"
                className="rounded-2xl w-full h-[460px] object-cover shadow-xl"
              />
              <div
                className="absolute -right-6 top-8 bg-white rounded-xl shadow-xl p-6 max-w-[200px]"
                style={{ border: '1px solid #E2E6EC' }}
              >
                <div className="text-2xl font-extrabold mb-1" style={{ color: '#B8861A' }}>FDA</div>
                <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Regulatory</div>
                <div className="divider" style={{ width: 28 }} />
                <p className="text-xs text-gray-500 mt-2 leading-snug">Deep expertise across global regulatory frameworks</p>
              </div>
            </div>

            <div>
              <p className="section-label mb-4">Why Queens Technologies</p>
              <div className="divider mb-6" />
              <h2 className="text-3xl lg:text-4xl font-extrabold mb-6" style={{ color: '#0E2139' }}>
                Science-First. Outcomes-Driven.
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                We don't apply generic technology solutions to healthcare problems. Every project
                begins with clinical and scientific first principles — ensuring that what we build
                addresses real needs and delivers verifiable results.
              </p>
              <ul className="space-y-4 mb-10">
                {whyItems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle size={18} className="mt-0.5 shrink-0" style={{ color: '#B8861A' }} />
                    <span className="text-sm text-gray-600 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/about" className="btn-navy px-6 py-3 rounded-lg text-sm inline-flex items-center gap-2">
                Our Approach
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── LEADERSHIP TEASER ── */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-label mb-4">Leadership</p>
            <div className="divider mx-auto mb-6" />
            <h2 className="text-3xl lg:text-4xl font-extrabold" style={{ color: '#0E2139' }}>
              Guided by Science and Experience
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                initials: 'NT',
                name: 'Dr. Neel N. Tinku',
                title: 'President & CEO',
                credentials: 'MD, PhD',
                desc: 'Provides strategic vision and executive leadership with extensive academic and industry experience spanning clinical medicine and healthcare technology.',
              },
              {
                initials: 'SM',
                name: 'Sabur Uddin Mirza, PhD',
                title: 'CTO & Senior Vice President',
                credentials: 'PhD',
                desc: 'Leads technology vision and R&D operations, driving development of AI systems, medical software architectures, and biotechnology platforms.',
              },
              {
                initials: 'QH',
                name: 'Qazim Hafiz',
                title: 'Vice President',
                credentials: 'MBA',
                desc: 'Oversees strategic business development, partnerships, and operational excellence across service divisions.',
              },
            ].map((leader) => (
              <div
                key={leader.name}
                className="rounded-2xl overflow-hidden card-shadow"
                style={{ border: '1px solid #E2E6EC', background: '#fff' }}
              >
                {/* Navy header */}
                <div className="relative px-7 pt-8 pb-7" style={{ background: '#1A3556' }}>
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center text-xl font-black text-white mb-4"
                    style={{ background: 'rgba(255,255,255,0.12)', border: '1.5px solid rgba(255,255,255,0.2)' }}
                  >
                    {leader.initials}
                  </div>
                  <h3 className="text-white font-bold text-base leading-snug mb-1">{leader.name}</h3>
                  <p className="text-sm mb-2" style={{ color: '#D4A030' }}>{leader.title}</p>
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                    style={{ background: 'rgba(184,134,26,0.2)', color: '#D4A030', border: '1px solid rgba(184,134,26,0.3)' }}
                  >
                    {leader.credentials}
                  </span>
                </div>
                <div className="px-7 py-6">
                  <p className="text-sm text-gray-500 leading-relaxed">{leader.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/leadership" className="btn-outline-navy px-7 py-3.5 rounded-lg text-sm inline-flex items-center gap-2">
              Full Leadership Profiles
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="relative py-24 overflow-hidden">
        <img
          src={`${UNS}-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1920&q=80`}
          alt="Medical technology"
          className="absolute inset-0 img-cover"
        />
        <div className="absolute inset-0" style={{ background: 'rgba(14,33,57,0.90)' }} />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p className="section-label mb-4" style={{ color: '#D4A030' }}>Ready to Get Started?</p>
          <h2 className="text-3xl lg:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Let's Advance Healthcare Together
          </h2>
          <p className="text-lg mb-10 max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.7)' }}>
            Whether you're developing a new medical device, deploying clinical AI, or navigating
            a regulatory challenge — our team is ready to help.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-gold px-8 py-4 rounded-lg text-base inline-flex items-center gap-2">
              Schedule a Consultation
              <ArrowRight size={16} />
            </Link>
            <Link to="/services" className="btn-outline-white px-8 py-4 rounded-lg text-base inline-block">
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
