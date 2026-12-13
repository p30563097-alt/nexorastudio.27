import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { SERVICES } from '../data/studioData';
import {
  ARCHITECTURAL_EASE,
  EditorialTextReveal,
  KineticActionLabel,
  TACTILE_EASE,
} from './MotionPrimitives';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [hoveredNumber, setHoveredNumber] = useState<string>('03');
  const [expandedNumber, setExpandedNumber] = useState<string | null>(null);

  return (
    <section
      id="services"
      className="bg-midnight-black py-16 lg:py-28 px-6 lg:px-12 border-b border-outline-variant"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Header Column (Sticky on Desktop) */}
        <div className="lg:col-span-4 flex flex-col gap-3 pb-4 lg:pb-0 border-b lg:border-b-0 border-outline-variant lg:sticky lg:top-28 lg:self-start">
          <span className="font-label text-[12px] tracking-[1.6px] text-primary uppercase">
            03 — CREATIVE TECHNOLOGY
          </span>
          <EditorialTextReveal
            as="h2"
            lines={['WHAT WE BRING', 'INTO EXISTENCE.']}
            className="font-headline text-[28px] leading-[34px] tracking-[-0.3px] lg:text-[40px] lg:leading-[46px] lg:tracking-[-0.5px] font-medium text-ice-white uppercase text-balance"
          />
          <p className="hidden lg:block font-body text-[15px] leading-[24px] text-ice-silver mt-2 max-w-xs text-pretty">
            Five interconnected creative technology disciplines crafted for digital distinction.
          </p>
        </div>

        {/* Right Services Stack */}
        <div className="lg:col-span-8 flex flex-col">
          {SERVICES.map((service, idx) => {
            const isHighlighted = service.highlighted;
            const isActiveRail = hoveredNumber === service.number;
            const isExpanded = expandedNumber === service.number;

            return (
              <motion.article
                key={service.number}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: ARCHITECTURAL_EASE }}
                onMouseEnter={() => setHoveredNumber(service.number)}
                onFocus={() => setHoveredNumber(service.number)}
                className={
                  isHighlighted
                    ? 'relative p-6 lg:p-8 my-2 lg:my-3 bg-graphite-teal border border-outline-variant transition-colors duration-300'
                    : 'relative py-6 lg:py-8 lg:px-6 border-b border-outline-variant transition-colors duration-300 hover:bg-surface-container-low/60'
                }
              >
                {/* Motion Shared-Element Active Indicator Rail */}
                {isActiveRail && (
                  <motion.span
                    layoutId="service-active-rail"
                    transition={{ duration: 0.32, ease: TACTILE_EASE }}
                    aria-hidden="true"
                    className="hidden lg:block absolute left-0 top-0 bottom-0 w-[3px] bg-primary"
                  />
                )}

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex flex-col gap-2 max-w-xl">
                    <span
                      className={`font-label text-[12px] tracking-[1.6px] uppercase ${
                        isHighlighted ? 'text-ice-silver' : 'text-primary'
                      }`}
                    >
                      {service.tag}
                    </span>
                    <h3 className="font-headline text-[28px] leading-[34px] tracking-[-0.3px] lg:text-[34px] lg:leading-[40px] font-medium text-ice-white uppercase">
                      {service.title}
                    </h3>
                    <p
                      className={`font-body text-[14px] lg:text-[16px] leading-[22px] lg:leading-[26px] text-pretty ${
                        isHighlighted ? 'text-ice-white' : 'text-ice-silver'
                      }`}
                    >
                      {service.description}
                    </p>
                  </div>

                  <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3 pt-2 lg:pt-0 shrink-0">
                    <div className="hidden sm:flex flex-wrap lg:justify-end gap-x-3 gap-y-1">
                      {service.deliverables.map((item, i) => (
                        <span
                          key={item}
                          className="font-label text-[11px] tracking-[1.2px] text-ice-silver uppercase"
                        >
                          {item}
                          {i < service.deliverables.length - 1 ? ' ·' : ''}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedNumber((prev) =>
                            prev === service.number ? null : service.number
                          )
                        }
                        aria-expanded={isExpanded}
                        aria-label={`Toggle details for ${service.title}`}
                        className="sm:hidden inline-flex items-center gap-1 font-label text-[11px] tracking-[1.4px] text-ice-silver hover:text-ice-white uppercase cursor-pointer"
                      >
                        {isExpanded ? (
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>SCOPE</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectService(service.title)}
                        className={`inline-flex items-center font-label text-[11px] tracking-[1.6px] uppercase border-b pb-0.5 transition-colors cursor-pointer ${
                          isActiveRail
                            ? 'text-primary border-primary'
                            : 'text-ice-white border-outline-variant hover:text-primary hover:border-primary'
                        }`}
                      >
                        <KineticActionLabel
                          label="INQUIRE"
                          icon={<ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />}
                        />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Mobile Expandable Scope Drawer */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: TACTILE_EASE }}
                      className="sm:hidden overflow-hidden"
                    >
                      <div className="pt-4 mt-4 border-t border-outline-variant flex flex-wrap gap-2">
                        {service.deliverables.map((item) => (
                          <span
                            key={item}
                            className="px-2.5 py-1 bg-midnight-black/70 border border-outline-variant font-label text-[11px] tracking-[1.2px] text-ice-silver uppercase"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
