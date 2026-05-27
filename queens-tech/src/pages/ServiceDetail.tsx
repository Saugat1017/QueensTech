import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowRight, CheckCircle, Building2 } from 'lucide-react';
import { getService, services } from '../data/services';
import PageBanner from '../components/PageBanner';

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = getService(slug ?? '');

  if (!service) return <Navigate to="/services" replace />;

  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div>
      <PageBanner
        title={service.name}
        subtitle={service.shortDesc}
        image={service.bannerImage}
        breadcrumb={`Services / ${service.category}`}
      />

      {/* Main content */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Left — main */}
            <div className="lg:col-span-2">
              <p className="section-label mb-4">{service.category}</p>
              <div className="divider mb-8" />

              <h2 className="text-3xl font-extrabold mb-6" style={{ color: '#0E2139' }}>
                Service Overview
              </h2>
              <p className="text-gray-600 leading-relaxed text-base mb-12">
                {service.fullDesc}
              </p>

              {/* Features grid */}
              <h3 className="text-xl font-extrabold mb-6" style={{ color: '#0E2139' }}>
                Core Capabilities
              </h3>
              <div className="grid sm:grid-cols-2 gap-5 mb-14">
                {service.features.map((f) => (
                  <div
                    key={f.title}
                    className="rounded-xl p-5"
                    style={{ background: '#F8F9FB', border: '1px solid #E2E6EC' }}
                  >
                    <div className="divider mb-3" style={{ width: 24 }} />
                    <h4 className="font-bold text-sm mb-2" style={{ color: '#0E2139' }}>{f.title}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
                  </div>
                ))}
              </div>

              {/* Image */}
              <div className="rounded-2xl overflow-hidden mb-14">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-72 object-cover"
                />
              </div>

              {/* Outcomes */}
              <h3 className="text-xl font-extrabold mb-6" style={{ color: '#0E2139' }}>
                Typical Client Outcomes
              </h3>
              <ul className="space-y-3">
                {service.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-3">
                    <CheckCircle size={18} className="mt-0.5 shrink-0" style={{ color: '#B8861A' }} />
                    <span className="text-gray-600 text-sm leading-relaxed">{o}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right — sidebar */}
            <div className="space-y-7">
              {/* CTA card */}
              <div className="rounded-2xl p-7 sticky top-24" style={{ background: '#1A3556' }}>
                <h3 className="text-white font-bold text-lg mb-3">Start a Conversation</h3>
                <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.65)' }}>
                  Ready to explore how our {service.name} capabilities can support your organization?
                </p>
                <Link
                  to="/contact"
                  className="btn-gold block text-center px-5 py-3 rounded-lg text-sm mb-3"
                >
                  Schedule Consultation
                </Link>
                <Link
                  to="/services"
                  className="block text-center px-5 py-3 rounded-lg text-sm font-medium transition-colors"
                  style={{ color: 'rgba(255,255,255,0.55)', border: '1px solid rgba(255,255,255,0.15)' }}
                >
                  ← All Services
                </Link>

                {/* Markets served */}
                <div className="mt-7 pt-7" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                  <div className="flex items-center gap-2 mb-4">
                    <Building2 size={14} style={{ color: '#D4A030' }} />
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#D4A030' }}>Markets Served</span>
                  </div>
                  <ul className="space-y-2">
                    {service.markets.map((m) => (
                      <li key={m} className="text-xs flex items-center gap-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                        <div className="w-1 h-1 rounded-full" style={{ background: '#B8861A' }} />
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="py-20" style={{ background: '#F8F9FB', borderTop: '1px solid #E2E6EC' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold mb-8" style={{ color: '#0E2139' }}>Related Services</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {otherServices.map((svc) => (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className="group block rounded-xl overflow-hidden card-shadow bg-white"
                style={{ border: '1px solid #E2E6EC' }}
              >
                <div className="h-40 overflow-hidden relative">
                  <img src={svc.image} alt={svc.name} className="img-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 service-img-overlay" />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-sm mb-1.5" style={{ color: '#0E2139' }}>{svc.name}</h3>
                  <p className="text-xs text-gray-500 line-clamp-2 mb-3">{svc.shortDesc}</p>
                  <span className="text-xs font-semibold inline-flex items-center gap-1 transition-colors group-hover:text-[#B8861A]" style={{ color: '#1A3556' }}>
                    View <ArrowRight size={11} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
