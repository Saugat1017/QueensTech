import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { services } from '../data/services';
import PageBanner from '../components/PageBanner';

const UNS = 'https://images.unsplash.com/photo';

export default function Services() {
  return (
    <div>
      <PageBanner
        title="Our Services"
        subtitle="Eight integrated domains of healthcare technology expertise — from bench science to enterprise deployment."
        image={`${UNS}-1516549655169-df83a0774514?auto=format&fit=crop&w=1600&q=80`}
        breadcrumb="What We Do"
      />

      {/* Intro */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="section-label mb-4">Integrated Capabilities</p>
            <div className="divider mx-auto mb-6" />
            <p className="text-gray-600 text-lg leading-relaxed">
              Queens Technologies offers a comprehensive portfolio of healthcare technology services
              designed to work independently or in concert. Our integrated approach means clients can
              engage us across multiple domains — ensuring consistency, efficiency, and strategic alignment
              throughout their healthcare technology initiatives.
            </p>
          </div>

          {/* All services grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((svc) => (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className="group block rounded-2xl overflow-hidden card-shadow bg-white"
                style={{ border: '1px solid #E2E6EC' }}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={svc.image}
                    alt={svc.name}
                    className="img-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 service-img-overlay" />
                  <div className="absolute bottom-4 left-4">
                    <span
                      className="text-[10px] font-bold uppercase tracking-[0.1em] px-2.5 py-1 rounded-full"
                      style={{ background: 'rgba(184,134,26,0.9)', color: '#fff' }}
                    >
                      {svc.category}
                    </span>
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="text-xl font-bold mb-3" style={{ color: '#0E2139' }}>{svc.name}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-5">{svc.shortDesc}</p>
                  {/* Feature preview */}
                  <ul className="space-y-1.5 mb-5">
                    {svc.features.slice(0, 3).map((f) => (
                      <li key={f.title} className="flex items-center gap-2 text-xs text-gray-500">
                        <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#B8861A' }} />
                        {f.title}
                      </li>
                    ))}
                  </ul>
                  <span
                    className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors group-hover:text-[#B8861A]"
                    style={{ color: '#1A3556' }}
                  >
                    View Service Detail <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: '#F8F9FB', borderTop: '1px solid #E2E6EC' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold mb-4" style={{ color: '#0E2139' }}>Not Sure Where to Start?</h2>
          <p className="text-gray-600 leading-relaxed mb-8 max-w-2xl mx-auto">
            Many of our engagements begin with a strategic consultation. Our team will help you identify
            the right combination of services to address your organization's specific challenges and goals.
          </p>
          <Link to="/contact" className="btn-navy px-8 py-4 rounded-lg text-sm inline-flex items-center gap-2">
            Schedule a Free Consultation
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
