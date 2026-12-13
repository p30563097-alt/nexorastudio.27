import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Play, ArrowDown } from 'lucide-react';
import { STUDIO_MEDIA } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

const PortalIntro3D = lazy(() => import('./PortalIntro3D'));

interface OpeningSectionProps {
  introActive: boolean;
  onReplayIntro: () => void;
}

export function OpeningSection({ introActive, onReplayIntro }: OpeningSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? false);
      },
      { rootMargin: '150px 0px', threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldRenderLive3D = !introActive && inView;

  return (
    <section
      id="opening"
      ref={sectionRef}
      className="bg-midnight-black border-b border-outline-variant py-14 lg:py-20 px-6 lg:px-12"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col gap-6 lg:gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant pb-3">
          <span className="font-label text-[12px] tracking-[1.6px] text-ice-silver uppercase">
            00 — LIQUID CHROME PORTAL
          </span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2 font-label text-[12px] tracking-[1.6px] text-ice-white hover:text-primary uppercase transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>REPLAY 3D SEQUENCE</span>
            </button>
            <a
              href="#hero"
              className="inline-flex items-center gap-1.5 font-label text-[12px] tracking-[1.6px] text-primary hover:text-ice-white uppercase transition-colors"
            >
              <span>SKIP TO STUDIO</span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative w-full aspect-square sm:aspect-[16/9] lg:aspect-[21/9] border border-outline-variant bg-midnight-black overflow-hidden flex items-center justify-center">
          {shouldRenderLive3D ? (
            <Suspense
              fallback={
                <div className="relative w-full h-full">
                  <ResilientImage
                    src={STUDIO_MEDIA.portalPoster}
                    alt="Reflective liquid chrome architectural portal receding into infinite dark spatial depth"
                    className="w-full h-full object-cover portal-breath select-none opacity-85"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-midnight-black/45 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
                    <span className="font-display text-[32px] lg:text-[72px] leading-none text-ice-white tracking-[0.22em] uppercase">
                      NEXORA
                    </span>
                    <span className="font-label text-[12px] text-ice-silver tracking-[0.36em] uppercase mt-2">
                      STUDIO
                    </span>
                  </div>
                </div>
              }
            >
              <PortalIntro3D mode="embedded" />
            </Suspense>
          ) : (
            <div className="relative w-full h-full">
              <ResilientImage
                src={STUDIO_MEDIA.portalPoster}
                alt="Reflective liquid chrome architectural portal receding into infinite dark spatial depth"
                className="w-full h-full object-cover portal-breath select-none opacity-85"
                loading="eager"
              />
              <div className="absolute inset-0 bg-midnight-black/45 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
                <span className="font-display text-[32px] lg:text-[72px] leading-none text-ice-white tracking-[0.22em] uppercase">
                  NEXORA
                </span>
                <span className="font-label text-[12px] text-ice-silver tracking-[0.36em] uppercase mt-2">
                  STUDIO
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 pt-3 border-t border-outline-variant">
          <span className="font-label text-[11px] lg:text-[12px] tracking-[1.6px] text-ice-silver uppercase">
            01–03 · VOID &amp; PORTAL
          </span>
          <span className="font-label text-[11px] lg:text-[12px] tracking-[1.6px] text-ice-silver uppercase text-right">
            04–06 · REAL-TIME WEBGL
          </span>
        </div>
      </div>
    </section>
  );
}
