import { useState } from 'react';
import { MapPin, Mail, Clock, CheckCircle, Send } from 'lucide-react';
import PageBanner from '../components/PageBanner';

const UNS = 'https://images.unsplash.com/photo';

const inquiryTypes = [
  'Biotechnology Consulting',
  'Medical Device Development',
  'Clinical AI / Machine Learning',
  'Medical Software Development',
  'MedTech Platform Engineering',
  'B2B Enterprise Solutions',
  'Strategic Consulting & Advisory',
  'General Inquiry',
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', org: '', role: '', inquiry: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise(res => setTimeout(res, 1200));
    setSending(false);
    setSubmitted(true);
  };

  const field = `
    w-full px-4 py-3 rounded-lg text-sm text-gray-800 outline-none transition-all
    border border-gray-200 bg-white focus:border-[#1A3556] focus:ring-2 focus:ring-[rgba(26,53,86,0.08)]
    placeholder:text-gray-400
  `;

  return (
    <div>
      <PageBanner
        title="Contact Us"
        subtitle="Reach out to discuss your healthcare technology needs. Our team responds within one business day."
        image={`${UNS}-1551836022-4196926e2a7a?auto=format&fit=crop&w=1600&q=80`}
        breadcrumb="Get In Touch"
      />

      <section className="py-24 lg:py-32" style={{ background: '#F8F9FB' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-14">
            {/* Left info column */}
            <div className="space-y-10">
              <div>
                <p className="section-label mb-4">Reach Us</p>
                <div className="divider mb-6" />
                <h2 className="text-2xl font-extrabold mb-4" style={{ color: '#0E2139' }}>
                  Start a Conversation
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Whether you're exploring a potential engagement or ready to get started, we welcome
                  the conversation. Provide as much or as little detail as you'd like — we'll take it from there.
                </p>
              </div>

              <div className="space-y-5">
                {[
                  { icon: MapPin, label: 'Headquarters', value: 'Queens, New York, USA' },
                  { icon: Mail, label: 'General Inquiries', value: 'info@queenstechnologies.com' },
                  { icon: Mail, label: 'Business Development', value: 'partnerships@queenstechnologies.com' },
                  { icon: Clock, label: 'Response Time', value: 'Within 1 business day' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: '#E8F0F8', border: '1px solid #C8D8EA' }}
                    >
                      <Icon size={16} style={{ color: '#1A3556' }} />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: '#9AA3B0' }}>{label}</div>
                      <div className="text-sm text-gray-700 font-medium">{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Office image */}
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={`${UNS}-1497366216548-37526070297c?auto=format&fit=crop&w=700&q=80`}
                  alt="Queens Technologies office"
                  className="w-full h-48 object-cover"
                />
              </div>

              {/* Confidentiality note */}
              <div className="rounded-xl p-5" style={{ background: '#EEF4FB', border: '1px solid #C8D8EA' }}>
                <div className="flex items-start gap-3">
                  <CheckCircle size={16} className="mt-0.5 shrink-0" style={{ color: '#1A3556' }} />
                  <p className="text-xs text-gray-600 leading-relaxed">
                    All inquiries are handled with strict confidentiality. Queens Technologies
                    maintains information security practices aligned with healthcare industry standards.
                  </p>
                </div>
              </div>
            </div>

            {/* Form column */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-md p-8 lg:p-10" style={{ border: '1px solid #E2E6EC' }}>
                {submitted ? (
                  <div className="flex flex-col items-center justify-center text-center py-16">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
                      style={{ background: '#E8F0F8', border: '1px solid #C8D8EA' }}
                    >
                      <CheckCircle size={28} style={{ color: '#1A3556' }} />
                    </div>
                    <h3 className="text-2xl font-extrabold mb-3" style={{ color: '#0E2139' }}>Thank You</h3>
                    <p className="text-gray-600 text-sm leading-relaxed max-w-sm mb-8">
                      Your inquiry has been received. A member of the Queens Technologies team will review
                      your message and respond within one business day.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: '', email: '', org: '', role: '', inquiry: '', message: '' }); }}
                      className="btn-outline-navy px-7 py-3 rounded-lg text-sm"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="text-xl font-extrabold mb-1" style={{ color: '#0E2139' }}>Inquiry Form</h3>
                    <p className="text-sm text-gray-500 mb-8">All fields marked with * are required.</p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Full Name *</label>
                          <input required name="name" value={form.name} onChange={handleChange} placeholder="Dr. Jane Smith" className={field} />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Email Address *</label>
                          <input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="jane@organization.com" className={field} />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Organization</label>
                          <input name="org" value={form.org} onChange={handleChange} placeholder="Hospital / Pharma / Institute" className={field} />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Your Role</label>
                          <input name="role" value={form.role} onChange={handleChange} placeholder="CTO, CMO, Director..." className={field} />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Area of Inquiry *</label>
                        <select
                          required
                          name="inquiry"
                          value={form.inquiry}
                          onChange={handleChange}
                          className={field}
                          style={{ color: form.inquiry ? '#1F2937' : '#9CA3AF' }}
                        >
                          <option value="" disabled>Select a service area…</option>
                          {inquiryTypes.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Message *</label>
                        <textarea
                          required
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          rows={6}
                          placeholder="Describe your project, challenge, or question. The more context you provide, the better we can prepare for our initial conversation."
                          className={field}
                          style={{ resize: 'vertical' }}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={sending}
                        className="btn-navy w-full py-3.5 rounded-lg text-sm flex items-center justify-center gap-2.5 disabled:opacity-60"
                      >
                        {sending ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending…
                          </>
                        ) : (
                          <>
                            <Send size={15} />
                            Submit Inquiry
                          </>
                        )}
                      </button>
                      <p className="text-center text-xs text-gray-400">
                        By submitting, you agree to our privacy policy. All information is handled with strict confidentiality.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
