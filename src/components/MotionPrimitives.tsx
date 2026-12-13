import { ReactNode, useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';

export const ARCHITECTURAL_EASE = [0.16, 1, 0.3, 1] as const;
export const TACTILE_EASE = [0.22, 1, 0.36, 1] as const;

interface EditorialTextRevealProps {
  lines: string[];
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3';
}

export function EditorialTextReveal({
  lines,
  className = '',
  delay = 0,
  as = 'h2',
}: EditorialTextRevealProps) {
  const prefersReduced = useReducedMotion();
  const Tag = as;

  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <span key={`${line}-${index}`} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
          <motion.span
            className="block"
            initial={prefersReduced ? { opacity: 0 } : { y: '108%', opacity: 0.15 }}
            whileInView={prefersReduced ? { opacity: 1 } : { y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: 0.72,
              delay: delay + index * 0.09,
              ease: ARCHITECTURAL_EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function ScrollHairlineProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-primary pointer-events-none"
    />
  );
}

interface MagneticSurfaceProps {
  children: ReactNode;
  className?: string;
  intensity?: 'subtle' | 'teal';
}

export function MagneticSurface({
  children,
  className = '',
  intensity = 'subtle',
}: MagneticSurfaceProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const rawX = useMotionValue(-999);
  const rawY = useMotionValue(-999);
  const mouseX = useSpring(rawX, { stiffness: 320, damping: 35 });
  const mouseY = useSpring(rawY, { stiffness: 320, damping: 35 });

  const glowColor =
    intensity === 'teal' ? 'rgba(67, 138, 134, 0.14)' : 'rgba(174, 184, 194, 0.09)';

  const background = useMotionTemplate`radial-gradient(460px circle at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    rawX.set(-999);
    rawY.set(-999);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative ${className}`}
    >
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ background }}
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        />
      )}
      {children}
    </div>
  );
}

interface KineticActionLabelProps {
  label: string;
  icon?: ReactNode;
}

export function KineticActionLabel({ label, icon }: KineticActionLabelProps) {
  return (
    <span className="inline-flex items-center gap-2 group/action">
      <span className="relative overflow-hidden inline-flex flex-col h-[1.25em] leading-[1.25em]">
        <span className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/action:-translate-y-full">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/action:-translate-y-full"
        >
          {label}
        </span>
      </span>
      {icon && (
        <span className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/action:translate-x-0.5 group-hover/action:-translate-y-0.5">
          {icon}
        </span>
      )}
    </span>
  );
}
