import { ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-midnight-black border-t border-outline-variant py-6 lg:py-8 px-6 lg:px-12">
      <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
          <span className="font-label text-[12px] tracking-[1.6px] text-ice-silver uppercase">
            NEXORA STUDIO
          </span>
          <span className="font-label text-[12px] tracking-[1.6px] text-ice-silver uppercase">
            LIQUID CHROME × INFINITE PORTAL
          </span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 self-start sm:self-auto font-label text-[11px] tracking-[1.6px] text-ice-silver hover:text-primary uppercase transition-colors cursor-pointer"
        >
          <span>BACK TO TOP</span>
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
