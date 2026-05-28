import React, { useState } from 'react';
import { Check, ArrowRight, ArrowLeft, ShieldCheck } from 'lucide-react';

type Step = 1 | 2 | 3;

const services = [
  { id: 'corporate-setup',    label: 'Corporate Setup & Formation' },
  { id: 'property-mgmt',     label: 'Property & Real Estate Administration' },
  { id: 'business-proposals',label: 'Business Proposals & Investment Dossiers' },
  { id: 'tax-advisory',      label: 'Tax Structuring & Compliance Advisory' },
  { id: 'immigration',       label: 'Immigration, Work Permits & Mobility' },
  { id: 'legal-compliance',  label: 'Regulatory Compliance & Legal Admin' },
];

export const BookingPage: React.FC = () => {
  const [step, setStep] = useState<Step>(1);
  const [selectedService, setSelectedService] = useState('');
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', timeline: 'within-month', details: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim())  errs.name  = 'Full name is required.';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'A valid email address is required.';
    if (!form.phone.trim()) errs.phone = 'Contact number is required.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && !selectedService) return;
    if (step === 2 && !validateStep2()) return;
    setStep(prev => (prev + 1) as Step);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => setStep(prev => (prev - 1) as Step);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 1800));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const selectedLabel = services.find(s => s.id === selectedService)?.label ?? '';

  return (
    <main className="bk-page">
      <div className="glow-sculpture glow-sculpture-1" />

      {!isSuccess ? (
        <div className="bk-wrapper container">

          {/* Left — context panel */}
          <aside className="bk-context-panel">
            <span className="section-tagline">Private Onboarding</span>
            <h1 className="bk-context-title">Request a Strategic Consultation</h1>
            <p className="bk-context-desc font-subheading">
              Share your requirements below. Our advisors will review your dossier and contact you within 24 hours to arrange a private briefing.
            </p>

            {/* Step indicator vertical */}
            <div className="bk-step-track">
              {([1,2,3] as Step[]).map((s) => (
                <div key={s} className={`bk-step-item ${step === s ? 'active' : ''} ${step > s ? 'done' : ''}`}>
                  <div className="bk-step-circle">
                    {step > s ? <Check size={12} /> : s}
                  </div>
                  <div className="bk-step-label-wrap">
                    <span className="bk-step-label">
                      {s === 1 ? 'Select Discipline' : s === 2 ? 'Contact Details' : 'Confirm & Submit'}
                    </span>
                  </div>
                  {s < 3 && <div className="bk-step-connector" />}
                </div>
              ))}
            </div>

            {/* NDA badge */}
            <div className="bk-nda-badge">
              <ShieldCheck size={16} className="text-gold" />
              <span>All submissions are protected under strict NDA protocols.</span>
            </div>
          </aside>

          {/* Right — form panel */}
          <div className="bk-form-panel glass-container">

            {/* Step 1 — Select discipline */}
            {step === 1 && (
              <div className="bk-step-content" key="s1">
                <h2 className="bk-form-title">Which discipline do you require?</h2>
                <p className="bk-form-hint">Select the primary area of advisory you need our support with.</p>
                <div className="bk-service-grid">
                  {services.map(svc => (
                    <button
                      key={svc.id}
                      className={`bk-service-card ${selectedService === svc.id ? 'selected' : ''}`}
                      onClick={() => setSelectedService(svc.id)}
                    >
                      <span className="bk-service-radio" />
                      <span className="bk-service-label">{svc.label}</span>
                      {selectedService === svc.id && <Check size={14} className="bk-service-check" />}
                    </button>
                  ))}
                </div>
                <div className="bk-form-nav">
                  <span />
                  <button
                    className="bk-btn-next"
                    onClick={handleNext}
                    disabled={!selectedService}
                  >
                    Proceed to Details <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2 — Contact details */}
            {step === 2 && (
              <div className="bk-step-content" key="s2">
                <h2 className="bk-form-title">Your Contact Dossier</h2>
                <p className="bk-form-hint">All information is kept strictly confidential.</p>

                <div className="bk-form-grid">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input
                      className={`form-input ${errors.name ? 'input-error' : ''}`}
                      name="name" type="text" placeholder="Your full legal name"
                      value={form.name} onChange={handleChange}
                    />
                    {errors.name && <span className="field-error">{errors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Company / Entity</label>
                    <input
                      className="form-input"
                      name="company" type="text" placeholder="Your company or entity name"
                      value={form.company} onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input
                      className={`form-input ${errors.email ? 'input-error' : ''}`}
                      name="email" type="email" placeholder="your@corporate.com"
                      value={form.email} onChange={handleChange}
                    />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Contact Number *</label>
                    <input
                      className={`form-input ${errors.phone ? 'input-error' : ''}`}
                      name="phone" type="tel" placeholder="+1 (000) 000-0000"
                      value={form.phone} onChange={handleChange}
                    />
                    {errors.phone && <span className="field-error">{errors.phone}</span>}
                  </div>
                  <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                    <label className="form-label">Engagement Timeline</label>
                    <select className="form-input" name="timeline" value={form.timeline} onChange={handleChange}>
                      <option value="immediate">Immediate — Within this week</option>
                      <option value="within-month">Within the month</option>
                      <option value="quarter">Within this quarter</option>
                      <option value="planning">Planning ahead — 6+ months</option>
                    </select>
                  </div>
                  <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                    <label className="form-label">Additional Context</label>
                    <textarea
                      className="form-textarea"
                      name="details"
                      placeholder="Briefly describe your situation, goals, or any specific requirements..."
                      value={form.details} onChange={handleChange}
                      style={{ minHeight: '110px' }}
                    />
                  </div>
                </div>

                <div className="bk-form-nav">
                  <button className="bk-btn-back" onClick={handleBack}>
                    <ArrowLeft size={14} /> Back
                  </button>
                  <button className="bk-btn-next" onClick={handleNext}>
                    Review Submission <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3 — Confirm */}
            {step === 3 && (
              <div className="bk-step-content" key="s3">
                <h2 className="bk-form-title">Review Your Dossier</h2>
                <p className="bk-form-hint">Please confirm the details below before submitting.</p>

                <div className="bk-summary-card">
                  <div className="summary-row">
                    <span className="summary-key">Discipline</span>
                    <span className="summary-val">{selectedLabel}</span>
                  </div>
                  <div className="summary-row">
                    <span className="summary-key">Full Name</span>
                    <span className="summary-val">{form.name}</span>
                  </div>
                  {form.company && (
                    <div className="summary-row">
                      <span className="summary-key">Company</span>
                      <span className="summary-val">{form.company}</span>
                    </div>
                  )}
                  <div className="summary-row">
                    <span className="summary-key">Email</span>
                    <span className="summary-val">{form.email}</span>
                  </div>
                  <div className="summary-row">
                    <span className="summary-key">Phone</span>
                    <span className="summary-val">{form.phone}</span>
                  </div>
                  <div className="summary-row">
                    <span className="summary-key">Timeline</span>
                    <span className="summary-val">{form.timeline}</span>
                  </div>
                  {form.details && (
                    <div className="summary-row summary-row-block">
                      <span className="summary-key">Notes</span>
                      <span className="summary-val summary-notes">{form.details}</span>
                    </div>
                  )}
                </div>

                <div className="bk-form-nav">
                  <button className="bk-btn-back" onClick={handleBack}>
                    <ArrowLeft size={14} /> Edit
                  </button>
                  <button
                    className="bk-btn-submit"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <><span className="spinner" /> Processing…</>
                    ) : (
                      <><ShieldCheck size={14} /> Submit Consultation Request</>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Success state */
        <div className="bk-success container">
          <div className="bk-success-inner glass-container">
            <div className="success-icon-wrap">
              <Check size={32} className="text-gold" />
            </div>
            <h2 className="bk-success-title">Dossier Received</h2>
            <p className="bk-success-msg font-subheading">
              Thank you, {form.name}. Your consultation request has been securely logged.<br />
              An advisor will contact you at <strong>{form.email}</strong> within 24 hours to arrange your private briefing.
            </p>
            <div className="bk-success-ref">
              REF — RE-{Date.now().toString(36).toUpperCase()}
            </div>
          </div>
        </div>
      )}

      <style>{`
        .bk-page {
          min-height: 100vh;
          padding: 9rem 0 7rem;
          position: relative;
          overflow: hidden;
          z-index: 1;
        }

        .bk-wrapper {
          display: grid;
          grid-template-columns: 340px 1fr;
          gap: 4rem;
          align-items: start;
        }

        @media (max-width: 991px) {
          .bk-wrapper { grid-template-columns: 1fr; gap: 3rem; }
        }

        /* ── Context Panel ── */
        .bk-context-panel {
          position: sticky;
          top: 100px;
        }

        @media (max-width: 991px) {
          .bk-context-panel { position: static; }
        }

        .bk-context-title {
          font-size: 2.1rem;
          margin: 0.75rem 0 1.25rem;
          line-height: 1.3;
          font-weight: 300;
        }

        .bk-context-desc {
          font-size: 1.05rem;
          color: var(--color-gray-muted);
          line-height: 1.65;
          margin-bottom: 2.5rem;
          font-weight: 300;
        }

        /* Step track */
        .bk-step-track {
          display: flex;
          flex-direction: column;
          margin-bottom: 2.5rem;
        }

        .bk-step-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          position: relative;
        }

        .bk-step-circle {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: 1px solid rgba(169,130,68,0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-serif-heading);
          font-size: 0.75rem;
          color: var(--color-gray-muted);
          background: var(--color-navy-dark);
          flex-shrink: 0;
          transition: all var(--transition-medium);
          z-index: 1;
        }

        .bk-step-item.active .bk-step-circle {
          border-color: var(--color-gold);
          color: var(--color-gold);
          box-shadow: 0 0 12px rgba(169,130,68,0.2);
        }

        .bk-step-item.done .bk-step-circle {
          background: var(--color-gold);
          border-color: var(--color-gold);
          color: var(--color-charcoal);
        }

        .bk-step-label-wrap {
          padding-top: 0.3rem;
          padding-bottom: 1.5rem;
        }

        .bk-step-label {
          font-size: 0.8rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--color-gray-muted);
          transition: color var(--transition-fast);
        }

        .bk-step-item.active .bk-step-label { color: var(--color-gold-light); }
        .bk-step-item.done  .bk-step-label { color: var(--color-silver); }

        .bk-step-connector {
          position: absolute;
          left: 13px;
          top: 28px;
          width: 1px;
          height: calc(100% - 28px);
          background: linear-gradient(to bottom, rgba(169,130,68,0.2), transparent);
        }

        /* NDA badge */
        .bk-nda-badge {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.75rem;
          color: var(--color-gray-muted);
          letter-spacing: 0.04em;
          border-top: 1px solid var(--glass-border);
          padding-top: 1.5rem;
          line-height: 1.5;
        }

        /* ── Form Panel ── */
        .bk-form-panel {
          border-radius: var(--border-radius-md);
          padding: 3.5rem;
        }

        @media (max-width: 768px) {
          .bk-form-panel { padding: 2rem 1.5rem; }
        }

        .bk-step-content {
          animation: step-enter 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        @keyframes step-enter {
          from { opacity: 0; transform: translateX(16px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        .bk-form-title {
          font-size: 1.6rem;
          font-weight: 300;
          letter-spacing: 0.12em;
          margin-bottom: 0.5rem;
          color: var(--color-white);
        }

        .bk-form-hint {
          font-size: 0.875rem;
          color: var(--color-gray-muted);
          margin-bottom: 2rem;
          font-weight: 300;
          font-style: italic;
        }

        /* Service grid */
        .bk-service-grid {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          margin-bottom: 2.5rem;
        }

        .bk-service-card {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.25rem;
          background: rgba(11, 19, 34, 0.4);
          border: 1px solid rgba(169, 130, 68, 0.1);
          border-radius: 3px;
          cursor: pointer;
          text-align: left;
          font-family: var(--font-sans);
          color: inherit;
          transition: all var(--transition-medium);
        }

        .bk-service-card:hover {
          border-color: rgba(169, 130, 68, 0.3);
          background: rgba(169, 130, 68, 0.04);
        }

        .bk-service-card.selected {
          border-color: var(--color-gold);
          background: rgba(169, 130, 68, 0.07);
        }

        .bk-service-radio {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 1px solid rgba(169,130,68,0.35);
          flex-shrink: 0;
          transition: all var(--transition-fast);
        }

        .bk-service-card.selected .bk-service-radio {
          background: var(--color-gold);
          border-color: var(--color-gold);
          box-shadow: 0 0 8px rgba(169,130,68,0.3);
        }

        .bk-service-label {
          flex: 1;
          font-size: 0.875rem;
          color: var(--color-silver);
          font-weight: 300;
          letter-spacing: 0.02em;
        }

        .bk-service-card.selected .bk-service-label { color: var(--color-gold-light); }
        .bk-service-check { color: var(--color-gold); flex-shrink: 0; }

        /* Form grid */
        .bk-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
          margin-bottom: 2rem;
        }

        @media (max-width: 600px) {
          .bk-form-grid { grid-template-columns: 1fr; }
        }

        .input-error { border-color: rgba(220, 80, 80, 0.5) !important; }
        .field-error { display: block; font-size: 0.72rem; color: #e05c5c; margin-top: 0.35rem; letter-spacing: 0.04em; }

        /* Summary */
        .bk-summary-card {
          border: 1px solid var(--glass-border);
          border-radius: var(--border-radius-sm);
          overflow: hidden;
          margin-bottom: 2.5rem;
        }

        .summary-row {
          display: flex;
          align-items: center;
          padding: 0.9rem 1.5rem;
          border-bottom: 1px solid rgba(169,130,68,0.05);
          gap: 1.5rem;
        }

        .summary-row:last-child { border-bottom: none; }

        .summary-row-block { align-items: flex-start; }

        .summary-key {
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--color-gold);
          min-width: 110px;
          flex-shrink: 0;
          font-weight: 500;
        }

        .summary-val {
          font-size: 0.875rem;
          color: var(--color-silver);
          font-weight: 300;
        }

        .summary-notes {
          font-style: italic;
          line-height: 1.6;
        }

        /* Navigation buttons */
        .bk-form-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          border-top: 1px solid var(--glass-border);
          padding-top: 1.75rem;
        }

        .bk-btn-next, .bk-btn-submit {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.85rem 2rem;
          background: linear-gradient(135deg, var(--color-gold-dark), var(--color-gold));
          color: var(--color-charcoal);
          font-family: var(--font-sans);
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border: none;
          border-radius: 2px;
          cursor: pointer;
          transition: all var(--transition-medium);
        }

        .bk-btn-next:disabled, .bk-btn-submit:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .bk-btn-next:not(:disabled):hover,
        .bk-btn-submit:not(:disabled):hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(169,130,68,0.35);
        }

        .bk-btn-back {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.85rem 1.5rem;
          background: transparent;
          color: var(--color-gray-muted);
          font-family: var(--font-sans);
          font-size: 0.78rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border: 1px solid rgba(169,130,68,0.15);
          border-radius: 2px;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .bk-btn-back:hover {
          color: var(--color-gold-light);
          border-color: rgba(169,130,68,0.4);
        }

        /* Spinner */
        .spinner {
          width: 14px;
          height: 14px;
          border: 2px solid rgba(2,6,12,0.25);
          border-top-color: var(--color-charcoal);
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* ── Success ── */
        .bk-success {
          min-height: 60vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .bk-success-inner {
          max-width: 560px;
          width: 100%;
          padding: 4rem 3rem;
          border-radius: var(--border-radius-md);
          text-align: center;
          animation: step-enter 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .success-icon-wrap {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: rgba(169,130,68,0.08);
          border: 1px solid rgba(169,130,68,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.75rem;
        }

        .bk-success-title {
          font-size: 1.75rem;
          font-weight: 300;
          letter-spacing: 0.18em;
          margin-bottom: 1.25rem;
        }

        .bk-success-msg {
          font-size: 1.05rem;
          color: var(--color-gray-muted);
          line-height: 1.7;
          margin-bottom: 2rem;
          font-weight: 300;
        }

        .bk-success-msg strong { color: var(--color-gold-light); font-weight: 400; }

        .bk-success-ref {
          font-family: var(--font-serif-heading);
          font-size: 0.7rem;
          letter-spacing: 0.2em;
          color: rgba(169,130,68,0.4);
          border: 1px solid rgba(169,130,68,0.12);
          padding: 0.4rem 1rem;
          display: inline-block;
          border-radius: 2px;
        }
      `}</style>
    </main>
  );
};
