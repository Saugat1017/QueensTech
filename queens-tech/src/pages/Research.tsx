import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import PageBanner from '../components/PageBanner';

const UNS = 'https://images.unsplash.com/photo';

const domains = [
  {
    title: 'Genomics & Precision Medicine',
    desc: 'Computational genomics, variant analysis, polygenic risk scoring, and personalized therapeutic targeting informed by individual patient biology.',
    img: `${UNS}-1614935151651-0bea6508db6b?auto=format&fit=crop&w=700&q=80`,
  },
  {
    title: 'Cardiovascular & Metabolic Disease',
    desc: 'AI-driven risk modeling, early warning systems, and clinical decision tools for cardiovascular disease, diabetes, and metabolic syndrome management.',
    img: `${UNS}-1559757148-5c350d0d3c56?auto=format&fit=crop&w=700&q=80`,
  },
  {
    title: 'Drug Discovery Support',
    desc: 'Computational biology tools and AI-assisted screening platforms supporting pharmaceutical R&D, including target identification and lead optimization workflows.',
    img: `${UNS}-1582719471384-894fbb16e074?auto=format&fit=crop&w=700&q=80`,
  },
  {
    title: 'Clinical Informatics',
    desc: 'Advanced analytics for clinical operations, real-world evidence generation, outcomes research, and health services performance measurement.',
    img: `${UNS}-1504439468489-c8920d796a29?auto=format&fit=crop&w=700&q=80`,
  },
  {
    title: 'Diagnostics & Assay Science',
    desc: 'Platform support for in-vitro diagnostic development, analytical validation, and laboratory information system integration.',
    img: `${UNS}-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=700&q=80`,
  },
  {
    title: 'Digital Pathology',
    desc: 'Computer vision and deep learning applications for whole-slide image analysis, histopathology workflow augmentation, and tumor characterization.',
    img: `${UNS}-1558618666-fcd25c85cd64?auto=format&fit=crop&w=700&q=80`,
  },
];

const standards = [
  'ICH E6 Good Clinical Practice (GCP) compliance across clinical study designs',
  'ISO 13485 quality management system principles applied to all development activities',
  'FDA Guidance on Adaptive Designs and Real-World Evidence frameworks',
  'CONSORT, STROBE, and TRIPOD reporting standards for research outputs',
  'Statistical rigor including pre-specified analysis plans and multiplicity corrections',
  'Ethical review and IRB alignment for all clinical data utilization',
];

export default function Research() {
  return (
    <div>
      <PageBanner
        title="Research & Expertise"
        subtitle="Scientific depth across multiple disciplines of biomedical science, health informatics, and clinical technology."
        image={`${UNS}-1579165466741-7f35e4755660?auto=format&fit=crop&w=1600&q=80`}
        breadcrumb="Science & Research"
      />

      {/* Intro */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label mb-4">Scientific Foundation</p>
              <div className="divider mb-6" />
              <h2 className="text-3xl lg:text-4xl font-extrabold mb-6" style={{ color: '#0E2139' }}>
                Rigorous Science at the Core of Everything We Do
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                The credibility of any healthcare technology organization rests ultimately on
                its scientific foundation. At Queens Technologies, research rigor is not a
                differentiator — it is a baseline expectation that informs every engagement,
                every recommendation, and every product we deliver.
              </p>
              <p className="text-gray-600 leading-relaxed mb-5">
                Our team maintains active expertise across a range of biomedical disciplines, ensuring
                that we can engage substantively with the scientific content of every project — not
                just the technical or business dimensions. This depth allows us to contribute
                meaningfully to research design, evidence synthesis, and clinical validation
                activities that many technology firms simply cannot support.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We hold ourselves to the same evidence standards we apply to our clients' products:
                every recommendation we make should be defensible against scientific scrutiny.
              </p>
            </div>

            <div className="relative">
              <img
                src={`${UNS}-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=900&q=80`}
                alt="Scientific research laboratory"
                className="rounded-2xl w-full h-[480px] object-cover shadow-xl"
              />
              <div
                className="absolute -bottom-6 -right-6 rounded-xl p-6 bg-white shadow-xl"
                style={{ border: '1px solid #E2E6EC', maxWidth: 210 }}
              >
                <div className="text-2xl font-extrabold mb-1" style={{ color: '#1A3556' }}>6+</div>
                <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: '#9AA3B0' }}>Research Domains</div>
                <div className="divider" style={{ width: 28 }} />
                <p className="text-xs text-gray-500 mt-2 leading-snug">Spanning genomics to digital pathology</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Domains */}
      <section className="py-24 lg:py-32" style={{ background: '#F8F9FB' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-label mb-4">Areas of Scientific Focus</p>
            <div className="divider mx-auto mb-6" />
            <h2 className="text-3xl lg:text-4xl font-extrabold" style={{ color: '#0E2139' }}>
              Research Domains
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {domains.map((d) => (
              <div key={d.title} className="rounded-2xl overflow-hidden card-shadow bg-white" style={{ border: '1px solid #E2E6EC' }}>
                <div className="h-48 overflow-hidden">
                  <img src={d.img} alt={d.title} className="img-cover transition-transform duration-500 hover:scale-105" />
                </div>
                <div className="p-6">
                  <div className="divider mb-3" style={{ width: 24 }} />
                  <h3 className="font-bold text-base mb-2.5" style={{ color: '#0E2139' }}>{d.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="py-24 lg:py-32" style={{ background: '#1A3556' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] mb-4" style={{ color: '#D4A030' }}>Quality Standards</p>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-6">
                Held to the Highest Scientific Standards
              </h2>
              <p className="text-base leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.65)' }}>
                Our research and development activities are governed by internationally recognized
                quality and reporting standards across every domain we operate in.
              </p>
              <ul className="space-y-4">
                {standards.map((s) => (
                  <li key={s} className="flex items-start gap-3">
                    <CheckCircle size={16} className="mt-0.5 shrink-0" style={{ color: '#B8861A' }} />
                    <span className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)' }}>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-5">
              {[
                { img: `${UNS}-1581093450021-4a7360e9a6b5?auto=format&fit=crop&w=600&q=80`, label: 'Laboratory Science' },
                { img: `${UNS}-1614935151651-0bea6508db6b?auto=format&fit=crop&w=600&q=80`, label: 'Genomics Research' },
                { img: `${UNS}-1504439468489-c8920d796a29?auto=format&fit=crop&w=600&q=80`, label: 'Clinical Informatics' },
                { img: `${UNS}-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80`, label: 'Medical Imaging' },
              ].map((item) => (
                <div key={item.label} className="rounded-xl overflow-hidden relative h-44">
                  <img src={item.img} alt={item.label} className="img-cover" />
                  <div className="absolute inset-0" style={{ background: 'rgba(14,33,57,0.4)' }} />
                  <div className="absolute bottom-3 left-3">
                    <span className="text-white text-xs font-semibold">{item.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-label mb-4">How We Work</p>
            <div className="divider mx-auto mb-6" />
            <h2 className="text-3xl font-extrabold" style={{ color: '#0E2139' }}>Research Methodology</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {[
              { n: '01', t: 'Clinical Problem Definition', b: 'Every project begins with a precise clinical question and an understanding of how the answer will change practice or inform decisions.' },
              { n: '02', t: 'Evidence Synthesis', b: 'Systematic review of existing literature and real-world evidence to establish what is already known and where gaps remain.' },
              { n: '03', t: 'Hypothesis-Driven Development', b: 'All development activities are guided by pre-specified hypotheses and success criteria defined before data collection begins.' },
              { n: '04', t: 'Validated Implementation', b: 'Clinical validation against pre-specified benchmarks before any tool or system transitions to active deployment.' },
            ].map((item) => (
              <div key={item.n} className="rounded-2xl p-7" style={{ background: '#F8F9FB', border: '1px solid #E2E6EC' }}>
                <div className="text-3xl font-black mb-4" style={{ color: '#E2E6EC' }}>{item.n}</div>
                <div className="divider mb-4" style={{ width: 24 }} />
                <h3 className="font-bold text-sm mb-3" style={{ color: '#0E2139' }}>{item.t}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{item.b}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/contact" className="btn-navy px-8 py-4 rounded-lg text-sm inline-flex items-center gap-2">
              Discuss Your Research Initiative
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
