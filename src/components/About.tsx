import React, { useState } from 'react';
import { Shield, Sparkles, Handshake, Lightbulb, BarChart3, ArrowUpRight } from 'lucide-react';

export const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'mission' | 'vision' | 'promise'>('mission');
  const [activeValue, setActiveValue] = useState<number>(0);

  const tabs = {
    mission: {
      title: 'Our Mission',
      content: 'To empower organizations and leaders with highly strategic, streamlined compliance and management consulting solutions. We operate as a force multiplier for our clients—absorbing operational complexity so they can focus on what they do best.',
      highlight: 'We absorb complexity so you can unleash growth.'
    },
    vision: {
      title: 'Our Vision',
      content: 'To be recognized globally as the gold standard in premium management consultancy, bridging the gap between operational efficiency and commercial eminence. We envision a business landscape where compliance is fluid, assets are high-yielding, and growth is uninhibited.',
      highlight: 'Bridging compliance, management, and elite expansion.'
    },
    promise: {
      title: 'Our Promise',
      content: 'Uncompromising integrity, meticulous attention to detail, and a partnership built on absolute trust. When you choose Royal Eminent, you secure a dedicated corporate ally that treats your regulatory standing, assets, and strategic writeups with the highest discretion and excellence.',
      highlight: 'Discretion, excellence, and unwavering loyalty.'
    }
  };

  const coreValues = [
    {
      title: 'Integrity',
      icon: <Shield size={20} />,
      desc: 'Absolute adherence to legal standards, regulatory compliance, and ethical consultancy. We build shields of trust around your business assets.',
      fact: 'Zero-tolerance compliance advisory.'
    },
    {
      title: 'Excellence',
      icon: <Sparkles size={20} />,
      desc: 'Executing every registration, financial writeup, or property management plan with absolute accuracy and premium polish. No shortcuts.',
      fact: 'Meticulous luxury-level attention.'
    },
    {
      title: 'Partnership',
      icon: <Handshake size={20} />,
      desc: 'We do not view clients as simple transactions. We embed ourselves as strategic allies, aligning our actions with your long-term wealth growth.',
      fact: 'Long-term corporate synergy.'
    },
    {
      title: 'Innovation',
      icon: <Lightbulb size={20} />,
      desc: 'Reimagining business consultancy by using modern digital workflows, automated reminders, and forward-looking advisory to keep you ahead.',
      fact: 'Modern tech-enabled operations.'
    },
    {
      title: 'Results',
      icon: <BarChart3 size={20} />,
      desc: 'Delivering tangible, measurable business outcomes. We measure our success solely by your corporate clarity, growth, and peace of mind.',
      fact: 'Measurable, outcome-driven metrics.'
    }
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        
        {/* Header Title */}
        <div className="about-header text-center reveal active">
          <span className="section-tagline">About Royal Eminent</span>
          <h2 className="section-title">The Standard of Professional Distinction</h2>
          <p className="section-desc">
            We are more than consultants. Royal Eminent acts as your elite corporate shield and operational architect, bringing order and growth to complex commercial landscapes.
          </p>
        </div>

        {/* Two-Column Core Layout */}
        <div className="about-grid">
          
          {/* Left Column: Narrative & Tabs */}
          <div className="about-left reveal active">
            <div className="narrative-card glass-container">
              <span className="narrative-heading">Our Narrative</span>
              <p className="narrative-p">
                Royal Eminent was founded to answer a single critical corporate challenge: <strong>how to manage operational complexity without losing focus on core scaling.</strong> In an era of shifting compliance laws, property administration overheads, and complicated regulatory grids, companies need a trusted partner who can take the wheel of complex administrative functions.
              </p>
              <p className="narrative-p">
                Today, we serve entrepreneurs, SMEs, international investors, and property owners as a reliable partner in building sustainable, legally fortified, and highly efficient corporate operations.
              </p>

              {/* Interactive Tabs */}
              <div className="tabs-container">
                <div className="tab-triggers">
                  {(Object.keys(tabs) as Array<keyof typeof tabs>).map((tabKey) => (
                    <button
                      key={tabKey}
                      onClick={() => setActiveTab(tabKey)}
                      className={`tab-trigger ${activeTab === tabKey ? 'active' : ''}`}
                    >
                      {tabs[tabKey].title}
                    </button>
                  ))}
                </div>
                
                <div className="tab-content-panel">
                  <p className="tab-highlight font-subheading">“{tabs[activeTab].highlight}”</p>
                  <p className="tab-text">{tabs[activeTab].content}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Core Values */}
          <div className="about-right reveal active">
            <div className="values-header">
              <h3 className="values-title">Our Pillars of Excellence</h3>
              <p className="values-subtitle">Interactive exploration of the five core virtues guiding our client partnerships.</p>
            </div>

            <div className="values-layout">
              {/* Values List triggers */}
              <div className="values-triggers">
                {coreValues.map((value, idx) => (
                  <button
                    key={value.title}
                    onClick={() => setActiveValue(idx)}
                    className={`value-trigger-btn ${activeValue === idx ? 'active' : ''}`}
                  >
                    <span className="value-icon-circle">{value.icon}</span>
                    <span className="value-trigger-title">{value.title}</span>
                    <ArrowUpRight size={14} className="val-arrow" />
                  </button>
                ))}
              </div>

              {/* Active Value Details Screen */}
              <div className="value-details-card luxury-card">
                <div className="value-card-header">
                  <span className="value-number">0{activeValue + 1}</span>
                  <h4 className="value-card-title">{coreValues[activeValue].title}</h4>
                </div>
                <p className="value-card-desc">{coreValues[activeValue].desc}</p>
                <div className="value-card-footer">
                  <span className="value-footer-tag">Standard:</span>
                  <span className="value-footer-fact font-subheading">{coreValues[activeValue].fact}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

      <style>{`
        .about-section {
          background-color: var(--color-navy-dark);
          position: relative;
          z-index: 10;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1.05fr;
          gap: 3.5rem;
          margin-top: 2rem;
        }

        @media (max-width: 991px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }

        /* Narrative Card styling */
        .narrative-card {
          padding: 3rem 2.5rem;
          border-radius: var(--border-radius-lg);
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .narrative-heading {
          font-family: var(--font-serif-heading);
          font-size: 0.8rem;
          color: var(--color-gold);
          text-transform: uppercase;
          letter-spacing: 0.2em;
          margin-bottom: 1.25rem;
          display: block;
        }

        .narrative-p {
          font-size: 0.95rem;
          line-height: 1.7;
          color: var(--color-gray-muted);
          margin-bottom: 1.5rem;
        }

        .narrative-p strong {
          color: var(--color-silver);
        }

        /* Tabs styling */
        .tabs-container {
          margin-top: auto;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(169, 130, 68, 0.1);
        }

        .tab-triggers {
          display: flex;
          gap: 0.5rem;
          background: rgba(6, 12, 19, 0.4);
          padding: 0.35rem;
          border-radius: var(--border-radius-sm);
          border: 1px solid rgba(169, 130, 68, 0.05);
          margin-bottom: 1.5rem;
        }

        .tab-trigger {
          flex: 1;
          padding: 0.5rem 0.75rem;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border-radius: var(--border-radius-sm);
          transition: all var(--transition-medium);
          color: var(--color-gray-muted);
        }

        .tab-trigger:hover {
          color: var(--color-silver);
        }

        .tab-trigger.active {
          background-color: rgba(169, 130, 68, 0.12);
          color: var(--color-gold-light);
          border: 1px solid rgba(169, 130, 68, 0.2);
        }

        .tab-content-panel {
          min-height: 140px;
          animation: fade-in-tab 0.4s ease;
        }

        @keyframes fade-in-tab {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .tab-highlight {
          font-size: 1.15rem;
          color: var(--color-gold-light);
          margin-bottom: 0.75rem;
          line-height: 1.4;
        }

        .tab-text {
          font-size: 0.9rem;
          color: var(--color-gray-muted);
          line-height: 1.6;
        }

        /* Value Pillars on Right Column */
        .values-header {
          text-align: left;
          margin-bottom: 2rem;
        }

        .values-title {
          font-size: 1.75rem;
          margin-bottom: 0.5rem;
        }

        .values-subtitle {
          font-size: 0.9rem;
          color: var(--color-gray-muted);
        }

        .values-layout {
          display: flex;
          gap: 2rem;
        }

        @media (max-width: 575px) {
          .values-layout {
            flex-direction: column;
          }
        }

        .values-triggers {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          flex: 1;
        }

        .value-trigger-btn {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.85rem 1rem;
          background: rgba(11, 19, 34, 0.4);
          border: 1px solid rgba(169, 130, 68, 0.05);
          border-radius: var(--border-radius-sm);
          text-align: left;
          transition: all var(--transition-medium);
          width: 100%;
        }

        .value-icon-circle {
          width: 36px;
          height: 36px;
          border-radius: var(--border-radius-full);
          background: rgba(18, 30, 51, 0.6);
          border: 1px solid rgba(169, 130, 68, 0.1);
          color: var(--color-gray-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-medium);
        }

        .value-trigger-title {
          font-family: var(--font-serif-heading);
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--color-gray-muted);
          letter-spacing: 0.05em;
          transition: all var(--transition-medium);
        }

        .val-arrow {
          margin-left: auto;
          color: var(--color-gray-muted);
          opacity: 0;
          transition: all var(--transition-medium);
        }

        .value-trigger-btn:hover {
          background: rgba(18, 30, 51, 0.8);
          border-color: rgba(169, 130, 68, 0.15);
        }

        .value-trigger-btn:hover .value-trigger-title {
          color: var(--color-silver);
        }

        .value-trigger-btn.active {
          background: rgba(169, 130, 68, 0.06);
          border-color: var(--color-gold);
          box-shadow: 0 0 10px rgba(169, 130, 68, 0.1);
        }

        .value-trigger-btn.active .value-icon-circle {
          background: var(--color-gold);
          color: var(--color-white);
          border-color: var(--color-gold-light);
          box-shadow: 0 0 10px rgba(169, 130, 68, 0.3);
        }

        .value-trigger-btn.active .value-trigger-title {
          color: var(--color-gold-light);
          font-weight: 700;
        }

        .value-trigger-btn.active .val-arrow {
          opacity: 1;
          color: var(--color-gold);
          transform: translate(-2px, 2px);
        }

        /* Detail Card for Value */
        .value-details-card {
          flex: 1.1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 280px;
          animation: fade-in-value 0.4s ease;
        }

        @keyframes fade-in-value {
          from { opacity: 0; transform: scale(0.97); }
          to { opacity: 1; transform: scale(1); }
        }

        .value-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(169, 130, 68, 0.1);
          padding-bottom: 1rem;
          margin-bottom: 1.5rem;
        }

        .value-number {
          font-family: var(--font-serif-heading);
          font-size: 1.75rem;
          font-weight: 700;
          color: rgba(169, 130, 68, 0.2);
        }

        .value-card-title {
          font-size: 1.5rem;
          color: var(--color-gold-light);
        }

        .value-card-desc {
          font-size: 0.95rem;
          color: var(--color-gray-muted);
          line-height: 1.7;
          margin-bottom: 2rem;
        }

        .value-card-footer {
          border-top: 1px solid rgba(169, 130, 68, 0.05);
          padding-top: 1rem;
          display: flex;
          flex-direction: column;
          text-align: left;
        }

        .value-footer-tag {
          font-size: 0.65rem;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: var(--color-gold);
          margin-bottom: 0.25rem;
        }

        .value-footer-fact {
          font-size: 0.95rem;
          color: var(--color-silver);
        }
      `}</style>
    </section>
  );
};
