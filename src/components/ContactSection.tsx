import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PORTFOLIO_PROJECTS, SERVICES, STUDIO_EMAIL, STUDIO_MEDIA } from '../data/studioData';
import {
  ARCHITECTURAL_EASE,
  EditorialTextReveal,
  KineticActionLabel,
  MagneticSurface,
} from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

interface ContactSectionProps {
  inquiryOpen: boolean;
  selectedService: string;
  onToggleInquiry: (open: boolean) => void;
  onReplayIntro: () => void;
}

export function ContactSection({
  inquiryOpen,
  selectedService,
  onToggleInquiry,
  onReplayIntro,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [discipline, setDiscipline] = useState(selectedService || SERVICES[0].title);
  const [brief, setBrief] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setDiscipline(selectedService);
      setSubmitted(false);
    }
  }, [selectedService]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedBrief = brief.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name or studio name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (trimmedBrief.length < 10) {
      setError('Please share a brief overview of your project goals (at least 10 characters).');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  const mailtoSubject = encodeURIComponent(`NEXORA STUDIO Inquiry — ${discipline}`);
  const mailtoBody = encodeURIComponent(
    `Name: ${name || '—'}\nReply Email: ${email || '—'}\nDiscipline: ${discipline}\n\nProject Brief:\n${brief || '—'}`
  );

  return (
    <section id="contact" className="bg-midnight-black py-16 lg:py-28 px-6 lg:px-12">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left / Top Architectural Ribbon & Headline */}
        <div className="lg:col-span-6 flex flex-col gap-6 lg:gap-8">
          <div className="relative border border-outline-variant bg-midnight-black overflow-hidden">
            <ResilientImage
              src={STUDIO_MEDIA.contactRibbon}
              alt="Sculptural liquid titanium ribbon emerging from darkness"
              className="w-full aspect-video object-cover opacity-65"
              label="LIQUID TITANIUM RIBBON"
            />
            <div className="absolute inset-0 bg-midnight-black/60 p-6 lg:p-8 flex flex-col justify-between">
              <span className="font-label text-[12px] tracking-[1.6px] text-ice-silver uppercase">
                06 — FINAL EXPERIENCE
              </span>
              <EditorialTextReveal
                as="h2"
                lines={["LET'S CREATE", "WHAT'S NEXT."]}
                className="font-headline text-[32px] leading-[38px] tracking-[-0.5px] lg:text-[52px] lg:leading-[58px] lg:tracking-[-1px] font-medium text-ice-white uppercase text-balance"
              />
            </div>
          </div>

          <p className="font-body text-[16px] lg:text-[18px] leading-[26px] lg:leading-[28px] text-ice-silver text-pretty max-w-xl">
            Have an ambitious idea? Let&apos;s turn it into an exceptional digital experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button
              type="button"
              whileTap={{ scale: 0.985 }}
              onClick={() => onToggleInquiry(!inquiryOpen)}
              className="w-full sm:w-auto inline-flex items-center justify-center bg-primary text-on-primary px-8 py-4 rounded-none border border-primary font-label text-[14px] font-semibold tracking-[1.4px] uppercase hover:bg-ice-white hover:border-ice-white transition-colors duration-200 cursor-pointer"
            >
              <KineticActionLabel label={inquiryOpen ? 'HIDE PROJECT BRIEF' : 'START A PROJECT'} />
            </motion.button>

            <a
              href={`mailto:${STUDIO_EMAIL}?subject=${mailtoSubject}`}
              className="w-full sm:w-auto inline-flex items-center justify-center bg-transparent text-ice-white px-8 py-4 rounded-none border border-titanium font-label text-[14px] font-semibold tracking-[1.4px] uppercase hover:border-primary hover:text-primary transition-colors duration-200"
            >
              <KineticActionLabel
                label="EMAIL DIRECTLY"
                icon={<Mail className="w-4 h-4" aria-hidden="true" />}
              />
            </a>
          </div>
        </div>

        {/* Right / Bottom Interactive Brief & Studio Directory */}
        <div className="lg:col-span-6 flex flex-col gap-8">
          <AnimatePresence initial={false}>
            {inquiryOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                className="overflow-hidden"
              >
                <MagneticSurface
                  intensity="teal"
                  className="border border-outline-variant bg-surface-container-low p-6 lg:p-8"
                >
                  <div className="relative z-20">
                    <AnimatePresence mode="wait">
                      {submitted ? (
                        <motion.div
                          key="submitted-state"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                          className="flex flex-col gap-5 py-4"
                        >
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center justify-center w-8 h-8 bg-primary text-on-primary">
                              <Check className="w-4 h-4" aria-hidden="true" />
                            </span>
                            <span className="font-label text-[12px] tracking-[1.6px] text-primary uppercase">
                              BRIEF PREPARED FOR TRANSMISSION
                            </span>
                          </div>

                          <h3 className="font-headline text-[26px] lg:text-[32px] text-ice-white uppercase">
                            THANK YOU, {name.trim().toUpperCase()}.
                          </h3>

                          <p className="font-body text-[15px] leading-[24px] text-ice-silver text-pretty">
                            Your project brief for <strong className="text-ice-white font-medium">{discipline}</strong> is
                            ready. Open your mail client below to transmit directly to Nexora Studio, or edit your details.
                          </p>

                          <div className="flex flex-wrap gap-3 pt-2">
                            <a
                              href={`mailto:${STUDIO_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`}
                              className="inline-flex items-center bg-primary text-on-primary px-6 py-3.5 font-label text-[12px] font-semibold tracking-[1.4px] uppercase hover:bg-ice-white transition-colors"
                            >
                              <KineticActionLabel
                                label="SEND VIA EMAIL CLIENT"
                                icon={<Send className="w-3.5 h-3.5" aria-hidden="true" />}
                              />
                            </a>
                            <button
                              type="button"
                              onClick={() => setSubmitted(false)}
                              className="inline-flex items-center px-6 py-3.5 border border-titanium text-ice-white font-label text-[12px] tracking-[1.4px] uppercase hover:border-primary hover:text-primary transition-colors cursor-pointer"
                            >
                              EDIT BRIEF
                            </button>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.form
                          key="form-state"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          onSubmit={handleSubmit}
                          noValidate
                          className="flex flex-col gap-5"
                        >
                      <div className="flex items-center justify-between border-b border-outline-variant pb-3">
                        <span className="font-label text-[12px] tracking-[1.6px] text-primary uppercase">
                          PROJECT BRIEF
                        </span>
                        <span className="font-label text-[11px] tracking-[1.4px] text-ice-silver uppercase">
                          DIRECT INQUIRY
                        </span>
                      </div>

                      {error && (
                        <p
                          role="alert"
                          className="px-4 py-3 border border-primary bg-graphite-teal text-ice-white font-body text-[14px]"
                        >
                          {error}
                        </p>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <label className="flex flex-col gap-2">
                          <span className="font-label text-[11px] tracking-[1.5px] text-ice-silver uppercase">
                            NAME / BRAND
                          </span>
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your name or studio"
                            className="w-full bg-midnight-black border border-outline-variant px-4 py-3 text-[15px] text-ice-white placeholder:text-titanium focus:outline-none focus:border-primary rounded-none"
                          />
                        </label>

                        <label className="flex flex-col gap-2">
                          <span className="font-label text-[11px] tracking-[1.5px] text-ice-silver uppercase">
                            EMAIL ADDRESS
                          </span>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@brand.com"
                            className="w-full bg-midnight-black border border-outline-variant px-4 py-3 text-[15px] text-ice-white placeholder:text-titanium focus:outline-none focus:border-primary rounded-none"
                          />
                        </label>
                      </div>

                      <label className="flex flex-col gap-2">
                        <span className="font-label text-[11px] tracking-[1.5px] text-ice-silver uppercase">
                          DISCIPLINE
                        </span>
                        <select
                          value={discipline}
                          onChange={(e) => setDiscipline(e.target.value)}
                          className="w-full bg-midnight-black border border-outline-variant px-4 py-3 text-[15px] text-ice-white focus:outline-none focus:border-primary rounded-none"
                        >
                          {SERVICES.map((service) => (
                            <option key={service.number} value={service.title}>
                              {service.number} — {service.title}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="flex flex-col gap-2">
                        <span className="font-label text-[11px] tracking-[1.5px] text-ice-silver uppercase">
                          PROJECT OVERVIEW
                        </span>
                        <textarea
                          rows={4}
                          required
                          value={brief}
                          onChange={(e) => setBrief(e.target.value)}
                          placeholder="Share your vision, timeline, and desired experience..."
                          className="w-full bg-midnight-black border border-outline-variant px-4 py-3 text-[15px] text-ice-white placeholder:text-titanium focus:outline-none focus:border-primary rounded-none resize-y"
                        />
                      </label>

                      <motion.button
                        type="submit"
                        whileTap={{ scale: 0.985 }}
                        className="w-full inline-flex items-center justify-center bg-primary text-on-primary px-6 py-4 font-label text-[13px] font-semibold tracking-[1.4px] uppercase hover:bg-ice-white transition-colors cursor-pointer"
                      >
                        <KineticActionLabel
                          label="PREPARE PROJECT BRIEF"
                          icon={<Send className="w-3.5 h-3.5" aria-hidden="true" />}
                        />
                      </motion.button>
                    </motion.form>
                  )}
                    </AnimatePresence>
                  </div>
                </MagneticSurface>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Direct Studio Channels */}
          <div className="pt-6 border-t border-outline-variant flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[12px] tracking-[1.6px] text-ice-silver uppercase">
                  NEW BUSINESS
                </span>
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="font-body text-[15px] text-ice-white hover:text-primary transition-colors break-all"
                >
                  {STUDIO_EMAIL}
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2.5 border border-outline-variant text-ice-silver hover:border-primary hover:text-ice-white transition-colors font-label text-[11px] tracking-[1.4px] uppercase cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    <span className="text-primary">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>COPY EMAIL</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-4 border-t border-outline-variant flex flex-col gap-3">
              <span className="font-label text-[11px] tracking-[1.6px] text-ice-silver uppercase">
                LIVE STUDIO SHOWCASES
              </span>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {PORTFOLIO_PROJECTS.map((project) => (
                  <a
                    key={project.id}
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-label text-[12px] tracking-[1.6px] text-ice-silver hover:text-primary uppercase transition-colors"
                  >
                    <span>{project.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ))}
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="font-label text-[12px] tracking-[1.6px] text-primary hover:text-ice-white uppercase transition-colors cursor-pointer"
                >
                  REPLAY 3D PORTAL
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
