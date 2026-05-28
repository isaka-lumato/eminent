import React, { useState, useEffect, useRef } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
  title: string;
  company: string;
  rating: number;
}

export const Testimonials: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const testimonials: Testimonial[] = [
    {
      quote: "Royal Eminent has completely rewritten our operational blueprint. Their compliance setup saved us months of legal overhead, and the investment due diligence they provided prevented a highly critical misallocation of corporate capital. An invaluable ally.",
      author: "Marcus Vance",
      title: "Managing Director",
      company: "Vance Capital Partners",
      rating: 5
    },
    {
      quote: "As a property developer managing multi-tenant office parks, finding a property administrator who shares our standard of luxury and meticulous detail was almost impossible—until we engaged Royal Eminent. Exceptional occupancy yields and total tenant satisfaction.",
      author: "Helena Rostova",
      title: "Principal Developer",
      company: "Aethel Property Group",
      rating: 5
    },
    {
      quote: "The business prospectus and financial writeup Royal Eminent drafted for our Series B expansion was absolute masterwork. Institutional investors explicitly commented on the clarity, depth, and sheer precision of our documentation. We closed the round early.",
      author: "Kenji Tanaka",
      title: "Chief Executive Officer",
      company: "Sora Robotics Inc.",
      rating: 5
    },
    {
      quote: "Immigration compliance for foreign executives is a legal minefield. Royal Eminent handled the work permit pipelines and residency compliance with absolute precision. Their discretion and deep connections made executive relocation frictionless.",
      author: "Clara Dupont",
      title: "VP of People Operations",
      company: "Apex Global Solutions",
      rating: 5
    }
  ];

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % testimonials.length);
    }, 6000); // auto slide every 6s
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
    resetTimer();
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % testimonials.length);
    resetTimer();
  };

  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="container">
        
        {/* Title */}
        <div className="testimonials-header text-center reveal active">
          <span className="section-tagline">Client Testimonials</span>
          <h2 className="section-title">Endorsed by Industry Leaders</h2>
          <p className="section-desc">
            Discover how corporate founders, real estate groups, and private equity leaders navigate complex operational landscapes using our bespoke strategic guidance.
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="testimonials-slider-container reveal active">
          
          {/* Big Glass Card */}
          <div className="testimonial-card-outer glass-container">
            
            {/* Quote Graphic Accent */}
            <div className="quote-icon-bg">
              <Quote size={120} />
            </div>

            {/* Testimonial Active Slide */}
            <div className="testimonial-active-slide">
              <div className="rating-box">
                {[...Array(testimonials[activeIdx].rating)].map((_, i) => (
                  <Star key={i} size={14} className="star-icon" fill="#a98244" stroke="#a98244" />
                ))}
              </div>

              <p className="testimonial-quote font-subheading">
                “{testimonials[activeIdx].quote}”
              </p>

              <div className="testimonial-author-box">
                <span className="author-name">{testimonials[activeIdx].author}</span>
                <span className="author-meta">
                  {testimonials[activeIdx].title} <span className="author-meta-divider">|</span> <strong className="text-gold">{testimonials[activeIdx].company}</strong>
                </span>
              </div>
            </div>

            {/* Slide Indicators */}
            <div className="slider-controls">
              <button onClick={handlePrev} className="slider-nav-btn" aria-label="Previous slide">
                <ChevronLeft size={20} />
              </button>
              
              <div className="slider-dots">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveIdx(idx);
                      resetTimer();
                    }}
                    className={`slider-dot-btn ${activeIdx === idx ? 'active' : ''}`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              <button onClick={handleNext} className="slider-nav-btn" aria-label="Next slide">
                <ChevronRight size={20} />
              </button>
            </div>

          </div>

        </div>

      </div>

      <style>{`
        .testimonials-section {
          background-color: var(--color-navy-dark);
          position: relative;
          z-index: 10;
          overflow: hidden;
        }

        .testimonials-slider-container {
          max-width: 900px;
          margin: 0 auto;
        }

        .testimonial-card-outer {
          position: relative;
          padding: 4.5rem 5rem 3.5rem 5rem;
          border-radius: var(--border-radius-lg);
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          min-height: 400px;
          justify-content: space-between;
        }

        @media (max-width: 768px) {
          .testimonial-card-outer {
            padding: 3rem 2rem 2.5rem 2rem;
            min-height: 480px;
          }
        }

        /* Large quote icon in backdrop */
        .quote-icon-bg {
          position: absolute;
          top: 2rem;
          left: 4rem;
          color: rgba(169, 130, 68, 0.04);
          pointer-events: none;
          z-index: 0;
        }

        @media (max-width: 768px) {
          .quote-icon-bg {
            left: 2rem;
            top: 1.5rem;
          }
        }

        .testimonial-active-slide {
          position: relative;
          z-index: 1;
          animation: fade-in-slide 0.5s ease-out;
          display: flex;
          flex-direction: column;
          align-items: center;
          flex-grow: 1;
          justify-content: center;
        }

        @keyframes fade-in-slide {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .rating-box {
          display: flex;
          gap: 0.35rem;
          margin-bottom: 1.5rem;
        }

        .star-icon {
          animation: pulse-ring 2s infinite alternate;
        }

        .testimonial-quote {
          font-size: 1.5rem;
          line-height: 1.6;
          color: var(--color-silver);
          margin-bottom: 2.25rem;
          max-width: 750px;
          font-weight: 300;
        }

        @media (max-width: 768px) {
          .testimonial-quote {
            font-size: 1.15rem;
            margin-bottom: 1.5rem;
          }
        }

        .testimonial-author-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
        }

        .author-name {
          font-family: var(--font-serif-heading);
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--color-white);
          letter-spacing: 0.05em;
        }

        .author-meta {
          font-size: 0.8rem;
          color: var(--color-gray-muted);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .author-meta-divider {
          margin: 0 0.5rem;
          color: rgba(169, 130, 68, 0.2);
        }

        /* Controls dots & buttons */
        .slider-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          border-top: 1px solid rgba(169, 130, 68, 0.08);
          padding-top: 1.75rem;
          margin-top: 2.5rem;
          z-index: 1;
        }

        .slider-nav-btn {
          width: 38px;
          height: 38px;
          border-radius: var(--border-radius-full);
          border: 1px solid rgba(169, 130, 68, 0.15);
          color: var(--color-gray-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-medium);
        }

        .slider-nav-btn:hover {
          border-color: var(--color-gold);
          color: var(--color-gold-light);
          background: rgba(169, 130, 68, 0.05);
        }

        .slider-dots {
          display: flex;
          gap: 0.65rem;
        }

        .slider-dot-btn {
          width: 8px;
          height: 8px;
          border-radius: var(--border-radius-full);
          background-color: rgba(169, 130, 68, 0.2);
          transition: all var(--transition-medium);
        }

        .slider-dot-btn.active {
          width: 24px;
          background-color: var(--color-gold);
          box-shadow: 0 0 8px var(--color-gold-glow);
        }
      `}</style>
    </section>
  );
};
