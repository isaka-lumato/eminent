import React, { useState } from 'react';
import { Shield, Award, EyeOff, Scale, ChevronDown, Award as LaurelIcon } from 'lucide-react';

interface ValuePillar {
  icon: React.ReactNode;
  title: string;
  tagline: string;
  summary: string;
  details: string[];
}

export const AboutPage: React.FC = () => {
  const [activePillar, setActivePillar] = useState<number | null>(0);

  const pillars: ValuePillar[] = [
    {
      icon: <EyeOff size={22} className="text-gold" />,
      title: "Absolute Discretion",
      tagline: "Total Operational Shielding & Ndas",
      summary: "We operate as an invisible shield, ensuring that your corporate compliance, property acquisitions, and strategic maneuvers remain completely shielded.",
      details: [
        "Confidential corporate entity shielding and legal structures.",
        "Strict non-disclosure agreements embedded in all partner-level engagements.",
        "Secure digital communications and offline dossier transactions."
      ]
    },
    {
      icon: <Scale size={22} className="text-gold" />,
      title: "Meticulous Compliance",
      tagline: "Rigorous Legal & Corporate Security",
      summary: "In a complex global tax and corporate environment, we maintain absolute compliance so you can focus entirely on value creation.",
      details: [
        "Continuous regulatory compliance monitoring across operations.",
        "Advanced corporate structuring to minimize cross-border exposure.",
        "Precision tax compliance, auditing prep, and regulatory reporting."
      ]
    },
    {
      icon: <Shield size={22} className="text-gold" />,
      title: "Property & Asset Sovereignty",
      tagline: "Fiduciary Stewardship & Peak Yields",
      summary: "Protecting and optimizing real estate portfolios with the dedication of a family office, maximizing asset yields under premium guidelines.",
      details: [
        "High-end tenant management, leasing structures, and legal protection.",
        "Continuous occupancy optimization and preventive capital upgrades.",
        "Absolute fiduciary standards in property development administrative support."
      ]
    },
    {
      icon: <Award size={22} className="text-gold" />,
      title: "Strategic Executive Counsel",
      tagline: "Sovereign Boardroom Advisory",
      summary: "Providing founders and investors with the objective, research-backed financial models and pitch frameworks required to dominate global markets.",
      details: [
        "Bespoke financial prospectus modeling for venture and debt financing.",
        "Executive-ready board pitch decks and strategic business briefs.",
        "Meticulous valuation metrics and competitor intelligence dossiers."
      ]
    }
  ];

  return (
    <main className="about-page-view reveal active">
      {/* Decorative Shifting Background Glow */}
      <div className="glow-sculpture glow-sculpture-1" />
      
      {/* Editorial Title Banner */}
      <header className="about-hero-banner container text-center">
        <span className="section-tagline">Legacy & Philosophy</span>
        <h1 className="about-hero-title font-serif-heading">The Distinction of Sovereign Stewardship</h1>
        <p className="about-hero-desc font-subheading">
          “Behind every eminent enterprise lies a perfectly orchestrated shield.”
        </p>
      </header>

      {/* Legacy Section */}
      <section className="about-legacy-grid container">
        <div className="legacy-text-block">
          <h2 className="legacy-section-subtitle text-gradient-gold">Our Foundation</h2>
          <p className="legacy-paragraph">
            Founded under the principles of absolute alignment and meticulous execution, Royal Eminent was established to serve a highly select circle of business founders, private equity investors, and luxury property owners.
          </p>
          <p className="legacy-paragraph">
            We recognized that as enterprises scale and assets grow, complexity increases exponentially. Without a dedicated, highly professional shield, leaders are constantly pulled away from their core vision to manage operational friction, regulatory shifting, and administrative burdens.
          </p>
          <p className="legacy-paragraph">
            Royal Eminent exists to return your focus. We step into the operational gap, taking full stewardship of your corporate setup, complex asset administration, and strategic boardroom modeling with an standard of precision that defines high luxury.
          </p>
        </div>

        <div className="legacy-quote-card glass-container">
          <div className="quote-badge">
            <LaurelIcon size={32} className="text-gold" />
          </div>
          <p className="quote-text font-subheading">
            “True stewardship is not about being noticed. It is about creating an environment where excellence is so silent and constant, it is simply taken for granted.”
          </p>
          <div className="quote-author">
            <span className="author-name">The Board of Partners</span>
            <span className="author-title">Royal Eminent Ltd</span>
          </div>
        </div>
      </section>

      {/* Code of Honor Section */}
      <section className="honor-section">
        <div className="container">
          <h2 className="section-title text-center">The Partner Code of Honor</h2>
          <p className="section-desc text-center">
            Every consultant, lawyer, and administrator within our network pledges allegiance to four unwavering principles.
          </p>

          <div className="honor-grid">
            <div className="honor-card glass-container">
              <div className="honor-num">I</div>
              <h3 className="honor-title">Uncompromising Discretion</h3>
              <p className="honor-desc">
                We maintain an absolute screen. No client identity, transaction detail, or strategic maneuver is ever exposed. Your trust is our sovereign vault.
              </p>
            </div>

            <div className="honor-card glass-container">
              <div className="honor-num">II</div>
              <h3 className="honor-title">Fiduciary Dedication</h3>
              <p className="honor-desc">
                We operate with zero conflict of interest. Our success metrics are entirely bound to the preservation, efficiency, and growth of your assets.
              </p>
            </div>

            <div className="honor-card glass-container">
              <div className="honor-num">III</div>
              <h3 className="honor-title">Obsessive Precision</h3>
              <p className="honor-desc">
                In compliance, tax, and property operations, a single decimal error can be catastrophic. We verify twice, execute once, and leave nothing to chance.
              </p>
            </div>

            <div className="honor-card glass-container">
              <div className="honor-num">IV</div>
              <h3 className="honor-title">Decisive Action</h3>
              <p className="honor-desc">
                We do not just advise; we execute. When strategic decisions are approved, we handle the bureaucratic maze and administrative details swiftly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Accordion Section */}
      <section className="pillars-section container">
        <div className="pillars-header">
          <h2 className="section-title left-align">Core Strategic Pillars</h2>
          <p className="section-desc left-align">
            Our operational framework is engineered around four main components designed to insulate your leadership.
          </p>
        </div>

        <div className="pillars-accordion-wrapper">
          {pillars.map((pillar, idx) => (
            <div 
              key={idx} 
              className={`pillar-item glass-container ${activePillar === idx ? 'active' : ''}`}
            >
              <button 
                className="pillar-toggle-btn"
                onClick={() => setActivePillar(activePillar === idx ? null : idx)}
              >
                <div className="pillar-title-left">
                  {pillar.icon}
                  <span className="pillar-title-text font-serif-heading">{pillar.title}</span>
                </div>
                <ChevronDown size={18} className="pillar-chevron-icon" />
              </button>

              <div className="pillar-content-panel">
                <span className="pillar-tagline font-subheading text-gold">{pillar.tagline}</span>
                <p className="pillar-summary">{pillar.summary}</p>
                <ul className="pillar-details-list">
                  {pillar.details.map((detail, dIdx) => (
                    <li key={dIdx}>
                      <span className="bullet-point font-serif-heading">&gt;</span>
                      <span className="detail-text">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        .about-page-view {
          padding-top: 8rem;
          padding-bottom: 6rem;
          position: relative;
          z-index: 1;
        }

        .about-hero-banner {
          margin-bottom: 5rem;
        }

        .about-hero-title {
          font-size: 3rem;
          margin-top: 1rem;
          margin-bottom: 1.5rem;
          color: var(--color-white);
          line-height: 1.2;
        }

        @media (max-width: 768px) {
          .about-hero-title {
            font-size: 2.25rem;
          }
        }

        .about-hero-desc {
          font-size: 1.5rem;
          color: var(--color-gold-light);
          max-width: 750px;
          margin: 0 auto;
        }

        /* Legacy section */
        .about-legacy-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 4rem;
          margin-bottom: 7rem;
          align-items: center;
        }

        @media (max-width: 991px) {
          .about-legacy-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }

        .legacy-text-block {
          text-align: left;
        }

        .legacy-section-subtitle {
          font-family: var(--font-serif-heading);
          font-size: 1.8rem;
          margin-bottom: 2rem;
          letter-spacing: 0.1em;
        }

        .legacy-paragraph {
          font-family: var(--font-sans);
          font-size: 0.95rem;
          color: var(--color-gray-muted);
          line-height: 1.8;
          margin-bottom: 1.5rem;
          font-weight: 300;
        }

        .legacy-quote-card {
          padding: 3rem 2.5rem;
          border-radius: var(--border-radius-md);
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .quote-badge {
          margin-bottom: 1.5rem;
        }

        .quote-text {
          font-size: 1.35rem;
          color: var(--color-silver);
          line-height: 1.6;
          margin-bottom: 2rem;
        }

        .quote-author {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .quote-author .author-name {
          font-family: var(--font-serif-heading);
          font-size: 0.9rem;
          letter-spacing: 0.1em;
          color: var(--color-gold-light);
        }

        .quote-author .author-title {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--color-gray-muted);
        }

        /* Honor Section */
        .honor-section {
          background-color: var(--color-navy-medium);
          padding: 6rem 0;
          border-top: 1px solid var(--glass-border);
          border-bottom: 1px solid var(--glass-border);
          margin-bottom: 7rem;
        }

        .honor-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          margin-top: 4rem;
        }

        @media (max-width: 991px) {
          .honor-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 2rem;
          }
        }

        @media (max-width: 575px) {
          .honor-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }

        .honor-card {
          padding: 2.5rem 2rem;
          border-radius: var(--border-radius-sm);
          text-align: left;
          height: 100%;
          display: flex;
          flex-direction: column;
          transition: transform var(--transition-medium);
        }

        .honor-card:hover {
          transform: translateY(-5px);
          border-color: var(--color-gold);
        }

        .honor-num {
          font-family: var(--font-serif-heading);
          font-size: 2rem;
          color: var(--color-gold);
          margin-bottom: 1rem;
          opacity: 0.8;
        }

        .honor-title {
          font-size: 1.05rem;
          letter-spacing: 0.08em;
          margin-bottom: 1rem;
          color: var(--color-white);
        }

        .honor-desc {
          font-size: 0.85rem;
          color: var(--color-gray-muted);
          line-height: 1.6;
          font-weight: 300;
        }

        /* Pillars Section */
        .pillars-section {
          display: grid;
          grid-template-columns: 0.8fr 1.2fr;
          gap: 4rem;
          align-items: start;
        }

        @media (max-width: 991px) {
          .pillars-section {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }

        .pillars-header {
          text-align: left;
        }

        .pillars-accordion-wrapper {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          width: 100%;
        }

        .pillar-item {
          border-radius: var(--border-radius-sm);
          overflow: hidden;
          transition: all var(--transition-medium);
        }

        .pillar-item:hover {
          border-color: rgba(169, 130, 68, 0.4);
        }

        .pillar-item.active {
          border-color: var(--color-gold);
          box-shadow: 0 0 15px rgba(169, 130, 68, 0.1);
        }

        .pillar-toggle-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.75rem 2rem;
          font-family: inherit;
          color: inherit;
          font-size: 1.15rem;
          outline: none;
          text-align: left;
        }

        .pillar-title-left {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .pillar-title-text {
          font-size: 1.1rem;
          letter-spacing: 0.1em;
          color: var(--color-silver);
          transition: color var(--transition-fast);
        }

        .pillar-item.active .pillar-title-text {
          color: var(--color-gold-light);
        }

        .pillar-chevron-icon {
          color: var(--color-gray-muted);
          transition: transform var(--transition-medium), color var(--transition-fast);
        }

        .pillar-item.active .pillar-chevron-icon {
          transform: rotate(180deg);
          color: var(--color-gold-light);
        }

        .pillar-content-panel {
          max-height: 0;
          overflow: hidden;
          padding: 0 2rem;
          transition: max-height var(--transition-medium), padding var(--transition-medium);
          text-align: left;
        }

        .pillar-item.active .pillar-content-panel {
          max-height: 500px;
          padding-bottom: 2rem;
        }

        .pillar-tagline {
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          display: block;
          margin-bottom: 0.75rem;
        }

        .pillar-summary {
          font-size: 0.925rem;
          color: var(--color-silver);
          line-height: 1.6;
          margin-bottom: 1.25rem;
          font-weight: 300;
        }

        .pillar-details-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .pillar-details-list li {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          font-size: 0.85rem;
          color: var(--color-gray-muted);
          line-height: 1.5;
        }

        .bullet-point {
          font-size: 0.7rem;
          color: var(--color-gold);
          margin-top: 0.15rem;
        }

        .detail-text {
          font-weight: 300;
        }
      `}</style>
    </main>
  );
};
