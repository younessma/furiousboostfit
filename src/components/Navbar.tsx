import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { NAV_LINKS } from '../data/clubData';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onJoinClick: () => void;
}

export function Navbar({ onJoinClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('accueil');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 150;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const section = document.getElementById(NAV_LINKS[i].id);
        if (section && section.offsetTop <= scrollPos) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (href: string, id: string) => {
    setMobileOpen(false);
    setActiveId(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else if (href.startsWith('#')) {
      window.location.hash = href;
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 lg:px-8 pt-2.5 sm:pt-3 pointer-events-none"
      >
        <div
          className={`pointer-events-auto relative max-w-7xl mx-auto h-14 sm:h-16 px-4 sm:px-6 flex items-center justify-between gap-4 xl:gap-8 rounded-sm transition-colors duration-300 overflow-hidden ${
            isScrolled || mobileOpen
              ? 'bg-[#23252A]/95 backdrop-blur-xl border border-white/15 shadow-[0_14px_38px_rgba(0,0,0,0.55)]'
              : 'bg-[#1A1B1E]/80 backdrop-blur-md border border-white/10'
          }`}
        >
          {/* Zone 1: Brand Wordmark */}
          <motion.a
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#accueil', 'accueil');
            }}
            whileHover={{ x: 2 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            aria-label="furiousboostfit — Retour à l'accueil"
            className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A67C52]"
          >
            <BrandMark />
          </motion.a>

          {/* Zone 2: Animated Architectural Navigation Links */}
          <nav
            aria-label="Navigation principale"
            onMouseLeave={() => setHoveredId(null)}
            className="hidden lg:flex items-center gap-1 xl:gap-1.5"
          >
            {NAV_LINKS.map((link, idx) => {
              const isActive = activeId === link.id;
              const isHovered = hoveredId === link.id;

              return (
                <motion.a
                  key={link.id}
                  href={link.href}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.04 * idx,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onMouseEnter={() => setHoveredId(link.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href, link.id);
                  }}
                  className={`relative px-2.5 xl:px-3 py-2 font-display text-[13px] xl:text-sm font-bold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A67C52] ${
                    isActive
                      ? 'text-white'
                      : isHovered
                        ? 'text-white'
                        : 'text-[#B8BCC4]'
                  }`}
                >
                  {/* Sliding Hover Backdrop */}
                  {isHovered && (
                    <motion.span
                      layoutId="navbar-hover-track"
                      aria-hidden="true"
                      transition={{
                        type: 'spring',
                        stiffness: 460,
                        damping: 34,
                      }}
                      className="absolute inset-0 bg-white/[0.07] rounded-sm -z-10"
                    />
                  )}

                  <span className="relative z-10">{link.label}</span>

                  {/* Sliding Active Underline */}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      aria-hidden="true"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute left-2.5 right-2.5 bottom-0.5 h-[2px] bg-[#C49A6C]"
                    />
                  )}
                </motion.a>
              );
            })}
          </nav>

          {/* Zone 3: Animated Primary Action + Animated Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <motion.button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJoinClick();
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group relative hidden sm:inline-flex items-center justify-center gap-1.5 overflow-hidden bg-[#8F6840] hover:bg-[#7A5735] text-white font-display text-sm font-bold uppercase tracking-wider px-4 xl:px-5 py-2 rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {/* Subtle kinetic sheen on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-out bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
              <span className="relative z-10">REJOINDRE LE CLUB</span>
              <ArrowUpRight
                className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="lg:hidden relative inline-flex flex-col items-center justify-center gap-1.5 w-11 h-11 text-white hover:border-[#A67C52] bg-[#141518]/80 border border-white/15 rounded-sm transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A67C52]"
            >
              <motion.span
                aria-hidden="true"
                animate={
                  mobileOpen
                    ? { rotate: 45, y: 7 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="block w-5 h-[2px] bg-white origin-center"
              />
              <motion.span
                aria-hidden="true"
                animate={
                  mobileOpen
                    ? { opacity: 0, scaleX: 0 }
                    : { opacity: 1, scaleX: 1 }
                }
                transition={{ duration: 0.15 }}
                className="block w-5 h-[2px] bg-[#C49A6C] origin-center"
              />
              <motion.span
                aria-hidden="true"
                animate={
                  mobileOpen
                    ? { rotate: -45, y: -7 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="block w-5 h-[2px] bg-white origin-center"
              />
            </button>
          </div>

          {/* Live Scroll Progress Hairline */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress }}
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C49A6C] origin-left"
          />
        </div>
      </motion.header>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 top-[4.75rem] z-40 px-3 sm:px-6 pb-6 lg:hidden overflow-y-auto"
          >
            <nav
              aria-label="Navigation mobile"
              className="bg-[#23252A]/98 backdrop-blur-xl border border-white/15 rounded-sm px-6 py-6 shadow-2xl flex flex-col divide-y divide-white/10"
            >
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeId === link.id;
                const indexLabel = String(idx + 1).padStart(2, '0');
                return (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.22,
                      delay: 0.03 * idx,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href, link.id);
                    }}
                    className={`py-3.5 flex items-center justify-between gap-4 font-display text-2xl font-bold uppercase tracking-wider transition-colors ${
                      isActive ? 'text-white' : 'text-[#B8BCC4] hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-3.5">
                      <span className="text-xs font-sans font-semibold text-[#C49A6C] tabular-nums">
                        {indexLabel}
                      </span>
                      <span>{link.label}</span>
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="w-6 h-[2px] bg-[#C49A6C]"
                      />
                    )}
                  </motion.a>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: 0.24 }}
                className="pt-6"
              >
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onJoinClick();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#8F6840] hover:bg-[#7A5735] text-white font-display text-base font-bold uppercase tracking-wider py-3.5 px-6 rounded-sm transition-colors cursor-pointer"
                >
                  <span>REJOINDRE LE CLUB</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
