import React from 'react';
import { 
  Building2, 
  Home, 
  FileText, 
  Coins, 
  LineChart, 
  FileCheck,
  ArrowRight
} from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  detailedDesc: string;
  icon: React.ReactNode;
  benefits: string[];
  features: string[];
}

interface ServicesProps {
  onSelectService: (service: ServiceItem) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  
  const servicesList: ServiceItem[] = [
    {
      id: 'compliance',
      title: 'Business Registration & Compliance',
      shortDesc: 'Complete corporate setup, legal licensing, and seamless regulatory alignment to launch your commercial venture with structural integrity.',
      detailedDesc: 'Opening a new enterprise or structuring an existing one requires navigating a complex grid of laws, municipal licenses, tax authorities, and legal framework selection. Royal Eminent manages the entire cycle of company formation, legal registration, corporate banking onboarding, and ongoing regulatory compliance, ensuring your business stands on concrete foundation.',
      icon: <Building2 size={24} />,
      benefits: [
        'Rapid incorporation with absolute compliance.',
        'Mitigated risk of operational fines or licensing delays.',
        'Proper corporate structuring aligned with tax efficiency.'
      ],
      features: [
        'Company Formation (LLC, Sole Proprietorship, Joint Venture, etc.)',
        'Commercial & Professional Licensing',
        'Corporate Bank Account Setup & Onboarding Guidance',
        'Regulatory Compliance Auditing & Annual Renewals Support'
      ]
    },
    {
      id: 'property',
      title: 'Property Management',
      shortDesc: 'Bespoke operational management, tenant oversight, lease compliance, and maintenance coordination to maximize asset yields.',
      detailedDesc: 'Real estate assets represent significant capital that demands flawless day-to-day administration to maintain value and generate high yields. Our Property Management service handles property marketing, tenant vetting, legally sound leasing contracts, rent collection, routine maintenance audits, and conflict resolution, giving property owners total peace of mind.',
      icon: <Home size={24} />,
      benefits: [
        'Optimized rental yields and reduced property vacancy rates.',
        'Vetted corporate and individual tenants to secure cash flow.',
        'Preserved asset valuation through proactive upkeep coordination.'
      ],
      features: [
        'Rigorous Tenant Screening & Placement',
        'Rent Collection, Financial Reporting & Yield Auditing',
        'Drafting & Management of Legally Fortified Leases',
        '24/7 Emergency Maintenance & Asset Upkeep Coordination'
      ]
    },
    {
      id: 'writeups',
      title: 'Business & Project Writeups',
      shortDesc: 'Elite-grade investor pitch decks, business plans, commercial proposals, and institutional documents structured for capitalization.',
      detailedDesc: 'Whether you are raising institutional venture capital, applying for bank financing, or bidding on high-value public tenders, your written word must be powerful, logical, and flawless. We compile market research, operational strategies, and financial projections into premium documentation designed to captivate decision-makers.',
      icon: <FileText size={24} />,
      benefits: [
        'Significantly higher success rates with investors and banks.',
        'Clear, articulate, and compelling corporate messaging.',
        'Meticulous market analysis and rigorous financial projections.'
      ],
      features: [
        'Investor-Grade Business Plans & Financial Modeling',
        'Commercial Proposals & High-Stakes RFP Bid Writeups',
        'Executive Pitch Decks & Pitch Decks Copywriting',
        'Feasibility Studies & Institutional Whitepapers'
      ]
    },
    {
      id: 'finance',
      title: 'Financial & Tax Consultancy',
      shortDesc: 'Strategic tax planning, bookkeeping compliance, bookkeeping review, and advanced financial modeling to optimize net earnings.',
      detailedDesc: 'Modern tax grids represent constant operational complexity. Royal Eminent provides elite financial advisory, analyzing your revenue streams, expense structures, and multi-jurisdictional activities to design legal tax mitigation strategies. We keep your accounts clean, compliant, and audit-proof.',
      icon: <Coins size={24} />,
      benefits: [
        'Legally minimized tax liabilities, maximizing corporate reserves.',
        'Clean, structured accounts prepared for tax audit readiness.',
        'Expert guidance on financial risk mitigation and budgeting.'
      ],
      features: [
        'Corporate Tax Planning & Regulatory Compliance',
        'Bespoke Bookkeeping Reviews & Auditing Alignment',
        'Cash Flow Analysis & Working Capital Optimization',
        'Financial Risk Assessment & Board Advisory Reports'
      ]
    },
    {
      id: 'investment',
      title: 'Investment Advisory',
      shortDesc: 'Bespoke strategic guidance, risk audits, market analysis, and wealth creation advisory to direct capital toward high yields.',
      detailedDesc: 'Capital preservation and compounding require objective, meticulous, and sophisticated analysis. We act as independent wealth advisors, reviewing venture proposals, capital deployment structures, real estate investments, and private equity deals to ensure your capital enters risk-calibrated, high-yielding portfolios.',
      icon: <LineChart size={24} />,
      benefits: [
        'Highly rigorous, unbiased vetting of capital placement opportunities.',
        'Diversified asset growth strategies aligned with risk profiles.',
        'Direct access to institutional-level financial insights.'
      ],
      features: [
        'Venture Capital & Private Equity Opportunity Auditing',
        'Real Estate Portfolio Structuring & Yield Analysis',
        'Capital Preservation & Compounding Strategies',
        'Independent Due Diligence on Mergers & Acquisitions'
      ]
    },
    {
      id: 'immigration',
      title: 'Immigration & Labour Consultancy',
      shortDesc: 'Corporate residency onboarding, visa processing, work permit filings, and labour compliance support for global talent.',
      detailedDesc: 'Relocating keys executives, establishing international branches, or hiring cross-border talent involves navigation of intricate national border controls and labour laws. Royal Eminent manages the visa pipeline, golden passport filings, corporate work permits, and labour disputes, ensuring seamless global mobility.',
      icon: <FileCheck size={24} />,
      benefits: [
        'Seamless global mobility for corporate leadership and personnel.',
        'Flawless compliance with national labor laws and union rules.',
        'Zero-hassle visa processing handled by regional immigration experts.'
      ],
      features: [
        'Executive Residency & Investor Visa Support (Golden Visas)',
        'Work Permit & Cross-Border Employment Visa Filings',
        'Corporate Labor Law Compliance Audits',
        'Residency and Citizenship Advisory Programs'
      ]
    }
  ];

  return (
    <section id="services" className="section services-section">
      {/* Visual Accents */}
      <div className="canvas-bg">
        <div className="services-glow" />
      </div>

      <div className="container">
        
        {/* Header Title */}
        <div className="services-header text-center reveal active">
          <span className="section-tagline">Corporate Services</span>
          <h2 className="section-title">Strategic Excellence in Action</h2>
          <p className="section-desc">
            We provide a comprehensive ecosystem of corporate administration and strategic advisory services. We handle the friction of complexity so you can command the trajectory of expansion.
          </p>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {servicesList.map((service, index) => (
            <div 
              key={service.id} 
              className="luxury-card service-card reveal active"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="service-icon-box">
                {service.icon}
              </div>
              
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-desc">{service.shortDesc}</p>
              
              <button 
                onClick={() => onSelectService(service)}
                className="btn-text service-action-btn"
              >
                Learn More <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        .services-section {
          background-color: var(--color-navy-medium);
          position: relative;
          z-index: 10;
        }

        .services-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 800px;
          height: 800px;
          background: radial-gradient(circle, rgba(169, 130, 68, 0.03) 0%, transparent 60%);
          pointer-events: none;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2.25rem;
          margin-top: 1rem;
        }

        @media (max-width: 991px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.75rem;
          }
        }

        @media (max-width: 768px) {
          .services-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }

        /* Card Customization */
        .service-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          height: 100%;
        }

        .service-icon-box {
          width: 52px;
          height: 52px;
          border-radius: var(--border-radius-sm);
          background: rgba(169, 130, 68, 0.08);
          border: 1px solid rgba(169, 130, 68, 0.2);
          color: var(--color-gold);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.75rem;
          transition: all var(--transition-medium);
        }

        .service-card:hover .service-icon-box {
          background: var(--color-gold);
          color: var(--color-white);
          border-color: var(--color-gold-light);
          box-shadow: 0 0 15px var(--color-gold-glow);
          transform: scale(1.05);
        }

        .service-card-title {
          font-size: 1.2rem;
          margin-bottom: 0.85rem;
          font-weight: 700;
          color: var(--color-white);
          line-height: 1.35;
          letter-spacing: 0.03em;
        }

        .service-card-desc {
          font-size: 0.88rem;
          color: var(--color-gray-muted);
          line-height: 1.6;
          margin-bottom: 2rem;
          flex-grow: 1;
        }

        .service-action-btn {
          margin-top: auto;
          font-size: 0.8rem;
        }
      `}</style>
    </section>
  );
};
