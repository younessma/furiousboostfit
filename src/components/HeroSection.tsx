import { useCallback, useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { HERO_SLIDES } from '../data/clubData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onDiscoverClick: () => void;
  onPlansClick: () => void;
}

const AUTOPLAY_INTERVAL_MS = 5500;

export function HeroSection({ onDiscoverClick, onPlansClick }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const totalSlides = HERO_SLIDES.length;

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(goToNext, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, goToNext]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="accueil"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-screen flex flex-col justify-end lg:justify-between pt-28 pb-8 lg:pt-36 lg:pb-10 overflow-hidden bg-[#1A1B1E]"
    >
      {/* 3-Image Background Carousel */}
      <div className="absolute inset-0">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.04 }}
            animate={{ opacity: 1, scale: 1.01 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 5.5, ease: 'easeOut' },
            }}
            className="absolute inset-0"
          >
            <SafeImage
              src={currentSlide.image}
              alt={currentSlide.alt}
              fallbackTitle={currentSlide.caption}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Measured scrims ensuring >4.5:1 contrast across all slides */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1A1B1E] via-[#1A1B1E]/80 to-[#1A1B1E]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1A1B1E] via-transparent to-[#1A1B1E]/65"
        />
      </div>

      {/* Top Spacer for Vertical Balance on Desktop */}
      <div className="hidden lg:block" aria-hidden="true" />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 my-auto py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-sm font-medium tracking-wider text-[#B8BCC4] mb-5 flex items-center gap-3">
            <span className="inline-block w-8 h-[2px] bg-[#C49A6C]" aria-hidden="true" />
            <span>Casablanca · Club de Fitness &amp; Performance</span>
          </p>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-[5.25rem] font-extrabold uppercase tracking-tight leading-[0.95] text-white [text-wrap:balance] mb-6">
            PLUS FORT. <span className="text-[#C49A6C]">PLUS LOIN.</span> MEILLEUR.
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-[#B8BCC4] leading-relaxed max-w-2xl mb-10">
            Repoussez vos limites et transformez votre potentiel chez furiousboostfit, votre
            destination fitness à Casablanca.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onDiscoverClick}
              className="inline-flex items-center justify-center gap-2.5 bg-[#8F6840] hover:bg-[#7A5735] text-white font-display text-base font-bold uppercase tracking-wider px-7 py-3.5 rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>DÉCOUVRIR LE CLUB</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onPlansClick}
              className="inline-flex items-center justify-center bg-[#23252A]/90 hover:bg-[#23252A] text-white border border-white/25 hover:border-[#A67C52] font-display text-base font-bold uppercase tracking-wider px-7 py-3.5 rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A67C52]"
            >
              NOS ABONNEMENTS
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Carousel Controls & Scroll Cue */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Slide Selector Bars */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Images de la salle de sport">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Afficher l'image ${idx + 1} : ${slide.caption}`}
                  onClick={() => setActiveIndex(idx)}
                  className="group py-2 flex items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A67C52]"
                >
                  <span
                    className={`text-xs font-display font-bold tabular-nums transition-colors ${
                      isActive ? 'text-white' : 'text-[#B8BCC4]/60 group-hover:text-white'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="relative block w-8 sm:w-12 h-[2px] bg-white/20 overflow-hidden">
                    {isActive && (
                      <motion.span
                        key={`${slide.id}-${isPaused}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: prefersReducedMotion || isPaused ? 0.2 : AUTOPLAY_INTERVAL_MS / 1000,
                          ease: 'linear',
                        }}
                        className="absolute inset-0 bg-[#C49A6C] origin-left"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="hidden sm:inline text-xs text-[#B8BCC4] tracking-wide">
            {currentSlide.caption}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Image précédente"
              className="w-10 h-10 bg-[#23252A]/85 hover:bg-[#8F6840] text-white border border-white/15 hover:border-[#A67C52] rounded-sm flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A67C52]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Image suivante"
              className="w-10 h-10 bg-[#23252A]/85 hover:bg-[#8F6840] text-white border border-white/15 hover:border-[#A67C52] rounded-sm flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A67C52]"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <a
            href="#bienvenue"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('bienvenue')?.scrollIntoView({ behavior: 'smooth' });
            }}
            aria-label="Défiler vers la section Bienvenue"
            className="hidden md:inline-flex items-center gap-2 pl-4 border-l border-white/15 text-xs font-medium tracking-widest uppercase text-[#B8BCC4] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explorer</span>
            <ArrowDown className="w-4 h-4 text-[#C49A6C]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
