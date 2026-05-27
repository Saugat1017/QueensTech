import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageBanner from '../components/PageBanner';

const UNS = 'https://images.unsplash.com/photo';

const values = [
  {
    title: 'Scientific Integrity',
    desc: 'Every recommendation, product, and solution we deliver is rooted in evidence-based science and peer-reviewed methodology.',
    img: `${UNS}-1582719471384-894fbb16e074?auto=format&fit=crop&w=600&q=80`,
  },
  {
    title: 'Clinical Relevance',
    desc: 'We design for the reality of healthcare — not the ideal. Our solutions address genuine clinical challenges with practical, deployable answers.',
    img: `${UNS}-1581093450021-4a7360e9a6b5?auto=format&fit=crop&w=600&q=80`,
  },
  {
    title: 'Regulatory Commitment',
    desc: 'We treat regulatory compliance as a foundation, not an afterthought — building it into every phase of design and development.',
    img: `${UNS}-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80`,
  },
  {
    title: 'Patient-Centered Impact',
    desc: 'Ultimately, our work is measured by its effect on patients. Every project is evaluated against this standard.',
    img: `${UNS}-1571772996211-2f02c9727629?auto=format&fit=crop&w=600&q=80`,
  },
];

const milestones = [
  { year: 'Founded', event: 'Queens Technologies, Inc. established in Queens, New York, with a mission to bridge science and clinical practice.' },
  { year: 'Biotech', event: 'Expanded biotechnology consulting practice to support pharmaceutical R&D and diagnostic assay development.' },
  { year: 'Medical AI', event: 'Launched clinical AI division, developing predictive models and NLP tools for health system partners.' },
  { year: 'MedTech', event: 'Introduced MedTech platform engineering practice, integrating IoMT and interoperability solutions for enterprise clients.' },
  { year: 'Growth', event: 'Expanded service offerings to eight integrated domains spanning the full healthcare technology spectrum.' },
];

export default function About() {
  return (
    <div>
      <PageBanner
        title="About Queens Technologies"
        subtitle="A specialized healthcare technology company committed to advancing the standard of care through integrated science, technology, and clinical expertise."
        image={`${UNS}-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80`}
        breadcrumb="Our Company"
      />

      {/* Mission */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label mb-4">Our Foundation</p>
              <div className="divider mb-6" />
              <h2 className="text-3xl lg:text-4xl font-extrabold mb-6" style={{ color: '#0E2139' }}>
                Bridging the Gap Between Discovery and Clinical Practice
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                Queens Technologies, Inc. was established to address a persistent challenge in the healthcare
                industry: the gap between scientific discovery and practical, patient-facing solutions. Too
                often, promising research fails to translate into clinical tools that providers can actually
                use — not because the science is flawed, but because the path from laboratory to deployment
                is poorly navigated.
              </p>
              <p className="text-gray-600 leading-relaxed mb-5">
                We founded this company to change that. By combining deep clinical knowledge, technology
                engineering expertise, and regulatory experience within a single organization, we can
                guide projects through every stage of development — from initial research design to
                regulatory submission and market deployment.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our team includes practitioners who have worked inside health systems, pharmaceutical
                companies, device manufacturers, and academic medical centers. We bring those perspectives
                to every engagement, ensuring that our solutions reflect the real demands of the healthcare
                environment they are designed to serve.
              </p>
            </div>

            <div className="space-y-6">
              {/* Mission card */}
              <div className="rounded-2xl p-8" style={{ background: '#1A3556' }}>
                <p className="text-xs font-bold uppercase tracking-[0.15em] mb-4" style={{ color: '#D4A030' }}>Mission</p>
                <p className="text-white text-lg font-semibold leading-relaxed">
                  "To empower the healthcare ecosystem with intelligent, evidence-based technologies
                  that improve patient outcomes and operational excellence at every level of care."
                </p>
              </div>
              {/* Vision card */}
              <div className="rounded-2xl p-8" style={{ background: '#F8F9FB', border: '1px solid #E2E6EC' }}>
                <p className="text-xs font-bold uppercase tracking-[0.15em] mb-4" style={{ color: '#B8861A' }}>Vision</p>
                <p className="text-gray-700 text-base leading-relaxed">
                  A healthcare system where the best available science reaches every patient,
                  delivered through technology that is trustworthy, interoperable, and built
                  for the people who depend on it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32" style={{ background: '#F8F9FB' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-label mb-4">What We Stand For</p>
            <div className="divider mx-auto mb-6" />
            <h2 className="text-3xl lg:text-4xl font-extrabold" style={{ color: '#0E2139' }}>Our Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl overflow-hidden card-shadow bg-white" style={{ border: '1px solid #E2E6EC' }}>
                <div className="h-40 overflow-hidden">
                  <img src={v.img} alt={v.title} className="img-cover transition-transform duration-500 hover:scale-105" />
                </div>
                <div className="p-6">
                  <div className="divider mb-3" style={{ width: 28 }} />
                  <h3 className="font-bold text-base mb-2" style={{ color: '#0E2139' }}>{v.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="section-label mb-4">Our Journey</p>
              <div className="divider mb-6" />
              <h2 className="text-3xl lg:text-4xl font-extrabold mb-6" style={{ color: '#0E2139' }}>
                Building a Comprehensive Healthcare Technology Practice
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Since our founding in Queens, New York, we have systematically expanded our capabilities
                to meet the full spectrum of healthcare technology needs — growing from a focused
                consulting practice to an integrated eight-domain organization.
              </p>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-px" style={{ background: '#E2E6EC' }} />
                <div className="space-y-8 pl-10">
                  {milestones.map((m) => (
                    <div key={m.year} className="relative">
                      <div
                        className="absolute -left-6 w-3 h-3 rounded-full top-1.5"
                        style={{ background: '#B8861A', border: '2px solid white', outline: '2px solid #B8861A' }}
                      />
                      <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: '#B8861A' }}>{m.year}</div>
                      <p className="text-sm text-gray-600 leading-relaxed">{m.event}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src={`${UNS}-1579165466741-7f35e4755660?auto=format&fit=crop&w=900&q=80`}
                alt="Research laboratory"
                className="rounded-2xl w-full h-[500px] object-cover shadow-xl"
              />
              <div
                className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-6"
                style={{ border: '1px solid #E2E6EC', maxWidth: 220 }}
              >
                <div className="text-2xl font-extrabold mb-1" style={{ color: '#1A3556' }}>8+</div>
                <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Service Domains</div>
                <div className="divider" style={{ width: 28 }} />
                <p className="text-xs text-gray-500 mt-2 leading-snug">Spanning research through commercialization</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-24 lg:py-32" style={{ background: '#1A3556' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.15em] mb-4" style={{ color: '#D4A030' }}>How We Work</p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-4">Our Approach</h2>
            <p className="text-base max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Every engagement follows a structured methodology that ensures scientific rigor, regulatory alignment, and practical clinical value.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Needs Analysis', body: 'We begin with a deep understanding of the clinical, operational, and regulatory context before proposing any solution.' },
              { step: '02', title: 'Evidence Review', body: 'Every strategy is grounded in peer-reviewed literature and real-world clinical data from comparable settings.' },
              { step: '03', title: 'Iterative Build', body: 'Development proceeds in structured cycles with continuous clinical input, ensuring fit at every stage.' },
              { step: '04', title: 'Validated Delivery', body: 'We do not consider a project complete until performance has been validated against predefined clinical benchmarks.' },
            ].map((item) => (
              <div key={item.step} className="rounded-2xl p-7" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="text-3xl font-black mb-4" style={{ color: 'rgba(184,134,26,0.5)' }}>{item.step}</div>
                <h3 className="text-white font-bold text-base mb-3">{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>{item.body}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/contact" className="btn-gold px-8 py-3.5 rounded-lg text-sm inline-flex items-center gap-2">
              Start a Conversation
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
