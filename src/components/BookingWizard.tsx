import React, { useState, useEffect } from 'react';
import { X, Check, ArrowRight, ArrowLeft, ShieldCheck } from 'lucide-react';

interface BookingWizardProps {
  isOpen: boolean;
  onClose: () => void;
  selectedServiceId: string;
}

export const BookingWizard: React.FC<BookingWizardProps> = ({ isOpen, onClose, selectedServiceId }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [serviceId, setServiceId] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    details: '',
    companySize: 'startup',
    timeline: 'immediate'
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      if (selectedServiceId) {
        setServiceId(selectedServiceId);
        setStep(2); // directly skip to form details
      } else {
        setStep(1);
        setServiceId('');
      }
      setIsSuccess(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        details: '',
        companySize: 'startup',
        timeline: 'immediate'
      });
      setErrors({});
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen, selectedServiceId]);

  if (!isOpen) return null;

  const services = [
    { id: 'compliance', name: 'Business Registration' },
    { id: 'property', name: 'Property Management' },
    { id: 'writeups', name: 'Project & Business Writeups' },
    { id: 'finance', name: 'Financial & Tax Consultancy' },
    { id: 'investment', name: 'Investment Advisory' },
    { id: 'immigration', name: 'Immigration & Labour' }
  ];

  const handleServiceSelect = (id: string) => {
    setServiceId(id);
    setStep(2);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Corporate Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please provide a valid corporate email';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Contact number is required';
    if (!formData.details.trim()) newErrors.details = 'Strategic context is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateForm()) {
      setStep(3);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step !== 3) return;

    setIsSubmitting(true);
    // Simulate luxury API call with artificial delay for eminence loading
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2200);
  };

  const activeService = services.find(s => s.id === serviceId);

  return (
    <div className="wizard-portal">
      {/* Blurred Backdrop */}
      <div className="wizard-backdrop" onClick={onClose} />

      {/* Modal Box */}
      <div className="wizard-modal glass-container">
        
        {/* Header */}
        <div className="wizard-header">
          <div className="wizard-title-box">
            <span className="wizard-tagline font-subheading">Digital Client Onboarding</span>
            <h3 className="wizard-title">Private Consultation Scheduling</h3>
          </div>
          <button onClick={onClose} className="wizard-close-btn" aria-label="Close modal">
            <X size={22} />
          </button>
        </div>

        {/* Progress Timeline Header */}
        {!isSuccess && (
          <div className="wizard-progress-bar">
            <div className={`progress-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
              <span className="step-num">{step > 1 ? <Check size={12} /> : '1'}</span>
              <span className="step-label">Select Discipline</span>
            </div>
            <div className="progress-connector" />
            <div className={`progress-step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
              <span className="step-num">{step > 2 ? <Check size={12} /> : '2'}</span>
              <span className="step-label">Strategic Context</span>
            </div>
            <div className="progress-connector" />
            <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
              <span className="step-num">3</span>
              <span className="step-label">Confirm Dispatch</span>
            </div>
          </div>
        )}

        {/* Wizard Forms */}
        <div className="wizard-body">
          {isSuccess ? (
            /* SUCCESS PANEL */
            <div className="wizard-success-panel">
              <div className="success-icon-wrapper floating-element">
                <ShieldCheck size={56} className="text-gold" />
              </div>
              <h4 className="success-heading">Strategic Inquiry Registered</h4>
              <p className="success-subheading font-subheading">“We Manage. You Focus.”</p>
              
              <div className="success-receipt-card luxury-card">
                <p className="receipt-text">Thank you, <strong>{formData.name}</strong>. A Royal Eminent principal partner has been assigned to review your corporate dossier regarding <strong>{activeService?.name}</strong>.</p>
                <div className="receipt-meta">
                  <span className="receipt-tag">Estimated Review Turnaround:</span>
                  <span className="receipt-val font-subheading">Within 4 Business Hours</span>
                </div>
              </div>

              <p className="success-footer-text">A secure briefing link and introductory corporate brochure have been dispatched to <strong>{formData.email}</strong>.</p>
              
              <button onClick={onClose} className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
                Return to Website
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              
              {/* STEP 1: SELECT DISCIPLINE */}
              {step === 1 && (
                <div className="wizard-step-panel step-1-grid">
                  <p className="step-intro-text">Please select the consulting discipline corresponding to your current operational or investment focus:</p>
                  <div className="service-selection-grid">
                    {services.map((s) => (
                      <button
                        type="button"
                        key={s.id}
                        onClick={() => handleServiceSelect(s.id)}
                        className={`service-select-card ${serviceId === s.id ? 'active' : ''}`}
                      >
                        <span className="select-dot" />
                        <span className="select-name">{s.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2: STRATEGIC CONTEXT FORM */}
              {step === 2 && (
                <div className="wizard-step-panel">
                  <div className="form-two-column">
                    <div className="form-group">
                      <label className="form-label">Full Name</label>
                      <input
                        type="text"
                        className={`form-input ${errors.name ? 'error' : ''}`}
                        placeholder="Johnathan Davis"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                      {errors.name && <span className="error-text">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Corporate Email</label>
                      <input
                        type="email"
                        className={`form-input ${errors.email ? 'error' : ''}`}
                        placeholder="jdavis@eminentfirm.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                      {errors.email && <span className="error-text">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="form-two-column">
                    <div className="form-group">
                      <label className="form-label">Contact Number</label>
                      <input
                        type="text"
                        className={`form-input ${errors.phone ? 'error' : ''}`}
                        placeholder="+1 (555) 019-2834"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                      {errors.phone && <span className="error-text">{errors.phone}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Company Size / Profile</label>
                      <select
                        className="form-input"
                        value={formData.companySize}
                        onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                        style={{ colorScheme: 'dark' }}
                      >
                        <option value="individual">Individual Investor / Property Owner</option>
                        <option value="startup">SME / Startup (1-15 personnel)</option>
                        <option value="corporate">Growing Corporation (15-100 personnel)</option>
                        <option value="enterprise">Large Scale Enterprise (100+ personnel)</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Brief Strategic Context / Operational Goals</label>
                    <textarea
                      className={`form-textarea ${errors.details ? 'error' : ''}`}
                      placeholder="Please elaborate on your current legal, tax, or administrative requirements..."
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    />
                    {errors.details && <span className="error-text">{errors.details}</span>}
                  </div>

                  <div className="wizard-actions">
                    <button 
                      type="button" 
                      onClick={() => setStep(1)} 
                      className="btn btn-secondary btn-nav-step"
                      disabled={selectedServiceId !== ''}
                    >
                      <ArrowLeft size={16} style={{ marginRight: '6px' }} /> Back
                    </button>
                    <button 
                      type="button" 
                      onClick={handleNextStep} 
                      className="btn btn-primary btn-nav-step"
                    >
                      Review Summary <ArrowRight size={16} style={{ marginLeft: '6px' }} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: CONFIRM DISPATCH */}
              {step === 3 && (
                <div className="wizard-step-panel">
                  <p className="step-intro-text">Please review your briefing application details before submitting. All communications are protected under strict firm-level non-disclosure agreements:</p>
                  
                  <div className="wizard-review-card glass-container">
                    <div className="review-row">
                      <span className="review-label">Selected Discipline:</span>
                      <span className="review-val text-gold">{activeService?.name}</span>
                    </div>
                    <div className="review-divider" />
                    <div className="review-row">
                      <span className="review-label">Representative Name:</span>
                      <span className="review-val">{formData.name}</span>
                    </div>
                    <div className="review-row">
                      <span className="review-label">Corporate Contact:</span>
                      <span className="review-val">{formData.email} | {formData.phone}</span>
                    </div>
                    <div className="review-row">
                      <span className="review-label">Profile Segment:</span>
                      <span className="review-val" style={{ textTransform: 'capitalize' }}>{formData.companySize}</span>
                    </div>
                    <div className="review-divider" />
                    <div className="review-row-block">
                      <span className="review-label">Briefing Context Summary:</span>
                      <p className="review-val-text font-subheading">“{formData.details}”</p>
                    </div>
                  </div>

                  <div className="wizard-actions">
                    <button 
                      type="button" 
                      onClick={() => setStep(2)} 
                      className="btn btn-secondary btn-nav-step"
                      disabled={isSubmitting}
                    >
                      <ArrowLeft size={16} style={{ marginRight: '6px' }} /> Edit
                    </button>
                    <button 
                      type="submit" 
                      className="btn btn-primary btn-nav-step"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Registering Briefing...' : 'Register Secure Request'}
                      {!isSubmitting && <ArrowRight size={16} style={{ marginLeft: '6px' }} />}
                    </button>
                  </div>
                </div>
              )}

            </form>
          )}
        </div>

      </div>

      <style>{`
        .wizard-portal {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          z-index: 1200;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }

        .wizard-backdrop {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(2, 6, 12, 0.75);
          backdrop-filter: blur(12px);
          animation: fade-in-backdrop 0.4s ease forwards;
        }

        .wizard-modal {
          position: relative;
          width: 100%;
          max-width: 680px;
          max-height: 90vh;
          z-index: 10;
          border-radius: var(--border-radius-lg);
          border: 1px solid var(--glass-border);
          box-shadow: 0 15px 45px rgba(0, 0, 0, 0.5);
          animation: scale-up-modal 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          padding: 2.25rem 2.5rem;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
        }

        @keyframes scale-up-modal {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }

        .wizard-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 2rem;
          border-bottom: 1px solid rgba(169, 130, 68, 0.1);
          padding-bottom: 1rem;
        }

        .wizard-tagline {
          font-size: 0.85rem;
          color: var(--color-gold);
          text-transform: uppercase;
          letter-spacing: 0.15em;
          display: block;
          margin-bottom: 0.25rem;
        }

        .wizard-title {
          font-size: 1.5rem;
          color: var(--color-white);
        }

        .wizard-close-btn {
          color: var(--color-gray-muted);
          transition: color var(--transition-fast);
        }

        .wizard-close-btn:hover {
          color: var(--color-gold-light);
        }

        /* Progress Steps */
        .wizard-progress-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 2.5rem;
          position: relative;
        }

        .progress-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          z-index: 2;
          width: 90px;
        }

        .step-num {
          width: 28px;
          height: 28px;
          border-radius: var(--border-radius-full);
          background: rgba(18, 30, 51, 0.6);
          border: 1px solid rgba(169, 130, 68, 0.15);
          color: var(--color-gray-muted);
          font-size: 0.75rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-medium);
        }

        .step-label {
          font-size: 0.65rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--color-gray-muted);
          text-align: center;
        }

        .progress-connector {
          flex: 1;
          height: 1px;
          background-color: rgba(169, 130, 68, 0.15);
          margin-bottom: 1.25rem;
        }

        .progress-step.active .step-num {
          border-color: var(--color-gold);
          background: rgba(169, 130, 68, 0.05);
          color: var(--color-gold-light);
          box-shadow: 0 0 8px rgba(169, 130, 68, 0.15);
        }

        .progress-step.active .step-label {
          color: var(--color-gold-light);
          font-weight: 600;
        }

        .progress-step.completed .step-num {
          background-color: var(--color-gold);
          border-color: var(--color-gold);
          color: var(--color-white);
        }

        /* Step Panels */
        .wizard-body {
          flex: 1;
        }

        .step-intro-text {
          font-size: 0.9rem;
          color: var(--color-gray-muted);
          margin-bottom: 1.5rem;
        }

        /* Grid choices for step 1 */
        .service-selection-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        @media (max-width: 575px) {
          .service-selection-grid {
            grid-template-columns: 1fr;
          }
        }

        .service-select-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.15rem 1.25rem;
          background: rgba(18, 30, 51, 0.4);
          border: 1px solid rgba(169, 130, 68, 0.08);
          border-radius: var(--border-radius-sm);
          transition: all var(--transition-medium);
          text-align: left;
          width: 100%;
        }

        .select-dot {
          width: 10px;
          height: 10px;
          border-radius: var(--border-radius-full);
          border: 1px solid rgba(169, 130, 68, 0.3);
          transition: all var(--transition-medium);
          flex-shrink: 0;
        }

        .select-name {
          font-family: var(--font-serif-heading);
          font-size: 0.85rem;
          letter-spacing: 0.03em;
          color: var(--color-gray-muted);
          transition: all var(--transition-medium);
        }

        .service-select-card:hover {
          background: rgba(18, 30, 51, 0.8);
          border-color: rgba(169, 130, 68, 0.2);
        }

        .service-select-card.active {
          background: rgba(169, 130, 68, 0.06);
          border-color: var(--color-gold);
          box-shadow: 0 0 10px rgba(169, 130, 68, 0.1);
        }

        .service-select-card.active .select-dot {
          background-color: var(--color-gold);
          border-color: var(--color-gold-light);
          box-shadow: 0 0 8px var(--color-gold-glow);
        }

        .service-select-card.active .select-name {
          color: var(--color-gold-light);
          font-weight: 700;
        }

        /* Form setups */
        .form-two-column {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        @media (max-width: 575px) {
          .form-two-column {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }

        .error-text {
          font-size: 0.7rem;
          color: #ef4444;
          margin-top: 0.25rem;
          display: block;
        }

        .form-input.error, .form-textarea.error {
          border-color: #ef4444;
        }

        .wizard-actions {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 2.25rem;
          border-top: 1px solid rgba(169, 130, 68, 0.08);
          padding-top: 1.5rem;
        }

        .btn-nav-step {
          padding: 0.75rem 1.75rem;
          font-size: 0.8rem;
        }

        /* Step 3: Review styles */
        .wizard-review-card {
          padding: 1.75rem 2rem;
          border-radius: var(--border-radius-md);
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .review-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
        }

        .review-label {
          color: var(--color-gray-muted);
        }

        .review-val {
          font-weight: 600;
          color: var(--color-silver);
        }

        .review-divider {
          height: 1px;
          background-color: rgba(169, 130, 68, 0.08);
          margin: 0.25rem 0;
        }

        .review-row-block {
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .review-val-text {
          font-size: 1rem;
          color: var(--color-gold-light);
          line-height: 1.5;
        }

        /* Success screen styles */
        .wizard-success-panel {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 1.5rem 0;
        }

        .success-icon-wrapper {
          width: 90px;
          height: 90px;
          border-radius: var(--border-radius-full);
          background: rgba(169, 130, 68, 0.06);
          border: 1px solid var(--color-gold);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          box-shadow: 0 0 20px var(--color-gold-glow);
        }

        .success-heading {
          font-size: 1.75rem;
          color: var(--color-white);
          margin-bottom: 0.25rem;
        }

        .success-subheading {
          font-size: 1.15rem;
          color: var(--color-gold);
          margin-bottom: 1.75rem;
        }

        .success-receipt-card {
          max-width: 500px;
          padding: 1.5rem;
          border-radius: var(--border-radius-md);
          margin-bottom: 1.5rem;
        }

        .receipt-text {
          font-size: 0.9rem;
          color: var(--color-gray-muted);
          line-height: 1.6;
          margin-bottom: 1rem;
        }

        .receipt-text strong {
          color: var(--color-silver);
        }

        .receipt-meta {
          border-top: 1px solid rgba(169, 130, 68, 0.08);
          padding-top: 0.75rem;
          display: flex;
          flex-direction: column;
        }

        .receipt-tag {
          font-size: 0.65rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--color-gold);
          margin-bottom: 0.15rem;
        }

        .receipt-val {
          font-size: 1rem;
          color: var(--color-white);
        }

        .success-footer-text {
          font-size: 0.8rem;
          color: var(--color-gray-muted);
          max-width: 480px;
          line-height: 1.5;
        }

        @media (max-width: 575px) {
          .wizard-modal {
            padding: 1.5rem;
          }
          .wizard-title {
            font-size: 1.25rem;
          }
        }
      `}</style>
    </div>
  );
};
