import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { STUDIO_MEDIA } from '../data/studioData';
import { ARCHITECTURAL_EASE, EditorialTextReveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-3%', '4%']);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-graphite-teal py-16 lg:py-28 px-6 lg:px-12 border-b border-outline-variant"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Manifesto Text Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: ARCHITECTURAL_EASE }}
          className="lg:col-span-6 flex flex-col gap-6 lg:gap-8"
        >
          <span className="font-label text-[12px] tracking-[1.6px] text-ice-silver uppercase">
            02 — EXPERIMENTAL MANIFESTO
          </span>

          <EditorialTextReveal
            as="h2"
            lines={['WE THINK BEYOND', 'THE DIGITAL ORDINARY.']}
            className="font-headline text-[30px] leading-[36px] tracking-[-0.4px] lg:text-[56px] lg:leading-[62px] lg:tracking-[-1px] font-medium text-ice-white uppercase text-balance"
          />

          {/* Mobile Craft Media Position (Matches Stitch Mobile) */}
          <div className="lg:hidden border border-outline-variant overflow-hidden bg-midnight-black">
            <ResilientImage
              src={STUDIO_MEDIA.aboutCraft}
              alt="Brushed titanium and dark slate architectural still life"
              className="w-full aspect-video object-cover"
              label="BRUSHED TITANIUM & SLATE"
            />
          </div>

          <p className="font-body text-[16px] lg:text-[18px] leading-[26px] lg:leading-[28px] tracking-[0.15px] text-ice-white text-pretty max-w-xl">
            Nexora Studio is a creative technology studio building exceptional digital experiences
            for ambitious brands—uniting luxury art direction, experimental layouts, and spatial
            engineering.
          </p>

          <div className="hidden lg:grid grid-cols-3 gap-6 pt-8 border-t border-outline-variant">
            {[
              { label: 'DIRECTION', value: 'Luxury Art Direction' },
              { label: 'SYSTEMS', value: 'Experimental Layouts' },
              { label: 'ARCHITECTURE', value: 'Spatial Engineering' },
            ].map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.12 + idx * 0.08, ease: ARCHITECTURAL_EASE }}
                className="flex flex-col gap-1"
              >
                <span className="font-label text-[11px] tracking-[1.6px] text-primary uppercase">
                  {item.label}
                </span>
                <span className="font-body text-[14px] text-ice-white">{item.value}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Desktop Craft Image Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.1, ease: ARCHITECTURAL_EASE }}
          className="hidden lg:block lg:col-span-6 border border-outline-variant overflow-hidden bg-midnight-black"
        >
          <motion.div style={{ y: imageY }}>
            <ResilientImage
              src={STUDIO_MEDIA.aboutCraft}
              alt="Brushed titanium and dark slate architectural still life"
              className="w-full aspect-[16/10] object-cover scale-105 hover:scale-[1.08] transition-transform duration-700"
              label="BRUSHED TITANIUM & SLATE"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
