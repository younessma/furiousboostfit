import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { motion } from 'motion/react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS, GalleryItem } from '../data/clubData';
import { SafeImage } from './SafeImage';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryItem['category'] | 'Tous'>('Tous');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'Tous'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  return (
    <section
      id="galerie"
      className="py-20 lg:py-28 bg-[#1A1B1E] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#C49A6C] mb-3">
              Immersion visuelle
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white [text-wrap:balance]">
              GALERIE DU CLUB
            </h2>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="group"
            aria-label="Filtrer la galerie photo"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A67C52] ${
                    isSelected
                      ? 'bg-[#8F6840] text-white'
                      : 'bg-[#23252A] text-[#B8BCC4] hover:text-white border border-white/10'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredItems.map((item, idx) => {
            const spanClass =
              activeCategory === 'Tous' && item.aspect === 'wide'
                ? 'sm:col-span-2'
                : 'col-span-1';

            return (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative overflow-hidden rounded-sm bg-[#23252A] border border-white/10 hover:border-[#A67C52]/60 transition-colors ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Agrandir : ${item.title}`}
                  className="block w-full h-64 sm:h-72 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A67C52]"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1A1B1E]/90 via-[#1A1B1E]/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-200"
                  />

                  <span className="absolute top-3.5 right-3.5 w-9 h-9 bg-[#1A1B1E]/85 border border-white/15 rounded-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </span>

                  <figcaption className="absolute bottom-0 inset-x-0 p-5">
                    <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#C49A6C] mb-1">
                      {item.category}
                    </span>
                    <span className="block font-display text-xl font-bold uppercase tracking-wide text-white">
                      {item.title}
                    </span>
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#23252A] border border-white/15 rounded-sm overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#141518] aspect-[16/9] max-h-[75vh] w-full flex items-center justify-center">
              <SafeImage
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                fallbackTitle={activeLightboxItem.title}
                className="w-full h-full object-cover"
              />

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Fermer la visionneuse"
                className="absolute top-4 right-4 w-10 h-10 bg-[#1A1B1E]/85 hover:bg-[#8F6840] text-white border border-white/20 rounded-sm flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex! - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    aria-label="Photo précédente"
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#1A1B1E]/85 hover:bg-[#8F6840] text-white border border-white/20 rounded-sm flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex! + 1) % filteredItems.length)
                    }
                    aria-label="Photo suivante"
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#1A1B1E]/85 hover:bg-[#8F6840] text-white border border-white/20 rounded-sm flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#C49A6C] mb-1">
                  {activeLightboxItem.category}
                </p>
                <h3 className="font-display text-2xl font-bold uppercase text-white">
                  {activeLightboxItem.title}
                </h3>
                <p className="text-sm text-[#B8BCC4] mt-1">{activeLightboxItem.caption}</p>
              </div>
              <span className="text-xs font-medium tabular-nums text-[#B8BCC4] shrink-0">
                {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
