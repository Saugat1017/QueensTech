export interface Service {
  slug: string;
  name: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  image: string;           // card thumbnail
  bannerImage: string;     // full-width page banner
  features: { title: string; desc: string }[];
  outcomes: string[];
  markets: string[];
}

const UNS = 'https://images.unsplash.com/photo';

export const services: Service[] = [
  {
    slug: 'biotechnology',
    name: 'Biotechnology',
    category: 'Research & Development',
    shortDesc: 'Strategic R&D consulting for biotech pipelines, biomarker discovery, and translational science programs.',
    fullDesc:
      'Queens Technologies brings deep scientific expertise to biotechnology organizations navigating the complex journey from bench to bedside. Our team supports assay development, biomarker strategy, translational research frameworks, and laboratory operations — providing the scientific and operational infrastructure needed to move programs forward with confidence.',
    image: `${UNS}-1582719471384-894fbb16e074?auto=format&fit=crop&w=800&q=80`,
    bannerImage: `${UNS}-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1600&q=80`,
    features: [
      { title: 'Assay Development', desc: 'Design and validation of diagnostic and research assays aligned with regulatory requirements.' },
      { title: 'Biomarker Discovery', desc: 'Computational and experimental approaches to identify and validate disease biomarkers.' },
      { title: 'Translational Research', desc: 'Bridging pre-clinical findings to first-in-human studies with structured development plans.' },
      { title: 'Laboratory Operations', desc: 'GLP/GMP compliance, quality management systems, and lab capacity planning.' },
      { title: 'Pipeline Strategy', desc: 'Portfolio prioritization and go/no-go decision frameworks for R&D investment.' },
      { title: 'CMC Consulting', desc: 'Chemistry, manufacturing, and controls guidance for biologics and specialty compounds.' },
    ],
    outcomes: [
      'Accelerated IND-enabling study timelines',
      'Regulatory-ready data packages',
      'Optimized R&D resource allocation',
      'Strengthened IP positioning',
    ],
    markets: ['Pharmaceutical', 'Biotech Start-ups', 'Research Institutions', 'Academic Medical Centers'],
  },
  {
    slug: 'medical-devices',
    name: 'Medical Devices',
    category: 'Device Development',
    shortDesc: 'End-to-end medical device development: design validation, regulatory pathway analysis, and clinical evaluation support.',
    fullDesc:
      'From concept to clearance, Queens Technologies supports medical device manufacturers with the scientific, regulatory, and clinical expertise required to develop safe and effective devices. We work across hardware and software-based devices, helping clients navigate FDA, CE, and international regulatory requirements while managing risk, verification, and validation activities.',
    image: `${UNS}-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80`,
    bannerImage: `${UNS}-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1600&q=80`,
    features: [
      { title: 'Design Controls', desc: 'ISO 13485-compliant design control systems from concept through design freeze.' },
      { title: 'Regulatory Strategy', desc: '510(k), PMA, De Novo, and CE marking pathway analysis and submission support.' },
      { title: 'Risk Management', desc: 'ISO 14971 risk analysis, FMEA, and hazard analysis throughout the device lifecycle.' },
      { title: 'V&V Testing', desc: 'Verification and validation protocol development and testing oversight.' },
      { title: 'Clinical Evaluation', desc: 'CER preparation, clinical study design, and post-market surveillance frameworks.' },
      { title: 'Human Factors', desc: 'Usability engineering and human factors studies for IEC 62366 compliance.' },
    ],
    outcomes: [
      'Faster time to regulatory clearance',
      'Reduced audit findings',
      'Market-ready quality management systems',
      'Clinical evidence packages for global markets',
    ],
    markets: ['Medical Device OEMs', 'Start-ups', 'Hospital Systems', 'Diagnostics Companies'],
  },
  {
    slug: 'clinical-ai',
    name: 'Clinical AI',
    category: 'Artificial Intelligence',
    shortDesc: 'AI-powered clinical decision support, predictive analytics, and intelligent diagnostics designed for real healthcare environments.',
    fullDesc:
      'Our clinical AI team develops machine learning systems that work alongside clinicians — not in place of them. Every model we build is grounded in rigorous clinical validation, explainability standards, and regulatory alignment. From risk stratification engines to NLP-powered documentation tools, our solutions address tangible care delivery challenges with measurable outcomes.',
    image: `${UNS}-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80`,
    bannerImage: `${UNS}-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=1600&q=80`,
    features: [
      { title: 'Clinical Decision Support', desc: 'Evidence-based alerting and recommendation systems integrated into clinical workflows.' },
      { title: 'Predictive Risk Models', desc: 'Machine learning models for readmission risk, disease progression, and adverse events.' },
      { title: 'Medical NLP', desc: 'Natural language processing for clinical note analysis, coding automation, and documentation.' },
      { title: 'Medical Imaging AI', desc: 'Deep learning models for radiology, pathology, and ophthalmology image interpretation.' },
      { title: 'Explainable AI', desc: 'Transparent model outputs with feature attribution for clinician trust and accountability.' },
      { title: 'Regulatory Alignment', desc: 'SaMD classification, FDA AI/ML guidance compliance, and audit trail design.' },
    ],
    outcomes: [
      'Improved early detection rates',
      'Reduced clinician cognitive burden',
      'Measurable impact on patient outcomes',
      'Compliant AI model deployment pipelines',
    ],
    markets: ['Hospital Systems', 'Specialty Clinics', 'Health Insurers', 'Pharma R&D'],
  },
  {
    slug: 'medical-software',
    name: 'Medical Software',
    category: 'Software Development',
    shortDesc: 'HIPAA-compliant healthcare software: patient management, telehealth systems, and regulatory-grade clinical applications.',
    fullDesc:
      'Queens Technologies designs and builds healthcare software that meets the strict demands of clinical operations and regulatory oversight. From patient-facing portals to back-office clinical management tools, we deliver software that is secure, interoperable, and built with the clinical user in mind. Our development process incorporates health IT standards from day one.',
    image: `${UNS}-1504439468489-c8920d796a29?auto=format&fit=crop&w=800&q=80`,
    bannerImage: `${UNS}-1551601651-2a8555f1a136?auto=format&fit=crop&w=1600&q=80`,
    features: [
      { title: 'Patient Management Platforms', desc: 'Scheduling, registration, and care coordination software tailored to clinical workflows.' },
      { title: 'Telehealth Systems', desc: 'HIPAA-compliant video consultation, asynchronous messaging, and remote monitoring tools.' },
      { title: 'EHR Integration', desc: 'HL7 FHIR APIs connecting clinical applications with major EHR platforms seamlessly.' },
      { title: 'Clinical Decision Tools', desc: 'Point-of-care software providing evidence-based guidance at the moment of need.' },
      { title: 'Data Security', desc: 'End-to-end encryption, role-based access controls, and full HIPAA compliance architecture.' },
      { title: 'SaMD Compliance', desc: 'Software as a Medical Device design controls, testing, and regulatory documentation.' },
    ],
    outcomes: [
      'Reduced administrative burden on clinical staff',
      'Improved patient engagement metrics',
      'Seamless data flow across care settings',
      'Regulatory-ready software documentation',
    ],
    markets: ['Ambulatory Clinics', 'Health Systems', 'Specialty Providers', 'Digital Health Startups'],
  },
  {
    slug: 'medtech-platforms',
    name: 'MedTech Platforms',
    category: 'Platform Engineering',
    shortDesc: 'Scalable healthcare technology platforms: IoMT infrastructure, EMR connectivity, and real-time clinical data systems.',
    fullDesc:
      'Modern healthcare runs on data — and the infrastructure to move, store, and act on that data must be reliable, secure, and interoperable. Queens Technologies architects enterprise MedTech platforms that connect medical devices, clinical systems, and analytics layers into cohesive, real-time ecosystems supporting both inpatient and remote care environments.',
    image: `${UNS}-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80`,
    bannerImage: `${UNS}-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80`,
    features: [
      { title: 'IoMT Architecture', desc: 'Internet of Medical Things device connectivity, edge computing, and data aggregation frameworks.' },
      { title: 'Real-Time Data Pipelines', desc: 'High-throughput streaming architectures for continuous clinical monitoring and alerting.' },
      { title: 'Interoperability Layers', desc: 'HL7 FHIR, DICOM, and proprietary protocol integration across disparate clinical systems.' },
      { title: 'Cloud & Hybrid Deployment', desc: 'HIPAA-compliant cloud architectures with hybrid deployment for sensitive clinical environments.' },
      { title: 'Analytics Infrastructure', desc: 'Clinical data warehouses and population health analytics platforms at scale.' },
      { title: 'Platform Security', desc: 'Zero-trust security models, continuous monitoring, and healthcare-specific compliance controls.' },
    ],
    outcomes: [
      'Unified view of patient data across care settings',
      'Reduced data silos and manual reconciliation',
      'Scalable infrastructure for growing patient volumes',
      'Accelerated time-to-insight for clinical operations',
    ],
    markets: ['IDNs & Health Systems', 'Medical Device Companies', 'Health IT Vendors', 'Payers'],
  },
  {
    slug: 'b2b-solutions',
    name: 'B2B Solutions',
    category: 'Enterprise Healthcare',
    shortDesc: 'Enterprise technology solutions for hospitals, health systems, pharmaceutical manufacturers, and healthcare payers.',
    fullDesc:
      'Queens Technologies serves enterprise healthcare organizations with technology solutions designed for scale, reliability, and measurable ROI. Our B2B engagements span digital transformation programs, clinical workflow redesign, health data analytics, and technology vendor evaluation — helping large organizations make better technology decisions and implement them effectively.',
    image: `${UNS}-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80`,
    bannerImage: `${UNS}-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80`,
    features: [
      { title: 'Digital Transformation', desc: 'Structured programs to modernize clinical and administrative technology across health systems.' },
      { title: 'Health Analytics', desc: 'Enterprise analytics platforms for quality reporting, operational performance, and population health.' },
      { title: 'Vendor Evaluation', desc: 'Independent technology assessments and RFP support for major health IT procurement decisions.' },
      { title: 'Clinical Workflow Redesign', desc: 'Process analysis and technology-enabled workflow optimization across care delivery settings.' },
      { title: 'Strategic Partnerships', desc: 'Co-development and go-to-market partnership structures for healthcare technology companies.' },
      { title: 'Training & Change Management', desc: 'Stakeholder engagement and staff training programs for successful technology adoption.' },
    ],
    outcomes: [
      'Measurable operational efficiency improvements',
      'Successful enterprise technology deployments',
      'Reduced total cost of ownership',
      'Improved clinician and staff adoption rates',
    ],
    markets: ['Health Systems & IDNs', 'Pharmaceutical Companies', 'Insurance Payers', 'Government Health Agencies'],
  },
  {
    slug: 'consumer-health',
    name: 'Consumer Health',
    category: 'B2C Digital Health',
    shortDesc: 'Patient-facing digital health products: mobile apps, wellness platforms, and consumer medical devices.',
    fullDesc:
      'Consumers are increasingly active participants in their own health — and the technology serving them must be engaging, intuitive, and clinically sound. Queens Technologies designs consumer health products that bridge the gap between clinical guidance and everyday behavior, creating experiences that genuinely support long-term health management and engagement.',
    image: `${UNS}-1571772996211-2f02c9727629?auto=format&fit=crop&w=800&q=80`,
    bannerImage: `${UNS}-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1600&q=80`,
    features: [
      { title: 'Mobile Health Apps', desc: 'iOS and Android health applications for chronic disease management, medication adherence, and wellness tracking.' },
      { title: 'Wearable Integration', desc: 'SDK and API connectivity with consumer wearables for passive health data capture and coaching.' },
      { title: 'Patient Engagement Platforms', desc: 'Personalized health education, goal setting, and coach-to-patient communication tools.' },
      { title: 'Remote Monitoring', desc: 'Consumer-grade remote patient monitoring with escalation pathways to clinical care teams.' },
      { title: 'Behavioral Science Design', desc: 'Evidence-based behavior change frameworks integrated into product user experience design.' },
      { title: 'HIPAA-Compliant Consumer Data', desc: 'Privacy-first data architectures protecting personal health information at consumer scale.' },
    ],
    outcomes: [
      'Higher patient activation and adherence rates',
      'Reduced unnecessary care utilization',
      'Improved chronic disease self-management',
      'Revenue-generating digital health product lines',
    ],
    markets: ['Payers & Insurers', 'Wellness Brands', 'Specialty Pharmacies', 'Employer Health Programs'],
  },
  {
    slug: 'consulting',
    name: 'Medical Consulting',
    category: 'Advisory Services',
    shortDesc: 'Expert advisory for healthcare organizations navigating regulatory strategy, clinical operations, and technology adoption.',
    fullDesc:
      'The healthcare industry moves at a pace that demands both deep domain knowledge and the ability to act quickly and decisively. Queens Technologies provides clinical, regulatory, and strategic consulting services to organizations at critical junctures — whether launching a new product, entering a new market, preparing for an inspection, or evaluating a major technology investment.',
    image: `${UNS}-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80`,
    bannerImage: `${UNS}-1551836022-4196926e2a7a?auto=format&fit=crop&w=1600&q=80`,
    features: [
      { title: 'Regulatory Affairs', desc: 'FDA, EMA, and international regulatory strategy for drugs, biologics, devices, and combination products.' },
      { title: 'Clinical Operations', desc: 'Trial management, site selection, data management, and GCP compliance consulting.' },
      { title: 'Market Access', desc: 'Reimbursement strategy, health economics, and payer engagement for new healthcare products.' },
      { title: 'Due Diligence', desc: 'Technical and clinical due diligence for life sciences M&A, licensing, and investment transactions.' },
      { title: 'Inspection Readiness', desc: 'FDA mock inspections, QMSR gap analysis, and corrective action planning.' },
      { title: 'Executive Advisory', desc: 'Fractional C-suite and board-level advisory services for emerging healthcare companies.' },
    ],
    outcomes: [
      'Successful regulatory submissions and inspections',
      'Clear market access and reimbursement strategies',
      'Informed investment and partnership decisions',
      'Operational readiness for rapid growth',
    ],
    markets: ['Emerging Biotech', 'Medical Device Companies', 'Private Equity', 'Health System Executives'],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
