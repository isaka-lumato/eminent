import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquareCode, Clock } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'general',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Please provide your name';
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email';
    }
    if (!formData.message.trim()) newErrors.message = 'Please input your message inquiry';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: 'general', message: '' });
    }, 1800);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        
        {/* Header */}
        <div className="contact-header text-center reveal active">
          <span className="section-tagline">Secure Channel</span>
          <h2 className="section-title">Let’s Achieve Greatness Together</h2>
          <p className="section-desc">
            Initiate a secure briefing. Reach out via our direct communication lines or fill out the formal inquiry form below. Discretion guaranteed.
          </p>
        </div>

        <div className="contact-grid">
          
          {/* Left Column: Direct Info & Map Graphic */}
          <div className="contact-left reveal active">
            
            <div className="contact-info-panel glass-container">
              <h3 className="panel-title">Direct Liaison</h3>
              
              <div className="info-items-list">
                <div className="info-item-block">
                  <div className="info-icon"><Phone size={18} /></div>
                  <div className="info-detail">
                    <span className="info-label">Direct Voice</span>
                    <a href="tel:+18005553646" className="info-value">+1 (800) 555-EMINENT</a>
                  </div>
                </div>

                <div className="info-item-block">
                  <div className="info-icon"><Mail size={18} /></div>
                  <div className="info-detail">
                    <span className="info-label">Secure Correspondence</span>
                    <a href="mailto:advisory@royaleminent.com" className="info-value">advisory@royaleminent.com</a>
                  </div>
                </div>

                <div className="info-item-block">
                  <div className="info-icon"><MapPin size={18} /></div>
                  <div className="info-detail">
                    <span className="info-label">Firm Headquarters</span>
                    <span className="info-value">Royal Eminent Tower, Suite 900, Financial District</span>
                  </div>
                </div>

                <div className="info-item-block">
                  <div className="info-icon"><Clock size={18} /></div>
                  <div className="info-detail">
                    <span className="info-label">Availability</span>
                    <span className="info-value">Monday – Friday, 08:00 – 18:00 EST</span>
                  </div>
                </div>
              </div>

              {/* Minimalist Tech Vector Map Graphic */}
              <div className="luxury-map-wrapper">
                <div className="map-graphic">
                  {/* Grid Lines */}
                  <div className="map-grid-y" />
                  <div className="map-grid-x" />
                  
                  {/* Glowing Location Node */}
                  <div className="map-marker-glow" />
                  <div className="map-marker-pulse" />
                  <div className="map-marker-point" />
                  
                  {/* Abstract Land outline SVGs */}
                  <svg viewBox="0 0 300 150" className="map-vector-svg">
                    <path 
                      d="M20,60 Q50,40 80,70 T140,50 T200,80 T260,40" 
                      fill="none" 
                      stroke="rgba(169, 130, 68, 0.12)" 
                      strokeWidth="1.5" 
                      strokeDasharray="4 4"
                    />
                    <path 
                      d="M40,100 Q90,110 130,85 T220,110 T280,90" 
                      fill="none" 
                      stroke="rgba(169, 130, 68, 0.12)" 
                      strokeWidth="1.5"
                    />
                  </svg>
                  
                  <span className="map-caption font-subheading">Secured Node: HQ - North America Hub</span>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Inquiry Form */}
          <div className="contact-right reveal active">
            <div className="inquiry-form-card luxury-card">
              <div className="form-header">
                <MessageSquareCode size={24} className="text-gold" />
                <h3 className="form-heading">Formal Inquiry Dossier</h3>
              </div>

              {isSuccess ? (
                <div className="form-success-state">
                  <div className="success-check-wrapper floating-element">
                    <Send size={28} className="text-gold" />
                  </div>
                  <h4 className="success-title">Inquiry Successfully Dispatched</h4>
                  <p className="success-desc">Thank you. Your dossier has been logged under secure firm protocols. A principal consultant will contact you via your secure email coordinates within 2 hours.</p>
                  <button 
                    onClick={() => setIsSuccess(false)} 
                    className="btn btn-secondary"
                    style={{ marginTop: '1.5rem' }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="actual-contact-form">
                  <div className="form-group">
                    <label className="form-label">Full Representative Name</label>
                    <input
                      type="text"
                      className={`form-input ${errors.name ? 'error' : ''}`}
                      placeholder="Elizabeth Sterling"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Secure Correspondence Email</label>
                    <input
                      type="email"
                      className={`form-input ${errors.email ? 'error' : ''}`}
                      placeholder="esterling@sterlinggroup.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Subject of Consultancy</label>
                    <select
                      className="form-input"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      style={{ colorScheme: 'dark' }}
                    >
                      <option value="general">General Business Inquiry</option>
                      <option value="compliance">Business Registration &amp; Setup</option>
                      <option value="property">Asset &amp; Property Operations</option>
                      <option value="writeups">Investor Document Writeups</option>
                      <option value="finance">Financial or Tax Compliance Advisory</option>
                      <option value="investment">Capital Investment Opportunities</option>
                      <option value="immigration">Immigration or Talent Relocation</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Consulting Context / Inquiry Details</label>
                    <textarea
                      className={`form-textarea ${errors.message ? 'error' : ''}`}
                      placeholder="Please elaborate on your strategic timelines, current status, and specific requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                    {errors.message && <span className="error-text">{errors.message}</span>}
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    style={{ width: '100%', marginTop: '1rem' }}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Dispatching Securely...' : 'Dispatch Inquiry Dossier'}
                    {!isSubmitting && <Send size={14} style={{ marginLeft: '8px' }} />}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>

      <style>{`
        .contact-section {
          background-color: var(--color-navy-medium);
          position: relative;
          z-index: 10;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 3.5rem;
          margin-top: 1rem;
        }

        @media (max-width: 991px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }

        /* Direct Liaison Panel */
        .contact-info-panel {
          padding: 3rem 2.5rem;
          border-radius: var(--border-radius-lg);
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .panel-title {
          font-size: 1.5rem;
          margin-bottom: 2rem;
          border-bottom: 1px solid rgba(169, 130, 68, 0.1);
          padding-bottom: 0.75rem;
        }

        .info-items-list {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
          margin-bottom: 3rem;
        }

        .info-item-block {
          display: flex;
          gap: 1.25rem;
          align-items: flex-start;
          text-align: left;
        }

        .info-icon {
          width: 38px;
          height: 38px;
          border-radius: var(--border-radius-full);
          background: rgba(169, 130, 68, 0.08);
          border: 1px solid rgba(169, 130, 68, 0.15);
          color: var(--color-gold);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .info-detail {
          display: flex;
          flex-direction: column;
        }

        .info-label {
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--color-gold);
          margin-bottom: 0.15rem;
        }

        .info-value {
          font-size: 1rem;
          color: var(--color-white);
          font-weight: 500;
          transition: color var(--transition-fast);
        }

        a.info-value:hover {
          color: var(--color-gold-light);
        }

        /* Minimal Map Graphic representation */
        .luxury-map-wrapper {
          margin-top: auto;
          background: rgba(6, 12, 19, 0.4);
          border: 1px solid rgba(169, 130, 68, 0.08);
          border-radius: var(--border-radius-sm);
          padding: 0.5rem;
        }

        .map-graphic {
          height: 160px;
          position: relative;
          overflow: hidden;
          background-color: #060b13;
          border-radius: var(--border-radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .map-grid-y {
          position: absolute;
          width: 100%;
          height: 100%;
          background-image: linear-gradient(rgba(169, 130, 68, 0.03) 1px, transparent 1px);
          background-size: 100% 20px;
        }

        .map-grid-x {
          position: absolute;
          width: 100%;
          height: 100%;
          background-image: linear-gradient(90deg, rgba(169, 130, 68, 0.03) 1px, transparent 1px);
          background-size: 20px 100%;
        }

        .map-marker-point {
          position: absolute;
          width: 8px;
          height: 8px;
          border-radius: var(--border-radius-full);
          background-color: var(--color-gold-light);
          top: 45%;
          left: 35%;
          z-index: 5;
        }

        .map-marker-glow {
          position: absolute;
          width: 24px;
          height: 24px;
          border-radius: var(--border-radius-full);
          background: rgba(169, 130, 68, 0.2);
          top: calc(45% - 8px);
          left: calc(35% - 8px);
          filter: blur(2px);
          z-index: 4;
        }

        .map-marker-pulse {
          position: absolute;
          width: 48px;
          height: 48px;
          border-radius: var(--border-radius-full);
          border: 1px solid var(--color-gold);
          top: calc(45% - 20px);
          left: calc(35% - 20px);
          animation: pulse-ring 2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
          z-index: 3;
        }

        .map-vector-svg {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          opacity: 0.6;
        }

        .map-caption {
          position: absolute;
          bottom: 0.75rem;
          left: 1rem;
          font-size: 0.7rem;
          color: var(--color-gold-light);
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        /* Form dossier styling */
        .inquiry-form-card {
          padding: 3rem 2.5rem;
        }

        .form-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          border-bottom: 1px solid rgba(169, 130, 68, 0.1);
          padding-bottom: 1rem;
          margin-bottom: 2rem;
        }

        .form-heading {
          font-size: 1.5rem;
          color: var(--color-white);
        }

        .form-success-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 3rem 0;
        }

        .success-check-wrapper {
          width: 70px;
          height: 70px;
          border-radius: var(--border-radius-full);
          background: rgba(169, 130, 68, 0.06);
          border: 1px solid var(--color-gold);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          box-shadow: 0 0 15px var(--color-gold-glow);
        }

        .success-title {
          font-size: 1.5rem;
          color: var(--color-white);
          margin-bottom: 0.5rem;
        }

        .success-desc {
          font-size: 0.9rem;
          color: var(--color-gray-muted);
          line-height: 1.6;
          max-width: 420px;
        }

        @media (max-width: 575px) {
          .inquiry-form-card, .contact-info-panel {
            padding: 2rem 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};
