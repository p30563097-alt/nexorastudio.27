import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { PORTFOLIO_PROJECTS, ProjectItem } from '../data/studioData';
import {
  ARCHITECTURAL_EASE,
  EditorialTextReveal,
  KineticActionLabel,
  MagneticSurface,
  TACTILE_EASE,
} from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

export function WorkSection() {
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!previewProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewProject]);

  const featured = PORTFOLIO_PROJECTS[0];
  const secondary = PORTFOLIO_PROJECTS.slice(1);

  return (
    <section
      id="work"
      className="bg-midnight-black py-16 lg:py-28 px-6 lg:px-12 border-b border-outline-variant"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col gap-10 lg:gap-14">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-outline-variant">
          <div className="flex flex-col gap-2">
            <span className="font-label text-[12px] tracking-[1.6px] text-primary uppercase">
              04 — SELECTED WORK
            </span>
            <EditorialTextReveal
              as="h2"
              lines={['SELECTED WORK.']}
              className="font-headline text-[30px] leading-[36px] tracking-[-0.4px] lg:text-[56px] lg:leading-[62px] lg:tracking-[-1px] font-medium text-ice-white uppercase"
            />
          </div>

          <span className="font-label text-[12px] tracking-[1.6px] text-ice-silver uppercase">
            03 LIVE PRODUCTION DEMOS
          </span>
        </div>

        {/* Desktop Asymmetric Showcase + Stitch Mobile Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Project 01 — VELORA (Featured Wide Architectural Row on Desktop) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: ARCHITECTURAL_EASE }}
            className={`lg:col-span-12 border border-outline-variant ${featured.surfaceClass} group overflow-hidden`}
          >
            <MagneticSurface
              intensity="teal"
              className="grid grid-cols-1 lg:grid-cols-12 h-full"
            >
              <div className="lg:col-span-7 relative overflow-hidden bg-midnight-black border-b lg:border-b-0 lg:border-r border-outline-variant">
                <a
                  href={featured.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${featured.name} live website`}
                  className="block w-full h-full"
                >
                  <ResilientImage
                    src={featured.image}
                    fallbackSrc={featured.fallbackImage}
                    alt={`${featured.name} live ${featured.category.toLowerCase()} screenshot`}
                    className="w-full aspect-video lg:aspect-[16/10] object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </a>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setPreviewProject(featured)}
                  aria-label={`Inspect ${featured.name} screenshot`}
                  className="hidden sm:inline-flex items-center gap-1.5 absolute bottom-4 right-4 z-20 px-3 py-2 bg-midnight-black/85 text-ice-white border border-outline-variant hover:border-primary hover:text-primary transition-colors font-label text-[11px] tracking-[1.4px] uppercase cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>EXPAND</span>
                </motion.button>
              </div>

              <div className="relative z-20 lg:col-span-5 p-6 lg:p-10 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center px-3 py-1.5 ${featured.badgeBgClass} border border-outline-variant text-ice-white uppercase font-label text-[11px] tracking-[1.6px]`}
                    >
                      {featured.category}
                    </span>
                    <span className="font-label text-[12px] tracking-[1.6px] text-ice-silver uppercase">
                      {featured.number}
                    </span>
                  </div>

                  <h3 className="font-headline text-[28px] leading-[34px] lg:text-[40px] lg:leading-[46px] font-medium text-ice-white uppercase">
                    {featured.name}
                  </h3>

                  <p
                    className={`font-body text-[14px] lg:text-[16px] leading-[22px] lg:leading-[26px] ${featured.textColorClass} text-pretty`}
                  >
                    {featured.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant">
                  <a
                    href={featured.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center font-label text-[12px] tracking-[1.6px] uppercase border-b pb-1 transition-colors ${featured.linkAccentClass}`}
                  >
                    <KineticActionLabel
                      label="VIEW LIVE PROJECT"
                      icon={<ArrowUpRight className="w-4 h-4" aria-hidden="true" />}
                    />
                  </a>

                  <button
                    type="button"
                    onClick={() => setPreviewProject(featured)}
                    className="sm:hidden font-label text-[11px] tracking-[1.4px] text-ice-silver uppercase hover:text-ice-white cursor-pointer"
                  >
                    PREVIEW
                  </button>
                </div>
              </div>
            </MagneticSurface>
          </motion.article>

          {/* Projects 02 & 03 — FINORA NEXO & URBAN THREADS */}
          {secondary.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: ARCHITECTURAL_EASE }}
              className={`lg:col-span-6 border border-outline-variant ${project.surfaceClass} group overflow-hidden`}
            >
              <MagneticSurface
                intensity={idx === 0 ? 'subtle' : 'teal'}
                className="flex flex-col justify-between h-full"
              >
                <div>
                  <div className="relative overflow-hidden bg-midnight-black border-b border-outline-variant">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.name} live website`}
                      className="block w-full"
                    >
                      <ResilientImage
                        src={project.image}
                        fallbackSrc={project.fallbackImage}
                        alt={`${project.name} live ${project.category.toLowerCase()} screenshot`}
                        className="w-full aspect-video object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </a>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setPreviewProject(project)}
                      aria-label={`Inspect ${project.name} screenshot`}
                      className="hidden sm:inline-flex items-center gap-1.5 absolute bottom-4 right-4 z-20 px-3 py-2 bg-midnight-black/85 text-ice-white border border-outline-variant hover:border-primary hover:text-primary transition-colors font-label text-[11px] tracking-[1.4px] uppercase cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>EXPAND</span>
                    </motion.button>
                  </div>

                  <div className="relative z-20 p-6 lg:p-8 flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center px-3 py-1.5 ${project.badgeBgClass} border border-outline-variant text-ice-white uppercase font-label text-[11px] tracking-[1.6px]`}
                      >
                        {project.category}
                      </span>
                      <span className="font-label text-[12px] tracking-[1.6px] text-ice-silver uppercase">
                        {project.number}
                      </span>
                    </div>

                    <h3 className="font-headline text-[28px] leading-[34px] lg:text-[34px] lg:leading-[40px] font-medium text-ice-white uppercase">
                      {project.name}
                    </h3>

                    <p
                      className={`font-body text-[14px] lg:text-[15px] leading-[22px] lg:leading-[25px] ${project.textColorClass} text-pretty`}
                    >
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="relative z-20 px-6 pb-6 lg:px-8 lg:pb-8 flex items-center justify-between gap-4">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center font-label text-[12px] tracking-[1.6px] uppercase border-b pb-1 transition-colors ${project.linkAccentClass}`}
                  >
                    <KineticActionLabel
                      label="VIEW LIVE PROJECT"
                      icon={<ArrowUpRight className="w-4 h-4" aria-hidden="true" />}
                    />
                  </a>

                  <button
                    type="button"
                    onClick={() => setPreviewProject(project)}
                    className="sm:hidden font-label text-[11px] tracking-[1.4px] text-ice-silver uppercase hover:text-ice-white cursor-pointer"
                  >
                    PREVIEW
                  </button>
                </div>
              </MagneticSurface>
            </motion.article>
          ))}
        </div>
      </div>

      {/* High-Resolution Project Preview Lightbox */}
      <AnimatePresence>
        {previewProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${previewProject.name} project preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setPreviewProject(null)}
            className="fixed inset-0 z-50 bg-midnight-black/95 p-4 sm:p-8 lg:p-12 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: TACTILE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl bg-surface-container-low border border-outline-variant flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant bg-midnight-black">
                <div className="flex items-center gap-3">
                  <span className="font-label text-[11px] tracking-[1.6px] text-primary uppercase">
                    {previewProject.number}
                  </span>
                  <h4 className="font-headline text-[20px] lg:text-[24px] text-ice-white uppercase">
                    {previewProject.name}
                  </h4>
                  <span className="hidden sm:inline-block font-label text-[11px] tracking-[1.4px] text-ice-silver uppercase border-l border-outline-variant pl-3">
                    {previewProject.category}
                  </span>
                </div>

                <button
                  type="button"
                  aria-label="Close project preview"
                  onClick={() => setPreviewProject(null)}
                  className="inline-flex items-center justify-center w-10 h-10 border border-outline-variant text-ice-white hover:border-primary hover:text-primary transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="bg-midnight-black max-h-[65vh] overflow-auto">
                <ResilientImage
                  src={previewProject.image}
                  fallbackSrc={previewProject.fallbackImage}
                  alt={`${previewProject.name} expanded showcase`}
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="p-6 border-t border-outline-variant bg-midnight-black flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="font-body text-[14px] text-ice-silver max-w-2xl text-pretty">
                  {previewProject.description}
                </p>
                <a
                  href={previewProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center shrink-0 bg-primary text-on-primary px-6 py-3 font-label text-[12px] font-semibold tracking-[1.4px] uppercase hover:bg-ice-white transition-colors"
                >
                  <KineticActionLabel
                    label="VISIT LIVE WEBSITE"
                    icon={<ArrowUpRight className="w-4 h-4" aria-hidden="true" />}
                  />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
