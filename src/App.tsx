import { useState, useEffect, useRef, useCallback } from 'react';
import { Header } from './components/Header';
import type { PageId } from './components/Header';
import { Footer } from './components/Footer';
import { ServiceDrawer } from './components/ServiceDrawer';
import type { ServiceItem } from './components/Services';

// Pages
import { Home } from './pages/Home';
import { AboutPage } from './pages/AboutPage';
import { ServicePage } from './pages/ServicePage';
import { BookingPage } from './pages/BookingPage';

function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const pendingPageRef = useRef<PageId | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // ── Page navigation with cross-fade transition ──
  const navigateTo = useCallback((page: PageId) => {
    if (page === currentPage) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    pendingPageRef.current = page;
    setIsTransitioning(true);

    setTimeout(() => {
      setCurrentPage(pendingPageRef.current!);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      setTimeout(() => setIsTransitioning(false), 50);
    }, 320);
  }, [currentPage]);

  // ── Section scroll (home-page anchor links) ──
  const navigateToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const top = el.offsetTop - 85;
    window.scrollTo({ top, behavior: 'smooth' });
  }, []);

  // ── Services page shortcut ──
  const goToServices = useCallback(() => navigateTo('services'), [navigateTo]);

  // ── Scroll progress indicator ──
  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ── Scroll-reveal IntersectionObserver — re-runs on page change ──
  useEffect(() => {
    if (observerRef.current) observerRef.current.disconnect();

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('active');
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    observerRef.current = io;

    // Small delay so the DOM has rendered the new page
    const tid = setTimeout(() => {
      document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    }, 100);

    return () => {
      clearTimeout(tid);
      io.disconnect();
    };
  }, [currentPage]);

  const handleServiceSelect = (svc: ServiceItem) => {
    setSelectedService(svc);
  };

  const handleBookFromDrawer = (serviceId: string) => {
    setSelectedService(null);
    // We go to the booking page; the service id is just context here
    console.info('booking initiated for:', serviceId);
    navigateTo('booking');
  };

  return (
    <>
      {/* ── Gold thread scroll progress ── */}
      <div
        className="gold-thread"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* ── Floating WhatsApp bubble ── */}
      <a
        href="https://wa.me/18005553646?text=Hello%20Royal%20Eminent%2C%20I%20would%20like%20to%20arrange%20a%20private%20strategic%20briefing."
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-bubble"
        aria-label="Chat with Royal Eminent on WhatsApp"
      >
        <span className="whatsapp-glow" />
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.528 2.022 14.07 1 11.52 1c-5.442 0-9.87 4.372-9.874 9.802-.001 1.73.473 3.41 1.37 4.908l-.94 3.43 3.571-.926z" />
        </svg>
      </a>

      {/* ── Header ── */}
      <Header
        currentPage={currentPage}
        onNavigatePage={navigateTo}
        onNavigateSection={navigateToSection}
        onOpenBooking={() => navigateTo('booking')}
      />

      {/* ── Page cross-fade wrapper ── */}
      <div className={`page-stage ${isTransitioning ? 'page-stage--out' : 'page-stage--in'}`}>

        {currentPage === 'home' && (
          <Home
            onNavigateToServices={goToServices}
            onOpenBooking={() => navigateTo('booking')}
            onSelectService={handleServiceSelect}
          />
        )}

        {currentPage === 'about' && <AboutPage />}

        {currentPage === 'services' && (
          <ServicePage onOpenBooking={() => navigateTo('booking')} />
        )}

        {currentPage === 'booking' && <BookingPage />}
      </div>

      {/* ── Footer ── */}
      <Footer
        currentPage={currentPage}
        onNavigatePage={navigateTo}
        onNavigateSection={navigateToSection}
      />

      {/* ── Service detail drawer (home page) ── */}
      <ServiceDrawer
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBook={handleBookFromDrawer}
      />

      <style>{`
        .page-stage {
          will-change: opacity, transform;
          transition: opacity 0.32s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .page-stage--out {
          opacity: 0;
          transform: translateY(8px);
          pointer-events: none;
        }
        .page-stage--in {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </>
  );
}

export default App;
