import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { OpeningSection } from './components/OpeningSection';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WorkSection } from './components/WorkSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const PortalIntro3D = lazy(() => import('./components/PortalIntro3D'));

export default function App() {
  const [introActive, setIntroActive] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !prefersReduced;
  });

  const [inquiryOpen, setInquiryOpen] = useState(true);
  const [selectedService, setSelectedService] = useState('');

  useEffect(() => {
    if (introActive) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [introActive]);

  const handleStartProject = (serviceTitle?: string) => {
    if (serviceTitle) {
      setSelectedService(serviceTitle);
    }
    setInquiryOpen(true);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroActive(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-midnight-black text-ice-white font-body">
        {introActive && (
          <Suspense
            fallback={
              <div className="fixed inset-0 z-50 bg-midnight-black flex flex-col items-center justify-center">
                <span className="font-display text-4xl md:text-6xl text-ice-white tracking-[0.22em] uppercase">
                  NEXORA
                </span>
                <span className="font-label text-xs text-ice-silver tracking-[0.4em] uppercase mt-2">
                  STUDIO
                </span>
              </div>
            }
          >
            <PortalIntro3D
              mode="fullscreen"
              onComplete={() => setIntroActive(false)}
              onSkip={() => setIntroActive(false)}
            />
          </Suspense>
        )}

        <Header
          onStartProject={() => handleStartProject()}
          onReplayIntro={handleReplayIntro}
        />

        <main className="flex-1">
          <OpeningSection introActive={introActive} onReplayIntro={handleReplayIntro} />
          <HeroSection onStartProject={() => handleStartProject()} />
          <AboutSection />
          <ServicesSection onSelectService={(title) => handleStartProject(title)} />
          <WorkSection />
          <ProcessSection />
          <ContactSection
            inquiryOpen={inquiryOpen}
            selectedService={selectedService}
            onToggleInquiry={setInquiryOpen}
            onReplayIntro={handleReplayIntro}
          />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
