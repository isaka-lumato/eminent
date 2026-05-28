import React from 'react';
import { MessageSquare, ArrowUp, ArrowRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBooking }) => {
  
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-luxury">
      
      {/* Footer Top Content */}
      <div className="container footer-top-grid">
        
        {/* Brand Block */}
        <div className="footer-brand-block">
          <img 
            src="/eminent_logo_svg.svg" 
            alt="Royal Eminent Logo" 
            className="footer-logo"
            onClick={handleScrollTop}
          />
          <p className="footer-brand-tagline font-subheading">
            “We Manage. You Focus.”
          </p>
          <p className="footer-brand-desc">
            A premium management consultancy dedicated to shielding business founders and property owners from operational complexity, securing legal compliance, and advisory execution.
          </p>
          
          <button onClick={onOpenBooking} className="footer-booking-btn">
            Request Private Consultation <ArrowRight size={14} style={{ marginLeft: '6px' }} />
          </button>

          <div className="footer-social-row">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="LinkedIn Profile">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Twitter Profile">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-twitter">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </a>
            <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="WhatsApp Channel">
              <MessageSquare size={16} />
            </a>
          </div>
        </div>

        {/* Site Map Block */}
        <div className="footer-links-block">
          <h4 className="footer-block-title">Firm Navigation</h4>
          <ul className="footer-links-list">
            <li><button onClick={() => onNavigate('home')}>Overview</button></li>
            <li><button onClick={() => onNavigate('about')}>About Distinction</button></li>
            <li><button onClick={() => onNavigate('services')}>Consulting Disciplines</button></li>
            <li><button onClick={() => onNavigate('testimonials')}>Client Endorsements</button></li>
            <li><button onClick={() => onNavigate('contact')}>Secure Channel</button></li>
          </ul>
        </div>

        {/* Disciplines Map Block */}
        <div className="footer-links-block">
          <h4 className="footer-block-title">Disciplines</h4>
          <ul className="footer-links-list">
            <li><button onClick={() => onNavigate('services')}>Corporate Setup</button></li>
            <li><button onClick={() => onNavigate('services')}>Property Operations</button></li>
            <li><button onClick={() => onNavigate('services')}>Pitch Proposals</button></li>
            <li><button onClick={() => onNavigate('services')}>Tax Advisory</button></li>
            <li><button onClick={() => onNavigate('services')}>Immigration Mobility</button></li>
          </ul>
        </div>

        {/* Briefing Newsletter Block */}
        <div className="footer-newsletter-block">
          <h4 className="footer-block-title">The Eminent Briefing</h4>
          <p className="newsletter-desc">
            Subscribe to our confidential seasonal analysis on corporate compliance, tax guidelines, and property yield strategies.
          </p>
          <form className="footer-newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="corporate@briefing.com" 
              className="newsletter-input"
              required 
            />
            <button type="submit" className="newsletter-btn" aria-label="Subscribe">
              <ArrowRight size={16} />
            </button>
          </form>
        </div>

      </div>

      {/* Footer Bottom Block */}
      <div className="footer-bottom-bar">
        <div className="container footer-bottom-container">
          <p className="copyright-text">
            &copy; {new Date().getFullYear()} <strong>Royal Eminent Ltd</strong>. All rights reserved. Secure and confidential management consultancy services.
          </p>
          
          <div className="footer-bottom-right">
            <span className="footer-ndas-tag">NDAs Encrypted Protocols Active</span>
            <button onClick={handleScrollTop} className="scroll-top-btn" aria-label="Scroll to top">
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .footer-luxury {
          background-color: var(--color-charcoal);
          border-top: 1px solid var(--glass-border);
          position: relative;
          z-index: 10;
          padding-top: 5rem;
        }

        .footer-top-grid {
          display: grid;
          grid-template-columns: 1.3fr 0.8fr 0.8fr 1.1fr;
          gap: 4rem;
          padding-bottom: 4rem;
        }

        @media (max-width: 991px) {
          .footer-top-grid {
            grid-template-columns: 1fr 1fr;
            gap: 3rem;
          }
        }

        @media (max-width: 575px) {
          .footer-top-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }

        /* Brand Block details */
        .footer-brand-block {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        .footer-logo {
          height: 40px;
          cursor: pointer;
          margin-bottom: 0.75rem;
          transition: transform var(--transition-fast);
        }

        .footer-logo:hover {
          transform: scale(1.02);
        }

        .footer-brand-tagline {
          font-size: 1.1rem;
          color: var(--color-gold);
          margin-bottom: 1.25rem;
        }

        .footer-brand-desc {
          font-size: 0.825rem;
          color: var(--color-gray-muted);
          line-height: 1.6;
          margin-bottom: 1.25rem;
          max-width: 320px;
        }

        .footer-booking-btn {
          font-family: var(--font-sans);
          font-size: 0.8rem;
          color: var(--color-gold);
          background: transparent;
          border: 1px solid rgba(169, 130, 68, 0.3);
          padding: 0.5rem 1rem;
          border-radius: var(--border-radius-sm);
          display: flex;
          align-items: center;
          cursor: pointer;
          transition: all var(--transition-fast);
          margin-bottom: 1.5rem;
        }

        .footer-booking-btn:hover {
          background: rgba(169, 130, 68, 0.08);
          border-color: var(--color-gold);
          color: var(--color-gold-light);
        }

        .footer-social-row {
          display: flex;
          gap: 0.75rem;
        }

        .social-icon-btn {
          width: 34px;
          height: 34px;
          border-radius: var(--border-radius-full);
          border: 1px solid rgba(169, 130, 68, 0.15);
          color: var(--color-gray-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-medium);
          background: rgba(18, 30, 51, 0.4);
        }

        .social-icon-btn:hover {
          border-color: var(--color-gold);
          color: var(--color-gold-light);
          background: rgba(169, 130, 68, 0.08);
          transform: translateY(-2px);
        }

        /* Links block */
        .footer-links-block {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        .footer-block-title {
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: var(--color-white);
          margin-bottom: 1.75rem;
          border-left: 2px solid var(--color-gold);
          padding-left: 0.5rem;
        }

        .footer-links-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .footer-links-list button {
          font-size: 0.85rem;
          color: var(--color-gray-muted);
          text-align: left;
          transition: color var(--transition-fast);
        }

        .footer-links-list button:hover {
          color: var(--color-gold-light);
        }

        /* Newsletter block */
        .footer-newsletter-block {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        .newsletter-desc {
          font-size: 0.825rem;
          color: var(--color-gray-muted);
          line-height: 1.6;
          margin-bottom: 1.25rem;
        }

        .footer-newsletter-form {
          display: flex;
          width: 100%;
          border: 1px solid rgba(169, 130, 68, 0.2);
          border-radius: var(--border-radius-sm);
          overflow: hidden;
          background: rgba(6, 12, 19, 0.4);
          transition: border-color var(--transition-fast);
        }

        .footer-newsletter-form:focus-within {
          border-color: var(--color-gold);
        }

        .newsletter-input {
          flex: 1;
          background: transparent;
          border: none;
          padding: 0.75rem 1rem;
          font-size: 0.85rem;
          color: var(--color-white);
          font-family: var(--font-sans);
          outline: none;
          width: 100%;
        }

        .newsletter-btn {
          width: 44px;
          background-color: var(--color-navy-light);
          color: var(--color-gold);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
          border-left: 1px solid rgba(169, 130, 68, 0.1);
        }

        .newsletter-btn:hover {
          color: var(--color-gold-light);
          background-color: rgba(169, 130, 68, 0.08);
        }

        /* Bottom Bar */
        .footer-bottom-bar {
          border-top: 1px solid rgba(169, 130, 68, 0.05);
          padding: 2rem 0;
          background-color: #03060b;
        }

        .footer-bottom-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.75rem;
          color: var(--color-gray-muted);
        }

        @media (max-width: 768px) {
          .footer-bottom-container {
            flex-direction: column;
            gap: 1.25rem;
            text-align: center;
          }
        }

        .copyright-text strong {
          color: var(--color-gold-light);
        }

        .footer-bottom-right {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .footer-ndas-tag {
          font-size: 0.65rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: rgba(169, 130, 68, 0.4);
          border: 1px solid rgba(169, 130, 68, 0.15);
          padding: 0.25rem 0.65rem;
          border-radius: var(--border-radius-sm);
        }

        .scroll-top-btn {
          width: 32px;
          height: 32px;
          border-radius: var(--border-radius-full);
          border: 1px solid rgba(169, 130, 68, 0.15);
          color: var(--color-gray-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-medium);
        }

        .scroll-top-btn:hover {
          border-color: var(--color-gold);
          color: var(--color-gold-light);
          background: rgba(169, 130, 68, 0.08);
          transform: translateY(-2px);
        }
      `}</style>
    </footer>
  );
};
