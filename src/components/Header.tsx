import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_LINKS } from '../data/studioData';
import { KineticActionLabel, ScrollHairlineProgress } from './MotionPrimitives';

interface HeaderProps {
  onStartProject: () => void;
  onReplayIntro: () => void;
}

export function Header({ onStartProject, onReplayIntro }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#hero');

  useEffect(() => {
    const ids = ['opening', 'hero', 'about', 'services', 'work', 'process', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setDrawerOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-midnight-black/95 border-b border-outline-variant backdrop-blur-sm">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-16 lg:h-[72px] flex items-center justify-between gap-4">
        <a
          href="#opening"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#opening');
          }}
          className="flex items-baseline gap-1.5 shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-primary"
        >
          <span className="font-display text-[20px] lg:text-[22px] leading-none text-ice-white tracking-[0.18em] uppercase">
            NEXORA
          </span>
          <span className="font-label text-[11px] tracking-[1.6px] text-ice-silver uppercase">
            STUDIO
          </span>
        </a>

        {/* Desktop Single-Row Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`relative py-1 font-label text-[12px] tracking-[1.6px] uppercase whitespace-nowrap transition-colors duration-200 ${
                  isActive ? 'text-ice-white' : 'text-ice-silver hover:text-ice-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-line"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-primary"
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={onReplayIntro}
            className="px-3.5 py-2 font-label text-[11px] tracking-[1.6px] uppercase text-ice-silver border border-outline-variant hover:border-titanium hover:text-ice-white transition-colors duration-200 cursor-pointer"
          >
            3D PORTAL
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={onStartProject}
            className="px-5 py-2.5 bg-primary text-on-primary border border-primary font-label text-[12px] font-semibold tracking-[1.4px] uppercase hover:bg-ice-white hover:border-ice-white transition-colors duration-200 cursor-pointer whitespace-nowrap"
          >
            <KineticActionLabel label="START A PROJECT" />
          </motion.button>
        </div>

        {/* Mobile Menu Toggle (44px target) */}
        <button
          id="mobile-menu-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={drawerOpen}
          onClick={() => setDrawerOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 bg-transparent text-ice-white border border-outline-variant rounded-none transition-colors duration-200 hover:border-primary hover:text-primary cursor-pointer"
        >
          {drawerOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Immersive Mobile Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-graphite-teal border-t border-outline-variant"
          >
            <div className="px-6 py-8 flex flex-col gap-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="flex items-center justify-between font-headline text-[26px] leading-[32px] text-ice-white uppercase border-b border-outline-variant pb-2.5 hover:text-primary transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="font-label text-[11px] tracking-[1.6px] text-ice-silver">
                    {link.index}
                  </span>
                </a>
              ))}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onStartProject();
                  }}
                  className="w-full font-label text-[13px] font-semibold tracking-[1.4px] bg-primary text-on-primary px-6 py-4 text-center uppercase cursor-pointer"
                >
                  START A PROJECT
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onReplayIntro();
                  }}
                  className="w-full font-label text-[13px] tracking-[1.4px] bg-midnight-black/60 text-ice-white border border-titanium px-6 py-4 text-center uppercase cursor-pointer"
                >
                  REPLAY 3D PORTAL
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      <ScrollHairlineProgress />
    </header>
  );
}
