import { Facebook, Instagram, MapPin } from 'lucide-react';
import { CONTACT_PLACEHOLDERS, NAV_LINKS } from '../data/clubData';
import { BrandMark } from './BrandMark';

export function Footer() {
  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#141518] border-t border-white/10 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#accueil"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#accueil');
              }}
              aria-label="furiousboostfit — Haut de page"
            >
              <BrandMark />
            </a>
            <p className="text-sm text-[#B8BCC4] leading-relaxed max-w-sm">
              Club de fitness et salle de sport à Casablanca dédiés à la musculation, au cardio
              training, au cross training, au coaching sportif et aux cours collectifs.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#B8BCC4]">
              <MapPin className="w-4 h-4 text-[#C49A6C] shrink-0" aria-hidden="true" />
              <span>{CONTACT_PLACEHOLDERS.city}</span>
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-white mb-4">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-sm text-[#B8BCC4] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-white mb-4">
              Réseaux &amp; Contact
            </p>
            <div className="space-y-3 text-sm text-[#B8BCC4]">
              <p className="tabular-nums">{CONTACT_PLACEHOLDERS.phonePlaceholder}</p>
              <p>{CONTACT_PLACEHOLDERS.hoursPlaceholder}</p>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#contact');
                  }}
                  aria-label="Instagram furiousboostfit"
                  className="w-10 h-10 bg-[#23252A] border border-white/10 hover:border-[#A67C52] rounded-sm flex items-center justify-center text-[#B8BCC4] hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#contact');
                  }}
                  aria-label="Facebook furiousboostfit"
                  className="w-10 h-10 bg-[#23252A] border border-white/10 hover:border-[#A67C52] rounded-sm flex items-center justify-center text-[#B8BCC4] hover:text-white transition-colors"
                >
                  <Facebook className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B8BCC4]/80">
          <p>© {new Date().getFullYear()} furiousboostfit Casablanca. Tous droits réservés.</p>
          <p>Salle de sport Casablanca · Musculation · Fitness · Coaching sportif</p>
        </div>
      </div>
    </footer>
  );
}
