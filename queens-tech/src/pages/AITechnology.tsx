import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import PageBanner from '../components/PageBanner';

const UNS = 'https://images.unsplash.com/photo';

const capabilities = [
  {
    title: 'Clinical Decision Support',
    desc: 'Evidence-based alerting and recommendation systems that surface the right information at the moment of clinical need — integrated into existing workflows without disruption.',
    img: `${UNS}-1576091160550-2173dba999ef?auto=format&fit=crop&w=700&q=80`,
  },
  {
    title: 'Predictive Risk Analytics',
    desc: 'Machine learning models for readmission prediction, disease progression scoring, sepsis early warning, and adverse event prevention across acute and ambulatory settings.',
    img: `${UNS}-1504439468489-c8920d796a29?auto=format&fit=crop&w=700&q=80`,
  },
  {
    title: 'Medical Natural Language Processing',
    desc: 'Clinical NLP for automated ICD coding, structured data extraction from physician notes, prior authorization automation, and documentation quality improvement.',
    img: `${UNS}-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=700&q=80`,
  },
  {
    title: 'Medical Imaging Intelligence',
    desc: 'Deep learning applications for radiology triage, diabetic retinopathy screening, histopathology analysis, and multi-modal imaging interpretation support.',
    img: `${UNS}-1558618666-fcd25c85cd64?auto=format&fit=crop&w=700&q=80`,
  },
  {
    title: 'Genomics & Precision Medicine AI',
    desc: 'Computational tools for variant classification, polygenic risk scoring, pharmacogenomics interpretation, and oncology biomarker analysis pipelines.',
    img: `${UNS}-1614935151651-0bea6508db6b?auto=format&fit=crop&w=700&q=80`,
  },
  {
    title: 'Population Health Analytics',
    desc: 'Enterprise analytics platforms for chronic disease management, preventive care gap identification, and value-based care performance measurement.',
    img: `${UNS}-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=700&q=80`,
  },
];

const principles = [
  'All models are validated on representative clinical populations before deployment',
  'Explainability mechanisms provide clinicians with transparent reasoning at the point of care',
  'FDA AI/ML Software as a Medical Device (SaMD) guidance alignment from day one',
  'Continuous monitoring and drift detection post-deployment',
  'Federated learning options for privacy-preserving model training',
  'HL7 FHIR interoperability for integration with existing EHR infrastructure',
  'Comprehensive audit logging for regulatory accountability',
  'Bias assessment and mitigation across demographic subgroups',
];

export default function AITechnology() {
  return (
    <div>
      <PageBanner
        title="AI & Medical Technology"
        subtitle="Clinical artificial intelligence and medical software built on rigorous validation, explainability, and regulatory compliance."
        image={`${UNS}-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=1600&q=80`}
        breadcrumb="Technology"
      />

      {/* Philosophy */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label mb-4">Our AI Philosophy</p>
              <div className="divider mb-6" />
              <h2 className="text-3xl lg:text-4xl font-extrabold mb-6" style={{ color: '#0E2139' }}>
                Built for Clinicians. Validated for Patients.
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                The promise of AI in healthcare has too often outpaced the evidence. We take a
                different approach: every algorithm we develop begins with a clearly defined clinical
                question, is trained and validated on appropriately curated real-world data, and is
                evaluated against metrics that matter to clinicians — not just data scientists.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Our team operates at the intersection of clinical medicine and data science. We design
                AI systems that integrate into clinical workflows without disrupting them, that provide
                transparent reasoning that clinicians can interrogate, and that maintain performance
                as patient populations and care patterns evolve.
              </p>
              <Link to="/contact" className="btn-navy px-7 py-3.5 rounded-lg text-sm inline-flex items-center gap-2">
                Discuss Your AI Initiative
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="relative">
              <img
                src={`${UNS}-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80`}
                alt="Clinical AI technology in use"
                className="rounded-2xl w-full h-[460px] object-cover shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-24 lg:py-32" style={{ background: '#F8F9FB' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-label mb-4">Clinical AI Capabilities</p>
            <div className="divider mx-auto mb-6" />
            <h2 className="text-3xl lg:text-4xl font-extrabold" style={{ color: '#0E2139' }}>
              AI Solutions Across the Care Continuum
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {capabilities.map((cap) => (
              <div key={cap.title} className="rounded-2xl overflow-hidden card-shadow bg-white" style={{ border: '1px solid #E2E6EC' }}>
                <div className="h-44 overflow-hidden">
                  <img src={cap.img} alt={cap.title} className="img-cover transition-transform duration-500 hover:scale-105" />
                </div>
                <div className="p-6">
                  <div className="divider mb-3" style={{ width: 24 }} />
                  <h3 className="font-bold text-base mb-3" style={{ color: '#0E2139' }}>{cap.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{cap.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-24 lg:py-32" style={{ background: '#1A3556' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] mb-4" style={{ color: '#D4A030' }}>
                Development Standards
              </p>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-6">
                Principled AI Development for Healthcare
              </h2>
              <p className="text-base leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.65)' }}>
                Our AI development process is governed by a set of non-negotiable principles
                designed to ensure that every system we deploy is safe, trustworthy, and genuinely
                useful in clinical practice.
              </p>
              <ul className="space-y-3">
                {principles.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <CheckCircle size={16} className="mt-0.5 shrink-0" style={{ color: '#B8861A' }} />
                    <span className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)' }}>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <img
                src={`${UNS}-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=900&q=80`}
                alt="Medical research and validation"
                className="rounded-2xl w-full h-[460px] object-cover shadow-xl"
              />
              <div
                className="absolute -bottom-6 -left-6 rounded-xl p-6"
                style={{ background: '#fff', border: '1px solid #E2E6EC', boxShadow: '0 8px 32px rgba(0,0,0,0.15)', maxWidth: 220 }}
              >
                <div className="text-2xl font-extrabold mb-1" style={{ color: '#1A3556' }}>FDA</div>
                <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#9AA3B0' }}>SaMD Aligned</div>
                <div className="divider" style={{ width: 28 }} />
                <p className="text-xs mt-2 leading-snug" style={{ color: '#4B5568' }}>All AI products designed for regulatory pathway compliance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold mb-4" style={{ color: '#0E2139' }}>Ready to Build Responsible Clinical AI?</h2>
          <p className="text-gray-600 leading-relaxed mb-8 max-w-2xl mx-auto">
            Whether you're starting from a clinical question or an existing data asset, our team can help
            you design, build, validate, and deploy AI tools that earn clinical trust.
          </p>
          <Link to="/contact" className="btn-gold px-8 py-4 rounded-lg text-sm inline-flex items-center gap-2">
            Schedule a Technical Consultation
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
