import { useState } from 'react';
import { motion } from 'motion/react';
import { ABOUT_FACETS, ABOUT_IMAGE } from '../data/clubData';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  const [activeFacetId, setActiveFacetId] = useState(ABOUT_FACETS[0].id);
  const currentFacet =
    ABOUT_FACETS.find((facet) => facet.id === activeFacetId) || ABOUT_FACETS[0];

  return (
    <section
      id="a-propos"
      className="py-20 lg:py-28 bg-[#1A1B1E] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial Photo Column */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[340px] lg:min-h-[520px] rounded-sm overflow-hidden border border-white/10 bg-[#23252A]">
              <SafeImage
                src={ABOUT_IMAGE.image}
                alt={ABOUT_IMAGE.alt}
                fallbackTitle="furiousboostfit Casablanca"
                className="w-full h-full lg:h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1A1B1E]/90 via-transparent to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#C49A6C] mb-1">
                  Casablanca · Maroc
                </p>
                <p className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                  L’exigence d’un club moderne
                </p>
              </div>
            </div>
          </motion.div>

          {/* Editorial Narrative Column */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between bg-[#23252A] border border-white/10 rounded-sm p-6 sm:p-10"
          >
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#C49A6C] mb-3">
                À propos du club
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white [text-wrap:balance] mb-8">
                À PROPOS DE FURIOUSBOOSTFIT
              </h2>

              {/* Interactive Editorial Facet Tabs */}
              <div
                role="tablist"
                aria-label="Piliers éditoriaux de furiousboostfit"
                className="flex flex-wrap gap-2 pb-6 border-b border-white/10 mb-8"
              >
                {ABOUT_FACETS.map((facet) => {
                  const isActive = facet.id === currentFacet.id;
                  return (
                    <button
                      key={facet.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFacetId(facet.id)}
                      className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A67C52] ${
                        isActive
                          ? 'bg-[#8F6840] text-white'
                          : 'bg-[#141518] text-[#B8BCC4] hover:text-white border border-white/10'
                      }`}
                    >
                      {facet.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Editorial Content */}
              <div role="tabpanel" className="space-y-5">
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white [text-wrap:balance]">
                  {currentFacet.title}
                </h3>
                <p className="text-base text-[#B8BCC4] leading-relaxed">{currentFacet.body}</p>
                <p className="text-base text-[#B8BCC4]/90 leading-relaxed">
                  {currentFacet.secondaryBody}
                </p>
              </div>
            </div>

            {/* Quiet Editorial Summary Strip */}
            <div className="pt-8 mt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#B8BCC4] mb-1">Approche</p>
                <p className="font-display text-lg font-bold uppercase text-white">
                  Performance &amp; Bien-être
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#B8BCC4] mb-1">Cadre</p>
                <p className="font-display text-lg font-bold uppercase text-white">
                  Design &amp; Rigueur
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#B8BCC4] mb-1">Public</p>
                <p className="font-display text-lg font-bold uppercase text-white">
                  Hommes &amp; Femmes
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
