import React, { useEffect, useRef } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

interface HeroProps {
  onNavigateToServices: () => void;
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigateToServices, onOpenBooking }) => {
  const headRef = useRef<HTMLHeadingElement>(null);

  // Subtle parallax on mouse move — only the light glow
  useEffect(() => {
    const glow = document.getElementById('hero-ambient-glow');
    const handleMouseMove = (e: MouseEvent) => {
      if (!glow) return;
      const x = (e.clientX / window.innerWidth) * 30 - 15;
      const y = (e.clientY / window.innerHeight) * 20 - 10;
      glow.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" className="hero-root">

      {/* ── Background Layer ── */}
      <div className="hero-bg-layer">
        {/* Large slow ambient glow */}
        <div id="hero-ambient-glow" className="hero-ambient-glow" />
        {/* Thin decorative grid lines */}
        <div className="hero-grid-veil">
          <span className="hgv-line hgv-v1" />
          <span className="hgv-line hgv-v2" />
          <span className="hgv-line hgv-h1" />
        </div>
        {/* Noise texture overlay */}
        <div className="hero-noise-overlay" />
      </div>

      {/* ── Far-left editorial vertical strip ── */}
      <div className="hero-side-strip">
        <span className="side-strip-text">ROYAL EMINENT — EST. MMXXI</span>
        <div className="side-strip-line" />
      </div>

      {/* ── Main Content ── */}
      <div className="hero-content-wrap container">

        {/* Left: Typography Column */}
        <div className="hero-text-col">

          {/* Eyebrow */}
          <div className="hero-eyebrow">
            <span className="eyebrow-dash" />
            <span className="eyebrow-label font-subheading">Premium Management Consultancy</span>
          </div>

          {/* Italic prelude */}
          <p className="hero-prelude font-subheading">
            The art of flawless stewardship.
          </p>

          {/* Main Headline */}
          <h1 className="hero-headline" ref={headRef}>
            <span className="hl-line hl-line-1">We Manage.</span>
            <span className="hl-line hl-line-2">You Focus.</span>
          </h1>

          {/* Divider */}
          <div className="hero-divider">
            <span className="divider-line" />
            <span className="divider-dot" />
          </div>

          {/* Body */}
          <p className="hero-body">
            Royal Eminent exists to shield founders, property owners, and
            private investors from operational friction — so your vision
            remains undistracted, your assets protected, and your growth
            permanently compounding.
          </p>

          {/* CTAs */}
          <div className="hero-ctas">
            <button onClick={onOpenBooking} className="hero-btn-primary">
              <span>Book Private Consultation</span>
              <ArrowRight size={14} />
            </button>
            <button onClick={onNavigateToServices} className="hero-btn-ghost">
              Explore Disciplines
            </button>
          </div>

          {/* Credential strip */}
          <div className="hero-credentials">
            <div className="cred-item">
              <span className="cred-num">100%</span>
              <span className="cred-label">Compliance Rate</span>
            </div>
            <span className="cred-sep" />
            <div className="cred-item">
              <span className="cred-num">NDA</span>
              <span className="cred-label">Every Engagement</span>
            </div>
            <span className="cred-sep" />
            <div className="cred-item">
              <span className="cred-num">6</span>
              <span className="cred-label">Core Disciplines</span>
            </div>
          </div>
        </div>

        {/* Right: Visual Column */}
        <div className="hero-visual-col">
          {/* Elegant monogram crest */}
          <div className="hero-crest-wrap">

            {/* Outermost thin ring */}
            <div className="crest-ring crest-ring-outer" />
            {/* Middle ring with dashes */}
            <div className="crest-ring crest-ring-mid" />

            {/* Logo centrepiece */}
            <div className="crest-logo-box">
              <img
                src="/eminent_logo_svg.svg"
                alt="Royal Eminent Crest"
                className="crest-logo-img"
                draggable={false}
              />
            </div>

            {/* Corner accent marks */}
            <span className="corner-mark cm-tl" />
            <span className="corner-mark cm-tr" />
            <span className="corner-mark cm-bl" />
            <span className="corner-mark cm-br" />

            {/* Orbiting label tags */}
            <div className="orbit-tag tag-top">Trusted Advisory</div>
            <div className="orbit-tag tag-bottom">Absolute Discretion</div>
          </div>
        </div>
      </div>

      {/* ── Scroll cue ── */}
      <button className="hero-scroll-cue" onClick={onNavigateToServices} aria-label="Scroll down">
        <span className="scroll-cue-label">Scroll to Explore</span>
        <ChevronDown size={16} className="scroll-cue-arrow" />
      </button>

      <style>{`
        /* ============================================================
           HERO ROOT
        ============================================================ */
        .hero-root {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          background-color: var(--color-navy-dark);
          overflow: hidden;
          padding: 9rem 0 6rem;
        }

        /* ── Background ── */
        .hero-bg-layer {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
        }

        .hero-ambient-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 900px;
          height: 700px;
          background: radial-gradient(
            ellipse at center,
            rgba(169, 130, 68, 0.07) 0%,
            rgba(169, 130, 68, 0.03) 40%,
            transparent 72%
          );
          transition: transform 2s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: transform;
        }

        .hero-grid-veil {
          position: absolute;
          inset: 0;
        }

        .hgv-line {
          position: absolute;
          background: rgba(169, 130, 68, 0.04);
        }

        .hgv-v1 { width: 1px; height: 100%; left: 28%; top: 0; }
        .hgv-v2 { width: 1px; height: 100%; right: 22%; top: 0; }
        .hgv-h1 { height: 1px; width: 100%; top: 62%; left: 0; }

        .hero-noise-overlay {
          position: absolute;
          inset: 0;
          opacity: 0.018;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          background-size: 200px 200px;
        }

        /* ── Side strip ── */
        .hero-side-strip {
          position: absolute;
          left: 2rem;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
          z-index: 5;
        }

        @media (max-width: 991px) {
          .hero-side-strip { display: none; }
        }

        .side-strip-text {
          font-family: var(--font-serif-heading);
          font-size: 0.55rem;
          letter-spacing: 0.25em;
          color: rgba(169, 130, 68, 0.35);
          writing-mode: vertical-rl;
          text-orientation: mixed;
          text-transform: uppercase;
          transform: rotate(180deg);
        }

        .side-strip-line {
          width: 1px;
          height: 80px;
          background: linear-gradient(to bottom, transparent, rgba(169,130,68,0.25), transparent);
        }

        /* ── Content wrap ── */
        .hero-content-wrap {
          position: relative;
          z-index: 10;
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 5rem;
          align-items: center;
        }

        @media (max-width: 991px) {
          .hero-content-wrap {
            grid-template-columns: 1fr;
            gap: 4rem;
            text-align: center;
          }
        }

        /* ── Text Column ── */
        .hero-text-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        @media (max-width: 991px) {
          .hero-text-col { align-items: center; }
        }

        /* Eyebrow */
        .hero-eyebrow {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.25rem;
          animation: fade-up-in 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both;
        }

        .eyebrow-dash {
          display: block;
          width: 28px;
          height: 1px;
          background: var(--color-gold);
          opacity: 0.6;
        }

        .eyebrow-label {
          font-size: 0.8rem;
          color: var(--color-gold);
          text-transform: uppercase;
          letter-spacing: 0.22em;
          font-style: italic;
        }

        /* Italic prelude */
        .hero-prelude {
          font-size: 1.75rem;
          color: rgba(212, 178, 111, 0.65);
          margin-bottom: 1.5rem;
          font-style: italic;
          font-weight: 300;
          letter-spacing: 0.03em;
          line-height: 1.2;
          animation: fade-up-in 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.25s both;
        }

        @media (max-width: 575px) {
          .hero-prelude { font-size: 1.35rem; }
        }

        /* Headline */
        .hero-headline {
          font-family: var(--font-serif-heading);
          font-weight: 300;
          font-size: 5.25rem;
          line-height: 1.08;
          letter-spacing: 0.04em;
          color: var(--color-white);
          text-transform: uppercase;
          display: flex;
          flex-direction: column;
          margin-bottom: 2rem;
        }

        @media (max-width: 1199px) {
          .hero-headline { font-size: 4.25rem; }
        }

        @media (max-width: 768px) {
          .hero-headline { font-size: 3.25rem; }
        }

        @media (max-width: 480px) {
          .hero-headline { font-size: 2.6rem; }
        }

        .hl-line {
          display: block;
          overflow: hidden;
        }

        .hl-line-1 {
          animation: headline-in 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
        }

        .hl-line-2 {
          color: var(--color-gold);
          animation: headline-in 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.48s both;
        }

        @keyframes headline-in {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* Divider */
        .hero-divider {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.75rem;
          animation: fade-up-in 1s cubic-bezier(0.16, 1, 0.3, 1) 0.65s both;
        }

        .divider-line {
          display: block;
          width: 48px;
          height: 1px;
          background: linear-gradient(to right, var(--color-gold), transparent);
        }

        .divider-dot {
          display: block;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--color-gold);
          opacity: 0.5;
        }

        /* Body text */
        .hero-body {
          font-family: var(--font-sans);
          font-size: 0.975rem;
          color: var(--color-gray-muted);
          line-height: 1.8;
          max-width: 480px;
          font-weight: 300;
          margin-bottom: 2.5rem;
          letter-spacing: 0.02em;
          animation: fade-up-in 1s cubic-bezier(0.16, 1, 0.3, 1) 0.75s both;
        }

        @media (max-width: 991px) {
          .hero-body { max-width: 600px; }
        }

        /* CTAs */
        .hero-ctas {
          display: flex;
          gap: 1.25rem;
          margin-bottom: 3rem;
          animation: fade-up-in 1s cubic-bezier(0.16, 1, 0.3, 1) 0.85s both;
        }

        @media (max-width: 480px) {
          .hero-ctas { flex-direction: column; width: 100%; }
        }

        .hero-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.9rem 2rem;
          background: linear-gradient(135deg, var(--color-gold-dark), var(--color-gold));
          color: var(--color-charcoal);
          font-family: var(--font-sans);
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          border: none;
          border-radius: 2px;
          cursor: pointer;
          transition: all var(--transition-medium);
          position: relative;
          overflow: hidden;
        }

        .hero-btn-primary::before {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(255,255,255,0.12);
          opacity: 0;
          transition: opacity var(--transition-fast);
        }

        .hero-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(169, 130, 68, 0.4);
        }

        .hero-btn-primary:hover::before { opacity: 1; }

        .hero-btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.9rem 2rem;
          background: transparent;
          color: var(--color-silver);
          font-family: var(--font-sans);
          font-size: 0.78rem;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          border: 1px solid rgba(169, 130, 68, 0.25);
          border-radius: 2px;
          cursor: pointer;
          transition: all var(--transition-medium);
        }

        .hero-btn-ghost:hover {
          border-color: var(--color-gold);
          color: var(--color-gold-light);
          transform: translateY(-2px);
          background: rgba(169, 130, 68, 0.04);
        }

        /* Credentials strip */
        .hero-credentials {
          display: flex;
          align-items: center;
          gap: 2rem;
          animation: fade-up-in 1s cubic-bezier(0.16, 1, 0.3, 1) 1s both;
        }

        @media (max-width: 480px) {
          .hero-credentials { gap: 1.25rem; }
        }

        .cred-item {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }

        .cred-num {
          font-family: var(--font-serif-heading);
          font-size: 1.35rem;
          font-weight: 300;
          color: var(--color-white);
          letter-spacing: 0.06em;
        }

        .cred-label {
          font-size: 0.65rem;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          color: var(--color-gray-muted);
          font-weight: 400;
        }

        .cred-sep {
          display: block;
          width: 1px;
          height: 36px;
          background: rgba(169, 130, 68, 0.18);
        }

        /* ── Visual Column ── */
        .hero-visual-col {
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fade-up-in 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.5s both;
        }

        @media (max-width: 991px) {
          .hero-visual-col { order: -1; }
        }

        /* Crest wrapper */
        .hero-crest-wrap {
          position: relative;
          width: 360px;
          height: 360px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        @media (max-width: 991px) {
          .hero-crest-wrap { width: 280px; height: 280px; }
        }

        @media (max-width: 480px) {
          .hero-crest-wrap { width: 220px; height: 220px; }
        }

        /* Rings */
        .crest-ring {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }

        .crest-ring-outer {
          inset: 0;
          border: 1px solid rgba(169, 130, 68, 0.12);
          animation: slow-spin 60s linear infinite;
        }

        .crest-ring-mid {
          inset: 14%;
          border: 1px dashed rgba(169, 130, 68, 0.1);
          animation: slow-spin 40s linear infinite reverse;
        }

        @keyframes slow-spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }

        /* Logo centrepiece */
        .crest-logo-box {
          position: relative;
          z-index: 5;
          width: 52%;
          aspect-ratio: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(circle, rgba(169,130,68,0.06) 0%, transparent 70%);
          border-radius: 50%;
          animation: logo-breathe 8s ease-in-out infinite;
        }

        @keyframes logo-breathe {
          0%, 100% { transform: scale(1); filter: drop-shadow(0 0 12px rgba(169,130,68,0.18)); }
          50%       { transform: scale(1.03); filter: drop-shadow(0 0 28px rgba(169,130,68,0.32)); }
        }

        .crest-logo-img {
          width: 100%;
          height: auto;
          object-fit: contain;
          user-select: none;
        }

        /* Corner accent marks */
        .corner-mark {
          position: absolute;
          width: 14px;
          height: 14px;
          pointer-events: none;
        }

        .cm-tl { top: 6%; left: 6%;  border-top: 1px solid rgba(169,130,68,0.35); border-left: 1px solid rgba(169,130,68,0.35); }
        .cm-tr { top: 6%; right: 6%; border-top: 1px solid rgba(169,130,68,0.35); border-right: 1px solid rgba(169,130,68,0.35); }
        .cm-bl { bottom: 6%; left: 6%;  border-bottom: 1px solid rgba(169,130,68,0.35); border-left: 1px solid rgba(169,130,68,0.35); }
        .cm-br { bottom: 6%; right: 6%; border-bottom: 1px solid rgba(169,130,68,0.35); border-right: 1px solid rgba(169,130,68,0.35); }

        /* Orbit tags */
        .orbit-tag {
          position: absolute;
          font-family: var(--font-sans);
          font-size: 0.6rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(169, 130, 68, 0.5);
          white-space: nowrap;
          pointer-events: none;
        }

        .tag-top    { top: -4%; left: 50%; transform: translateX(-50%); }
        .tag-bottom { bottom: -4%; left: 50%; transform: translateX(-50%); }

        /* ── Scroll cue ── */
        .hero-scroll-cue {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          background: none;
          border: none;
          cursor: pointer;
          color: inherit;
          z-index: 10;
          opacity: 0.45;
          transition: opacity var(--transition-medium);
          animation: fade-up-in 1s cubic-bezier(0.16, 1, 0.3, 1) 1.5s both;
        }

        .hero-scroll-cue:hover { opacity: 0.9; }

        .scroll-cue-label {
          font-family: var(--font-sans);
          font-size: 0.62rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--color-silver);
        }

        .scroll-cue-arrow {
          color: var(--color-gold);
          animation: nudge-down 2.4s ease-in-out infinite;
        }

        @keyframes nudge-down {
          0%, 100% { transform: translateY(0); }
          55%       { transform: translateY(5px); }
        }

        /* ── Shared entrance animation ── */
        @keyframes fade-up-in {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};
