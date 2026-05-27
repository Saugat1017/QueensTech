import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import PageBanner from '../components/PageBanner';

const UNS = 'https://images.unsplash.com/photo';

const leaders = [
  {
    initials: 'NT',
    name: 'Dr. Neel N. Tinku',
    title: 'President & Chief Executive Officer',
    credentials: 'MD, PhD',
    color: '#1A3556',
    paragraphs: [
      'Dr. Neel N. Tinku serves as President and Chief Executive Officer of Queens Technologies, Inc., providing strategic direction and executive leadership across all organizational functions and service divisions.',
      'With an advanced academic background spanning clinical medicine and health systems science, Dr. Tinku brings a unique perspective that bridges the demands of frontline clinical care with the strategic imperatives of healthcare technology development. His leadership philosophy centers on evidence-based decision-making and a relentless focus on measurable patient outcomes.',
      'Under his guidance, Queens Technologies has developed a comprehensive portfolio of healthcare technology services that address the full spectrum of organizational needs — from early-stage R&D strategy to enterprise-scale technology deployment.',
    ],
    expertise: ['Executive Leadership', 'Clinical Medicine', 'Healthcare Strategy', 'Life Sciences Policy', 'Organizational Development'],
    img: `${UNS}-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80`,
  },
  {
    initials: 'SM',
    name: 'Sabur Uddin Mirza, PhD',
    title: 'Chief Technology Officer & Senior Vice President',
    credentials: 'PhD',
    color: '#1A3556',
    paragraphs: [
      'Dr. Sabur Uddin Mirza serves as Chief Technology Officer and Senior Vice President of Queens Technologies, Inc., leading the company\'s technology vision, research and development operations, and engineering teams.',
      'A researcher and technologist with a doctoral degree and extensive academic publication history, Dr. Mirza\'s expertise spans artificial intelligence, biomedical informatics, and medical software architecture. He has led the development of clinical AI platforms, medical device software systems, and enterprise health technology solutions.',
      'Dr. Mirza oversees all technical decisions at Queens Technologies, ensuring that the company\'s technology products and consulting recommendations reflect the highest standards of scientific rigor and engineering excellence.',
    ],
    expertise: ['Artificial Intelligence', 'Biomedical Informatics', 'Medical Software Architecture', 'R&D Leadership', 'Health Data Science'],
    img: `${UNS}-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80`,
  },
  {
    initials: 'QH',
    name: 'Qazim Hafiz',
    title: 'Vice President',
    credentials: 'MBA',
    color: '#1A3556',
    paragraphs: [
      'Qazim Hafiz serves as Vice President of Queens Technologies, Inc., with executive oversight of strategic business development, client partnerships, and operational performance across the company\'s service divisions.',
      'With a strong background in healthcare business strategy and enterprise relationship management, Mr. Hafiz leads the company\'s efforts to expand its market presence across B2B and B2C segments, cultivate long-term client partnerships, and develop new service offerings aligned with market demand.',
      'His focus on operational excellence ensures that Queens Technologies consistently delivers on its commitments — maintaining the quality standards and client responsiveness that distinguish the company in a competitive market.',
    ],
    expertise: ['Strategic Business Development', 'Partnership Management', 'Healthcare Operations', 'Market Expansion', 'Client Relations'],
    img: `${UNS}-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80`,
  },
];

export default function Leadership() {
  return (
    <div>
      <PageBanner
        title="Our Leadership"
        subtitle="Queens Technologies is led by a team combining advanced academic credentials, clinical expertise, and technology innovation."
        image={`${UNS}-1531482615713-2afd69097998?auto=format&fit=crop&w=1600&q=80`}
        breadcrumb="Team"
      />

      {/* Intro */}
      <section className="py-20" style={{ background: '#F8F9FB' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p className="section-label mb-4">Leadership Philosophy</p>
          <div className="divider mx-auto mb-6" />
          <p className="text-gray-600 text-lg leading-relaxed">
            The leaders of Queens Technologies bring together the three disciplines most essential to healthcare
            technology success: deep clinical science, advanced engineering capability, and strategic business
            acumen. This combination ensures that every decision — from product design to market positioning —
            reflects the real demands of the healthcare organizations we serve.
          </p>
        </div>
      </section>

      {/* Leader profiles */}
      {leaders.map((leader, i) => (
        <section key={leader.name} className={`py-24 lg:py-32 ${i % 2 === 0 ? 'bg-white' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className={`grid lg:grid-cols-2 gap-16 items-start ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              {/* Photo + badge column */}
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={leader.img}
                    alt={leader.name}
                    className="w-full h-[520px] object-cover object-top"
                  />
                </div>
                {/* Credentials card */}
                <div
                  className="absolute -bottom-6 right-6 rounded-xl p-5 bg-white shadow-xl"
                  style={{ border: '1px solid #E2E6EC' }}
                >
                  <div className="text-xl font-extrabold mb-0.5" style={{ color: '#1A3556' }}>{leader.credentials}</div>
                  <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#B8861A' }}>Credentials</div>
                </div>
              </div>

              {/* Content column */}
              <div className="pt-4">
                <p className="section-label mb-3">{leader.title}</p>
                <div className="divider mb-5" />
                <h2 className="text-3xl lg:text-4xl font-extrabold mb-6" style={{ color: '#0E2139' }}>
                  {leader.name}
                </h2>

                {leader.paragraphs.map((p, pi) => (
                  <p key={pi} className="text-gray-600 leading-relaxed mb-4 text-base">
                    {p}
                  </p>
                ))}

                {/* Expertise */}
                <div className="mt-8 mb-8">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] mb-4" style={{ color: '#4B5568' }}>
                    Areas of Expertise
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {leader.expertise.map((e) => (
                      <span
                        key={e}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                        style={{ background: '#F1F3F6', color: '#1A3556', border: '1px solid #E2E6EC' }}
                      >
                        {e}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact */}
                <div className="flex items-center gap-4 pt-6" style={{ borderTop: '1px solid #E2E6EC' }}>
                  <a
                    href="mailto:info@queenstechnologies.com"
                    className="btn-outline-navy inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm"
                  >
                    <Mail size={15} />
                    Contact
                  </a>
                  <span className="text-xs text-gray-400">Queens Technologies, Inc.</span>
                </div>
              </div>
            </div>

            {/* Divider between leaders */}
            {i < leaders.length - 1 && (
              <div className="mt-24 border-b border-gray-100" />
            )}
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-20" style={{ background: '#1A3556' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4">Work With Our Team</h2>
          <p className="text-base mb-8 max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Our leadership team is directly involved in every client engagement, ensuring that you
            receive the highest level of expertise from day one.
          </p>
          <Link to="/contact" className="btn-gold px-8 py-4 rounded-lg text-sm inline-flex items-center gap-2">
            Schedule a Consultation
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
