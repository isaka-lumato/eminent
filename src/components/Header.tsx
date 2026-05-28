import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export type PageId = 'home' | 'about' | 'services' | 'booking';

interface HeaderProps {
  currentPage: PageId;
  onNavigatePage: (page: PageId) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenBooking: () => void;
}

const navItems: { label: string; action: () => void }[] = [];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigatePage,
  onNavigateSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on page change
  useEffect(() => setIsMobileOpen(false), [currentPage]);

  const links: { label: string; pageId?: PageId; sectionId?: string }[] = [
    { label: 'Home',         pageId: 'home' },
    { label: 'About Us',     pageId: 'about' },
    { label: 'Services',     pageId: 'services' },
    { label: 'Testimonials', sectionId: 'testimonials' },
    { label: 'Contact',      sectionId: 'contact' },
  ];

  const handleLinkClick = (link: typeof links[0]) => {
    setIsMobileOpen(false);
    if (link.pageId) {
      onNavigatePage(link.pageId);
    } else if (link.sectionId) {
      if (currentPage !== 'home') {
        // Navigate home first, then scroll
        onNavigatePage('home');
        setTimeout(() => onNavigateSection(link.sectionId!), 200);
      } else {
        onNavigateSection(link.sectionId!);
      }
    }
  };

  const isLinkActive = (link: typeof links[0]) => {
    if (link.pageId) return currentPage === link.pageId;
    return false;
  };

  return (
    <>
      <header className={`hdr ${isScrolled ? 'hdr--scrolled' : ''}`}>
        <div className="container hdr-inner">

          {/* Logo */}
          <button
            className="hdr-logo-btn"
            onClick={() => onNavigatePage('home')}
            aria-label="Royal Eminent Home"
          >
            <img
              src="/eminent_logo_svg.svg"
              alt="Royal Eminent"
              className="hdr-logo-img"
            />
          </button>

          {/* Desktop nav */}
          <nav className="hdr-desktop-nav" aria-label="Main Navigation">
            <ul className="hdr-nav-list">
              {links.map(link => (
                <li key={link.label}>
                  <button
                    className={`hdr-nav-link ${isLinkActive(link) ? 'hdr-nav-link--active' : ''}`}
                    onClick={() => handleLinkClick(link)}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Book CTA */}
          <button
            className="hdr-cta-btn"
            onClick={() => onNavigatePage('booking')}
          >
            Book Consultation
          </button>

          {/* Mobile toggle */}
          <button
            className="hdr-mobile-toggle"
            onClick={() => setIsMobileOpen(v => !v)}
            aria-label="Toggle navigation"
          >
            {isMobileOpen
              ? <X size={22} className="text-gold" />
              : <Menu size={22} className="text-gold" />
            }
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={`hdr-overlay ${isMobileOpen ? 'hdr-overlay--open' : ''}`}
        onClick={() => setIsMobileOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile sidebar */}
      <div className={`hdr-sidebar ${isMobileOpen ? 'hdr-sidebar--open' : ''}`}>
        <div className="hdr-sidebar-head">
          <img src="/eminent_logo_svg.svg" alt="Royal Eminent" className="hdr-sidebar-logo" />
          <button onClick={() => setIsMobileOpen(false)} aria-label="Close menu">
            <X size={20} className="text-gold" />
          </button>
        </div>

        <nav className="hdr-sidebar-nav">
          <ul className="hdr-sidebar-list">
            {links.map(link => (
              <li key={link.label}>
                <button
                  className={`hdr-sidebar-link ${isLinkActive(link) ? 'hdr-sidebar-link--active' : ''}`}
                  onClick={() => handleLinkClick(link)}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <button
            className="hdr-sidebar-cta"
            onClick={() => { setIsMobileOpen(false); onNavigatePage('booking'); }}
          >
            Book Consultation
          </button>

          <p className="hdr-sidebar-tagline font-subheading">We Manage. You Focus.</p>
        </nav>
      </div>

      <style>{`
        /* ── Base ── */
        .hdr {
          position: fixed;
          top: 0; left: 0;
          width: 100%;
          z-index: 1000;
          padding: 1.4rem 0;
          transition: padding var(--transition-medium), background var(--transition-medium), border-color var(--transition-medium), box-shadow var(--transition-medium);
          border-bottom: 1px solid transparent;
        }

        .hdr--scrolled {
          padding: 0.8rem 0;
          background: rgba(6, 11, 19, 0.88);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border-bottom-color: rgba(169, 130, 68, 0.1);
          box-shadow: 0 4px 40px rgba(0,0,0,0.5);
        }

        .hdr-inner {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        /* Logo */
        .hdr-logo-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          display: flex;
          align-items: center;
          height: 40px;
          flex-shrink: 0;
        }

        .hdr-logo-img {
          height: 100%;
          max-height: 40px;
          object-fit: contain;
          transition: filter var(--transition-medium);
        }

        .hdr-logo-btn:hover .hdr-logo-img {
          filter: drop-shadow(0 0 8px rgba(169,130,68,0.5));
        }

        /* Desktop nav */
        .hdr-desktop-nav { flex: 1; }

        .hdr-nav-list {
          display: flex;
          list-style: none;
          gap: 2.25rem;
          justify-content: center;
        }

        .hdr-nav-link {
          font-family: var(--font-sans);
          font-size: 0.72rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(241, 245, 249, 0.6);
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.4rem 0;
          position: relative;
          transition: color var(--transition-fast);
        }

        .hdr-nav-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 100%;
          height: 1px;
          background: var(--color-gold);
          transform: scaleX(0);
          transform-origin: right;
          transition: transform var(--transition-medium);
        }

        .hdr-nav-link:hover {
          color: var(--color-gold-light);
        }

        .hdr-nav-link:hover::after {
          transform: scaleX(1);
          transform-origin: left;
        }

        .hdr-nav-link--active {
          color: var(--color-gold);
        }

        .hdr-nav-link--active::after {
          transform: scaleX(1);
        }

        /* CTA */
        .hdr-cta-btn {
          flex-shrink: 0;
          font-family: var(--font-sans);
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--color-charcoal);
          background: linear-gradient(135deg, var(--color-gold-dark), var(--color-gold));
          border: none;
          border-radius: 2px;
          padding: 0.6rem 1.4rem;
          cursor: pointer;
          transition: all var(--transition-medium);
          white-space: nowrap;
        }

        .hdr-cta-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(169,130,68,0.4);
        }

        /* Mobile toggle — hidden on desktop */
        .hdr-mobile-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.25rem;
          margin-left: auto;
        }

        @media (max-width: 991px) {
          .hdr-desktop-nav,
          .hdr-cta-btn { display: none; }
          .hdr-mobile-toggle { display: block; }
        }

        /* ── Mobile overlay ── */
        .hdr-overlay {
          position: fixed;
          inset: 0;
          background: rgba(2,6,12,0.65);
          backdrop-filter: blur(6px);
          z-index: 1001;
          opacity: 0;
          pointer-events: none;
          transition: opacity var(--transition-medium);
        }

        .hdr-overlay--open {
          opacity: 1;
          pointer-events: auto;
        }

        /* ── Mobile sidebar ── */
        .hdr-sidebar {
          position: fixed;
          top: 0; right: 0;
          width: 300px;
          height: 100%;
          background: var(--color-navy-medium);
          border-left: 1px solid rgba(169,130,68,0.1);
          box-shadow: -12px 0 40px rgba(0,0,0,0.5);
          z-index: 1002;
          display: flex;
          flex-direction: column;
          transform: translateX(100%);
          transition: transform var(--transition-slow);
          overflow-y: auto;
        }

        .hdr-sidebar--open {
          transform: translateX(0);
        }

        .hdr-sidebar-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.75rem 1.5rem 1.5rem;
          border-bottom: 1px solid rgba(169,130,68,0.08);
        }

        .hdr-sidebar-logo { height: 32px; }

        .hdr-sidebar-nav {
          flex: 1;
          display: flex;
          flex-direction: column;
          padding: 2rem 1.5rem;
        }

        .hdr-sidebar-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0;
          margin-bottom: 2.5rem;
        }

        .hdr-sidebar-link {
          width: 100%;
          text-align: left;
          font-family: var(--font-sans);
          font-size: 0.78rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(241,245,249,0.6);
          background: none;
          border: none;
          border-bottom: 1px solid rgba(169,130,68,0.05);
          cursor: pointer;
          padding: 1rem 0;
          transition: color var(--transition-fast);
        }

        .hdr-sidebar-link:hover { color: var(--color-gold-light); }

        .hdr-sidebar-link--active {
          color: var(--color-gold);
        }

        .hdr-sidebar-cta {
          width: 100%;
          font-family: var(--font-sans);
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--color-charcoal);
          background: linear-gradient(135deg, var(--color-gold-dark), var(--color-gold));
          border: none;
          border-radius: 2px;
          padding: 0.85rem 1.5rem;
          cursor: pointer;
          transition: all var(--transition-medium);
          margin-bottom: 2rem;
        }

        .hdr-sidebar-cta:hover {
          box-shadow: 0 6px 20px rgba(169,130,68,0.35);
        }

        .hdr-sidebar-tagline {
          font-size: 1rem;
          color: rgba(169,130,68,0.35);
          text-align: center;
          margin-top: auto;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(169,130,68,0.05);
        }
      `}</style>
    </>
  );
};
