import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { PROCESS_STEPS } from '../data/studioData';
import {
  ARCHITECTURAL_EASE,
  EditorialTextReveal,
  MagneticSurface,
} from './MotionPrimitives';

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 60%'],
  });
  const trackScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="bg-graphite-teal py-16 lg:py-28 px-6 lg:px-12 border-b border-outline-variant"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col gap-10 lg:gap-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-outline-variant">
          <div className="flex flex-col gap-2">
            <span className="font-label text-[12px] tracking-[1.6px] text-ice-silver uppercase">
              05 — CINEMATIC PROCESS
            </span>
            <EditorialTextReveal
              as="h2"
              lines={['FROM VISION', 'TO EXPERIENCE.']}
              className="font-headline text-[30px] leading-[36px] tracking-[-0.4px] lg:text-[56px] lg:leading-[62px] lg:tracking-[-1px] font-medium text-ice-white uppercase"
            />
          </div>

          <span className="font-label text-[12px] tracking-[1.6px] text-ice-silver uppercase">
            FOUR-STAGE DISCIPLINE
          </span>
        </div>

        {/* Scroll-Linked Desktop Progression Track */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block w-full h-[1px] bg-outline-variant mb-0 overflow-hidden"
          >
            <motion.div
              style={{ scaleX: trackScale, transformOrigin: '0% 50%' }}
              className="h-full w-full bg-primary"
            />
          </div>

          {/* Mobile Left-Bordered Timeline (Exact Stitch) / Desktop 4-Column Architectural Grid */}
          <div className="border-l lg:border-l-0 border-outline-variant pl-6 lg:pl-0 grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-0">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: ARCHITECTURAL_EASE }}
                className="lg:border lg:border-t-0 lg:border-outline-variant lg:-ml-[1px] lg:first:ml-0 bg-graphite-teal hover:bg-surface-container-low/50 transition-colors duration-300"
              >
                <MagneticSurface
                  intensity="subtle"
                  className="h-full flex flex-col justify-between gap-6 lg:p-8"
                >
                  <div className="relative z-20 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-[12px] tracking-[1.6px] text-ice-white uppercase">
                        {step.title}
                      </span>
                      <span className="hidden lg:inline-block w-2 h-2 bg-primary" aria-hidden="true" />
                    </div>

                    <p className="font-body text-[14px] lg:text-[15px] leading-[22px] lg:leading-[25px] text-ice-silver text-pretty">
                      {step.description}
                    </p>
                  </div>

                  <span className="relative z-20 hidden lg:inline-block pt-4 border-t border-outline-variant font-label text-[11px] tracking-[1.5px] text-primary uppercase">
                    {step.focus}
                  </span>
                </MagneticSurface>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
