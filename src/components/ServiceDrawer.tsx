import React, { useEffect, useState } from 'react';
import { X, Check, ArrowRight, ArrowLeft } from 'lucide-react';
import type { ServiceItem } from './Services';

interface ServiceDrawerProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBook: (serviceId: string) => void;
}

export const ServiceDrawer: React.FC<ServiceDrawerProps> = ({ service, onClose, onBook }) => {
  const [isRendered, setIsRendered] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (service) {
      setIsRendered(true);
      setIsClosing(false);
      document.body.style.overflow = 'hidden';
    } else {
      setIsClosing(true);
      const timer = setTimeout(() => {
        setIsRendered(false);
        document.body.style.overflow = '';
      }, 500); // match animation duration
      return () => clearTimeout(timer);
    }
  }, [service]);

  if (!isRendered || !service) return null;

  const handleCloseTrigger = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 500);
  };

  return (
    <div className={`drawer-portal ${isClosing ? 'portal-closing' : ''}`}>
      {/* Blurred Backdrop */}
      <div className="drawer-backdrop" onClick={handleCloseTrigger} />

      {/* Slide-out Panel */}
      <div className="drawer-panel glass-container">
        
        {/* Drawer Header */}
        <div className="drawer-header">
          <button onClick={handleCloseTrigger} className="drawer-back-btn">
            <ArrowLeft size={16} /> <span>Back to Services</span>
          </button>
          
          <button onClick={handleCloseTrigger} className="drawer-close-btn" aria-label="Close panel">
            <X size={24} />
          </button>
        </div>

        {/* Drawer Body Container */}
        <div className="drawer-body">
          {/* Service Header Info */}
          <div className="drawer-service-intro">
            <div className="drawer-icon-box">
              {service.icon}
            </div>
            <span className="drawer-meta-tag font-subheading">Royal Eminent Discipline</span>
            <h2 className="drawer-title">{service.title}</h2>
            <div className="drawer-title-divider" />
            <p className="drawer-lead">{service.detailedDesc}</p>
          </div>

          <div className="drawer-content-grid">
            {/* Features (Left side) */}
            <div className="drawer-grid-block">
              <h3 className="drawer-block-title">Key Core Capabilities</h3>
              <ul className="drawer-features-list">
                {service.features.map((feature, i) => (
                  <li key={i} className="drawer-feature-item">
                    <span className="bullet-circle"><Check size={12} /></span>
                    <span className="feature-text">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits (Right side) */}
            <div className="drawer-grid-block">
              <h3 className="drawer-block-title">Your Operational Benefits</h3>
              <div className="drawer-benefits-list">
                {service.benefits.map((benefit, i) => (
                  <div key={i} className="drawer-benefit-card">
                    <span className="benefit-num">0{i + 1}</span>
                    <p className="benefit-text">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Consultation request panel */}
          <div className="drawer-cta-panel luxury-card">
            <div className="cta-panel-left">
              <h4 className="cta-panel-title font-subheading">“We Manage. You Focus.”</h4>
              <p className="cta-panel-desc">Secure a consultation session with a principal partner specialized in {service.title}. Let us handle the complexity.</p>
            </div>
            <button 
              onClick={() => {
                document.body.style.overflow = '';
                onBook(service.id);
              }}
              className="btn btn-primary cta-panel-btn"
            >
              Book Strategic Briefing <ArrowRight size={16} style={{ marginLeft: '8px' }} />
            </button>
          </div>

        </div>

      </div>

      <style>{`
        .drawer-portal {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          z-index: 1100;
          display: flex;
          justify-content: flex-end;
        }

        .drawer-backdrop {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(2, 6, 12, 0.7);
          backdrop-filter: blur(10px);
          animation: fade-in-backdrop 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .drawer-panel {
          position: relative;
          width: 100%;
          max-width: 720px;
          height: 100%;
          z-index: 10;
          display: flex;
          flex-direction: column;
          border-left: 1px solid var(--glass-border);
          box-shadow: -15px 0 45px rgba(0, 0, 0, 0.6);
          animation: slide-in-panel 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          padding: 2.5rem 3rem;
          overflow-y: auto;
        }

        @keyframes fade-in-backdrop {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slide-in-panel {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        /* Closing states */
        .portal-closing .drawer-backdrop {
          animation: fade-out-backdrop 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .portal-closing .drawer-panel {
          animation: slide-out-panel 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes fade-out-backdrop {
          from { opacity: 1; }
          to { opacity: 0; }
        }

        @keyframes slide-out-panel {
          from { transform: translateX(0); }
          to { transform: translateX(100%); }
        }

        /* Header elements */
        .drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 2.5rem;
          border-bottom: 1px solid rgba(169, 130, 68, 0.1);
          padding-bottom: 1rem;
        }

        .drawer-back-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--color-gold);
          transition: all var(--transition-fast);
        }

        .drawer-back-btn:hover {
          color: var(--color-gold-light);
          transform: translateX(-4px);
        }

        .drawer-close-btn {
          color: var(--color-gray-muted);
          transition: color var(--transition-fast);
        }

        .drawer-close-btn:hover {
          color: var(--color-gold-light);
        }

        /* Service details styling */
        .drawer-body {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .drawer-icon-box {
          width: 48px;
          height: 48px;
          border-radius: var(--border-radius-sm);
          background: rgba(169, 130, 68, 0.1);
          border: 1px solid var(--color-gold);
          color: var(--color-gold);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
        }

        .drawer-meta-tag {
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: var(--color-gold);
          display: block;
          margin-bottom: 0.25rem;
        }

        .drawer-title {
          font-size: 2.25rem;
          line-height: 1.2;
          color: var(--color-white);
          margin-bottom: 1.25rem;
        }

        .drawer-title-divider {
          width: 50px;
          height: 1px;
          background-color: var(--color-gold);
          margin-bottom: 1.5rem;
        }

        .drawer-lead {
          font-size: 1rem;
          line-height: 1.7;
          color: var(--color-gray-muted);
          margin-bottom: 2.5rem;
        }

        .drawer-content-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2.5rem;
          margin-bottom: 3.5rem;
        }

        @media (max-width: 768px) {
          .drawer-content-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        .drawer-block-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--color-white);
          margin-bottom: 1.25rem;
          border-left: 2px solid var(--color-gold);
          padding-left: 0.75rem;
        }

        /* Features list styles */
        .drawer-features-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
        }

        .drawer-feature-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .bullet-circle {
          width: 18px;
          height: 18px;
          border-radius: var(--border-radius-full);
          background: rgba(169, 130, 68, 0.15);
          border: 1px solid var(--color-gold);
          color: var(--color-gold-light);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .feature-text {
          font-size: 0.9rem;
          color: var(--color-silver);
          line-height: 1.5;
        }

        /* Benefits list styles */
        .drawer-benefits-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .drawer-benefit-card {
          padding: 1.25rem 1.5rem;
          background: rgba(18, 30, 51, 0.4);
          border: 1px solid rgba(169, 130, 68, 0.08);
          border-radius: var(--border-radius-sm);
          position: relative;
        }

        .benefit-num {
          position: absolute;
          top: 0.75rem;
          right: 1.25rem;
          font-family: var(--font-serif-heading);
          font-size: 1.25rem;
          font-weight: 700;
          color: rgba(169, 130, 68, 0.15);
        }

        .benefit-text {
          font-size: 0.9rem;
          color: var(--color-gray-muted);
          line-height: 1.5;
        }

        /* CTA Panel box */
        .drawer-cta-panel {
          padding: 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
          margin-top: auto;
        }

        @media (max-width: 768px) {
          .drawer-cta-panel {
            flex-direction: column;
            text-align: center;
            gap: 1.5rem;
          }
        }

        .cta-panel-left {
          text-align: left;
        }

        .cta-panel-title {
          font-size: 1.25rem;
          color: var(--color-gold-light);
          margin-bottom: 0.25rem;
        }

        .cta-panel-desc {
          font-size: 0.85rem;
          color: var(--color-gray-muted);
        }

        .cta-panel-btn {
          flex-shrink: 0;
          padding: 0.75rem 1.75rem;
          font-size: 0.8rem;
        }

        @media (max-width: 575px) {
          .drawer-panel {
            padding: 1.5rem 1.75rem;
          }
          .drawer-title {
            font-size: 1.75rem;
          }
        }
      `}</style>
    </div>
  );
};
