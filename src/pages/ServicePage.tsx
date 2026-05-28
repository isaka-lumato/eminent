import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface ServiceDiscipline {
  id: string;
  index: string;
  title: string;
  category: string;
  lead: string;
  process: string[];
  outcomes: string[];
}

const disciplines: ServiceDiscipline[] = [
  {
    id: 'corporate-setup',
    index: '01',
    title: 'Corporate Setup & Company Formation',
    category: 'Corporate Governance',
    lead: 'We handle every procedural layer of establishing a compliant, perfectly structured corporate entity — from name reservation and registration filing to shareholders agreements and corporate governance frameworks.',
    process: [
      'Business name reservation and regulatory clearance.',
      'Memorandum of Association and Articles of Incorporation drafting.',
      'CAC or relevant jurisdiction registration and official filing.',
      'Corporate bank account introduction assistance.',
      'Corporate seal, minute books, and shareholder registry setup.',
      'Tax identification number registration and regulatory enrollment.'
    ],
    outcomes: [
      'Fully formed, compliant corporate entity with all official filings.',
      'Properly structured shareholder and governance framework.',
      'Zero personal liability exposure to founders during corporate setup.',
      'Ready-to-operate corporate profile within agreed timelines.'
    ]
  },
  {
    id: 'property-management',
    index: '02',
    title: 'Property & Real Estate Administration',
    category: 'Property Operations',
    lead: 'We administer the complete lifecycle of residential, commercial, and mixed-use properties — from tenant acquisition and screening to maintenance oversight, rent collection, and compliance certification.',
    process: [
      'Premium property listing, marketing, and professional tenant screening.',
      'Lease agreement drafting and airtight tenancy documentation.',
      'Rent collection, financial statements, and landlord reporting.',
      'Preventive maintenance scheduling and contractor oversight.',
      'Regulatory compliance: fire safety, environmental, and occupancy certificates.',
      'Capital improvement advisory and return-on-investment analysis.'
    ],
    outcomes: [
      'Maximum occupancy rates with compliant tenant relations.',
      'Complete landlord transparency with monthly financial reports.',
      'Zero administrative burden for the property owner.',
      'Protected asset value through scheduled preventive maintenance.'
    ]
  },
  {
    id: 'business-proposals',
    index: '03',
    title: 'Business Proposals & Investment Dossiers',
    category: 'Capital Advisory',
    lead: 'We craft institutional-grade pitch decks, comprehensive business plans, and investor-ready financial prospectuses that command attention, instill confidence, and accelerate capital deployment.',
    process: [
      'Deep-dive business model analysis and competitive landscape research.',
      'Founder narrative extraction and executive vision articulation.',
      'Financial model construction: revenue projections, unit economics, and CAPEX.',
      'Institutional pitch deck design with data visualization.',
      'Investment thesis articulation aligned to target investor thesis.',
      'Business plan document writing and professional desktop publication.'
    ],
    outcomes: [
      'Compelling investor-ready narrative that accelerates capital decisions.',
      'Bankable financial models reviewed and stress-tested for due diligence.',
      'Institutional-grade pitch decks that command room authority.',
      'Complete business plan dossier appropriate for banks and private equity.'
    ]
  },
  {
    id: 'tax-advisory',
    index: '04',
    title: 'Tax Structuring & Compliance Advisory',
    category: 'Tax & Fiscal Strategy',
    lead: 'We architect fiscally efficient corporate structures, ensure continuous tax compliance across multi-jurisdictional operations, and provide precise advisory to minimize tax exposure within legal frameworks.',
    process: [
      'Tax identification, corporate structure review, and fiscal audit.',
      'Tax treaty mapping and multi-jurisdictional exposure assessment.',
      'Corporate tax return preparation, filing, and regulatory submission.',
      'VAT registration, quarterly computation, and remittance structuring.',
      'Transfer pricing documentation and cross-border entity planning.',
      'Regulatory dispute management and tax authority representation.'
    ],
    outcomes: [
      'Minimized tax exposure through fully compliant fiscal structures.',
      'Complete, accurate, and timely regulatory filings with zero penalties.',
      'Real-time advisory on changing tax law that impacts operations.',
      'Peace of mind — knowing your tax position is always defended.'
    ]
  },
  {
    id: 'immigration-mobility',
    index: '05',
    title: 'Immigration, Work Permits & Mobility',
    category: 'Executive Mobility',
    lead: 'We manage the complete immigration compliance pipeline for corporations, private investors, and high-net-worth individuals — from work permit processing and business visa facilitation to residency management.',
    process: [
      'Pre-arrival regulatory requirement analysis per destination jurisdiction.',
      'Employment contract and corporate sponsor documentation preparation.',
      'Work permit and business visa application drafting and government filing.',
      'Tracking, regulatory follow-up, and expedited liaison.',
      'Residency, long-stay permits, and permanent residency processes.',
      'Compliance maintenance: renewals, extensions, and status updates.'
    ],
    outcomes: [
      'Frictionless executive and talent relocation within agreed timelines.',
      'Fully documented, legally defensible immigration compliance.',
      'Proactive renewal and status monitoring — zero lapse risk.',
      'Confidential, discreet management of all executive personnel files.'
    ]
  },
  {
    id: 'legal-compliance',
    index: '06',
    title: 'Regulatory Compliance & Legal Admin',
    category: 'Compliance & Legal',
    lead: 'We audit, structure, and manage the ongoing regulatory compliance infrastructure for growing businesses — ensuring all operational, industry-specific, and statutory obligations are consistently fulfilled.',
    process: [
      'Comprehensive regulatory landscape audit for the entity\'s sector.',
      'Compliance calendar construction and deadline management system.',
      'Annual returns, statutory filings, and board meeting documentation.',
      'Data protection compliance setup (NDPR, GDPR, etc.).',
      'Internal policy manual drafting: HR, workplace, and conduct policies.',
      'Ongoing regulatory intelligence updates and compliance advisory.'
    ],
    outcomes: [
      'Complete compliance infrastructure with zero operational blindspots.',
      'Statutory obligation filing handled end-to-end by expert advisors.',
      'Regulatory risk exposure permanently mitigated through governance.',
      'Audit-ready documentation maintained at institutional standards.'
    ]
  }
];

interface ServicePageProps {
  onOpenBooking: (serviceId?: string) => void;
}

export const ServicePage: React.FC<ServicePageProps> = ({ onOpenBooking }) => {
  const [activeId, setActiveId] = useState<string>(disciplines[0].id);
  const active = disciplines.find(d => d.id === activeId) || disciplines[0];

  return (
    <main className="service-page-view">
      <div className="glow-sculpture glow-sculpture-1" />
      
      {/* Page Banner */}
      <header className="svc-page-banner container text-center">
        <span className="section-tagline">Consulting Disciplines</span>
        <h1 className="svc-page-title">Precision Advisory Across Every Dimension</h1>
        <p className="svc-page-desc font-subheading">
          Six core disciplines engineered to insulate, protect, and propel your enterprise through every stage of growth.
        </p>
      </header>

      {/* Split Layout Browser */}
      <div className="svc-browser-layout container">

        {/* Left — Discipline Index List */}
        <aside className="svc-index-aside">
          {disciplines.map((d) => (
            <button
              key={d.id}
              onClick={() => setActiveId(d.id)}
              className={`svc-index-btn ${activeId === d.id ? 'active' : ''}`}
            >
              <span className="svc-index-num">{d.index}</span>
              <div className="svc-index-text">
                <span className="svc-index-title">{d.title}</span>
                <span className="svc-index-cat">{d.category}</span>
              </div>
              <ArrowRight size={16} className="svc-index-arrow" />
            </button>
          ))}
        </aside>

        {/* Right — Active Discipline Detail Panel */}
        <div className="svc-detail-panel glass-container" key={active.id}>
          <div className="svc-detail-header">
            <span className="svc-detail-num text-gradient-gold">{active.index}</span>
            <span className="svc-detail-cat section-tagline">{active.category}</span>
          </div>

          <h2 className="svc-detail-title">{active.title}</h2>
          <p className="svc-detail-lead">{active.lead}</p>

          <div className="svc-detail-body">
            <div className="svc-section">
              <h3 className="svc-section-label">Our Process</h3>
              <ul className="svc-process-list">
                {active.process.map((step, i) => (
                  <li key={i} className="svc-process-item">
                    <span className="svc-process-dot" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="svc-section">
              <h3 className="svc-section-label">What You Receive</h3>
              <ul className="svc-outcomes-list">
                {active.outcomes.map((out, i) => (
                  <li key={i} className="svc-outcome-item">
                    <span className="outcome-check">✓</span>
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            onClick={() => onOpenBooking(active.id)}
            className="btn btn-primary svc-cta-btn"
          >
            Request {active.category} Consultation <ArrowRight size={14} style={{ marginLeft: '6px' }} />
          </button>
        </div>

      </div>

      <style>{`
        .service-page-view {
          padding-top: 8rem;
          padding-bottom: 7rem;
          position: relative;
          overflow: hidden;
          z-index: 1;
        }

        .svc-page-banner {
          margin-bottom: 5rem;
        }

        .svc-page-title {
          font-size: 2.75rem;
          margin: 0.75rem 0 1.25rem;
          line-height: 1.25;
        }

        @media (max-width: 768px) {
          .svc-page-title { font-size: 2rem; }
        }

        .svc-page-desc {
          font-size: 1.25rem;
          color: var(--color-gray-muted);
          max-width: 700px;
          margin: 0 auto;
        }

        /* Two-column browser layout */
        .svc-browser-layout {
          display: grid;
          grid-template-columns: 340px 1fr;
          gap: 2.5rem;
          align-items: start;
        }

        @media (max-width: 1100px) {
          .svc-browser-layout {
            grid-template-columns: 280px 1fr;
          }
        }

        @media (max-width: 768px) {
          .svc-browser-layout {
            grid-template-columns: 1fr;
          }
        }

        /* Index aside */
        .svc-index-aside {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          position: sticky;
          top: 100px;
        }

        @media (max-width: 768px) {
          .svc-index-aside {
            position: static;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0.5rem;
          }
        }

        .svc-index-btn {
          width: 100%;
          background: rgba(11, 19, 34, 0.4);
          border: 1px solid rgba(169, 130, 68, 0.08);
          border-radius: 4px;
          padding: 1.1rem 1.25rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          cursor: pointer;
          text-align: left;
          transition: all var(--transition-medium);
          font-family: var(--font-sans);
          color: inherit;
        }

        .svc-index-btn:hover {
          border-color: rgba(169, 130, 68, 0.3);
          background: rgba(169, 130, 68, 0.04);
        }

        .svc-index-btn.active {
          border-color: var(--color-gold);
          background: rgba(169, 130, 68, 0.07);
        }

        .svc-index-num {
          font-family: var(--font-serif-heading);
          font-size: 0.85rem;
          color: var(--color-gold);
          min-width: 26px;
          letter-spacing: 0.05em;
        }

        .svc-index-text {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
          overflow: hidden;
        }

        .svc-index-title {
          font-size: 0.8rem;
          color: var(--color-silver);
          font-weight: 500;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          letter-spacing: 0.02em;
          transition: color var(--transition-fast);
        }

        .svc-index-btn.active .svc-index-title {
          color: var(--color-gold-light);
        }

        .svc-index-cat {
          font-size: 0.7rem;
          color: var(--color-gray-muted);
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        .svc-index-arrow {
          color: var(--color-gray-muted);
          opacity: 0;
          transition: all var(--transition-fast);
          flex-shrink: 0;
        }

        .svc-index-btn.active .svc-index-arrow {
          opacity: 1;
          color: var(--color-gold);
        }

        /* Detail Panel */
        .svc-detail-panel {
          border-radius: var(--border-radius-md);
          padding: 3.5rem;
          animation: panel-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        @keyframes panel-in {
          from { opacity: 0; transform: translateX(12px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        @media (max-width: 768px) {
          .svc-detail-panel { padding: 2rem 1.5rem; }
        }

        .svc-detail-header {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 1rem;
        }

        .svc-detail-num {
          font-family: var(--font-serif-heading);
          font-size: 4rem;
          line-height: 1;
          letter-spacing: 0.05em;
          opacity: 0.5;
        }

        .svc-detail-cat {
          font-size: 0.85rem !important;
          margin-bottom: 0 !important;
          letter-spacing: 0.18em !important;
        }

        .svc-detail-title {
          font-size: 1.8rem;
          margin-bottom: 1.5rem;
          line-height: 1.3;
          color: var(--color-white);
          font-weight: 300;
          letter-spacing: 0.1em;
        }

        @media (max-width: 768px) {
          .svc-detail-title { font-size: 1.4rem; }
        }

        .svc-detail-lead {
          font-family: var(--font-serif-subheading);
          font-size: 1.15rem;
          color: var(--color-silver);
          line-height: 1.65;
          margin-bottom: 2.5rem;
          font-weight: 300;
          font-style: italic;
          border-left: 2px solid var(--color-gold);
          padding-left: 1.25rem;
        }

        .svc-detail-body {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          margin-bottom: 2.5rem;
        }

        @media (max-width: 768px) {
          .svc-detail-body {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        .svc-section-label {
          font-family: var(--font-serif-heading);
          font-size: 0.75rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--color-gold);
          margin-bottom: 1.25rem;
          font-weight: 400;
        }

        .svc-process-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .svc-process-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          font-size: 0.875rem;
          color: var(--color-gray-muted);
          line-height: 1.55;
          font-weight: 300;
        }

        .svc-process-dot {
          width: 4px;
          height: 4px;
          background-color: var(--color-gold);
          border-radius: 50%;
          margin-top: 0.45rem;
          flex-shrink: 0;
        }

        .svc-outcomes-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .svc-outcome-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          font-size: 0.875rem;
          color: var(--color-silver);
          line-height: 1.55;
          font-weight: 300;
        }

        .outcome-check {
          color: var(--color-gold-light);
          font-size: 0.85rem;
          margin-top: 0.1rem;
          flex-shrink: 0;
        }

        .svc-cta-btn {
          font-size: 0.8rem;
          padding: 0.85rem 2rem;
        }
      `}</style>
    </main>
  );
};
