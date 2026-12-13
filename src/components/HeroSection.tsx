import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { STUDIO_MEDIA } from '../data/studioData';
import {
  ARCHITECTURAL_EASE,
  EditorialTextReveal,
  KineticActionLabel,
  MagneticSurface,
} from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onStartProject: () => void;
}

export function HeroSection({ onStartProject }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-4%', '6%']);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.03, 1.0]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="bg-midnight-black py-16 lg:py-28 px-6 lg:px-12 border-b border-outline-variant"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Desktop Asymmetric Architectural Split + Mobile Stitch Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Desktop Editorial Column */}
          <MagneticSurface
            intensity="teal"
            className="hidden lg:flex lg:col-span-7 flex-col justify-between border border-outline-variant p-12 bg-midnight-black"
          >
            <div className="relative z-20 flex flex-col gap-6">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: ARCHITECTURAL_EASE }}
                className="font-label text-[12px] tracking-[1.6px] text-primary uppercase"
              >
                01 — ARCHITECTURAL WORLD
              </motion.span>

              <EditorialTextReveal
                as="h1"
                lines={['WE CREATE', 'WHAT COMES NEXT.']}
                delay={0.08}
                className="font-display text-[56px] xl:text-[72px] leading-[1.06] tracking-[-1.5px] font-medium text-ice-white uppercase text-balance"
              />
            </div>

            <div className="relative z-20 flex flex-col gap-8 pt-12 border-t border-outline-variant mt-12">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.18, ease: ARCHITECTURAL_EASE }}
                className="font-body text-[18px] leading-[28px] tracking-[0.1px] text-ice-silver max-w-xl text-pretty"
              >
                We design and develop digital experiences that help ambitious brands move forward.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.25, ease: ARCHITECTURAL_EASE }}
                className="flex flex-wrap items-center gap-4"
              >
                <motion.a
                  href="#work"
                  whileTap={{ scale: 0.985 }}
                  className="inline-flex items-center justify-center bg-primary text-on-primary px-8 py-4 rounded-none border border-primary font-label text-[14px] font-semibold tracking-[1.4px] uppercase hover:bg-ice-white hover:border-ice-white transition-colors duration-200"
                >
                  <KineticActionLabel
                    label="EXPLORE OUR WORK"
                    icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
                  />
                </motion.a>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.985 }}
                  onClick={onStartProject}
                  className="inline-flex items-center justify-center bg-transparent text-ice-white px-8 py-4 rounded-none border border-titanium font-label text-[14px] font-semibold tracking-[1.4px] uppercase hover:border-primary hover:text-primary transition-colors duration-200 cursor-pointer"
                >
                  <KineticActionLabel label="START A PROJECT" />
                </motion.button>
              </motion.div>
            </div>
          </MagneticSurface>

          {/* Desktop Right Sculpture Frame / Mobile Exact Stitch Composition */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative border border-outline-variant bg-midnight-black overflow-hidden h-full min-h-[340px] lg:min-h-[540px]">
              <motion.div style={{ y: imageY, scale: imageScale }} className="w-full h-full">
                <ResilientImage
                  src={STUDIO_MEDIA.heroSculpture}
                  alt="Suspended 3D liquid chrome and titanium sculpture inside a dark architectural hall"
                  className="w-full aspect-square lg:aspect-auto lg:h-full object-cover opacity-80"
                  label="LIQUID TITANIUM FORM"
                  loading="eager"
                />
              </motion.div>

              {/* Mobile Overlay Title (Exact Stitch Mobile Hero) */}
              <div className="lg:hidden absolute inset-0 bg-midnight-black/60 p-6 flex flex-col justify-between">
                <span className="font-label text-[12px] tracking-[1.6px] text-ice-silver uppercase">
                  01 — ARCHITECTURAL WORLD
                </span>
                <EditorialTextReveal
                  as="h1"
                  lines={['WE CREATE', 'WHAT COMES NEXT.']}
                  className="font-display text-[32px] leading-[38px] tracking-[-0.5px] font-medium text-ice-white uppercase text-balance"
                />
              </div>

              {/* Desktop Subtle Corner Coordinates */}
              <div className="hidden lg:flex absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-midnight-black/90 via-midnight-black/30 to-transparent items-end justify-between pointer-events-none">
                <span className="font-label text-[11px] tracking-[1.6px] text-ice-silver uppercase">
                  CREATIVE TECHNOLOGY STUDIO
                </span>
                <span className="font-label text-[11px] tracking-[1.6px] text-primary uppercase">
                  SPATIAL &amp; EDITORIAL
                </span>
              </div>
            </div>

            {/* Mobile Copy & Full-Width Stacked CTAs (Exact Stitch Mobile Hero) */}
            <div className="lg:hidden flex flex-col gap-6">
              <p className="font-body text-[16px] leading-[26px] tracking-[0.15px] text-ice-silver text-pretty">
                We design and develop digital experiences that help ambitious brands move forward.
              </p>

              <div className="flex flex-col gap-4">
                <a
                  href="#work"
                  className="w-full inline-flex items-center justify-center bg-primary text-on-primary px-8 py-4 rounded-none border border-primary font-label text-[14px] font-semibold tracking-[1.4px] uppercase"
                >
                  EXPLORE OUR WORK
                </a>

                <button
                  type="button"
                  onClick={onStartProject}
                  className="w-full inline-flex items-center justify-center bg-transparent text-ice-white px-8 py-4 rounded-none border border-titanium font-label text-[14px] font-semibold tracking-[1.4px] uppercase cursor-pointer"
                >
                  START A PROJECT
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
