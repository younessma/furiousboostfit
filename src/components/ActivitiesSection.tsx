import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { motion } from 'motion/react';
import { ACTIVITIES, FitnessActivity } from '../data/clubData';
import { SafeImage } from './SafeImage';

interface ActivitiesSectionProps {
  onBookActivity: (activityTitle: string) => void;
}

export function ActivitiesSection({ onBookActivity }: ActivitiesSectionProps) {
  const [selectedActivity, setSelectedActivity] = useState<FitnessActivity | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedActivity(null);
      }
    };
    if (selectedActivity) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedActivity]);

  return (
    <section
      id="activites"
      className="py-20 lg:py-28 bg-[#1A1B1E] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#C49A6C] mb-3">
              Nos disciplines
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white [text-wrap:balance]">
              NOS ACTIVITÉS FITNESS
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#B8BCC4] max-w-md leading-relaxed">
            Six univers complémentaires dédiés à la musculation, au cardio training, au cross
            training et au coaching sportif à Casablanca.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACTIVITIES.map((activity, idx) => (
            <motion.article
              key={activity.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group bg-[#23252A] border border-white/10 hover:border-[#A67C52] rounded-sm overflow-hidden flex flex-col transition-colors duration-200"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#141518]">
                <SafeImage
                  src={activity.image}
                  alt={activity.imageAlt}
                  fallbackTitle={activity.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#23252A] via-transparent to-transparent"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium tracking-wider uppercase text-[#B8BCC4] mb-1.5">
                    {activity.subtitle}
                  </p>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white mb-2.5">
                    {activity.title}
                  </h3>
                  <p className="text-sm text-[#B8BCC4] leading-relaxed mb-6">
                    {activity.shortDescription}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedActivity(activity)}
                    className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white hover:text-[#C49A6C] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A67C52]"
                  >
                    <span>Découvrir</span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#C49A6C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Activity Detail Modal */}
      {selectedActivity && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="activity-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedActivity(null)}
        >
          <div
            className="bg-[#23252A] border border-white/15 rounded-sm max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#141518]">
              <SafeImage
                src={selectedActivity.image}
                alt={selectedActivity.imageAlt}
                fallbackTitle={selectedActivity.title}
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#23252A] via-black/30 to-transparent"
              />
              <button
                type="button"
                onClick={() => setSelectedActivity(null)}
                aria-label="Fermer les détails de l'activité"
                className="absolute top-4 right-4 w-10 h-10 bg-[#1A1B1E]/85 hover:bg-[#8F6840] text-white border border-white/20 rounded-sm flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C49A6C] mb-2">
                {selectedActivity.subtitle}
              </p>
              <h3
                id="activity-modal-title"
                className="font-display text-3xl font-extrabold uppercase tracking-tight text-white mb-4"
              >
                {selectedActivity.title}
              </h3>
              <p className="text-sm sm:text-base text-[#B8BCC4] leading-relaxed mb-6">
                {selectedActivity.fullDescription}
              </p>

              <div className="border-t border-white/10 pt-5 mb-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
                  Points clés de l’entraînement
                </p>
                <ul className="space-y-2">
                  {selectedActivity.focusAreas.map((area) => (
                    <li key={area} className="flex items-center gap-2.5 text-sm text-[#B8BCC4]">
                      <Check className="w-4 h-4 text-[#C49A6C] shrink-0" aria-hidden="true" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedActivity(null)}
                  className="px-5 py-2.5 text-sm font-medium text-[#B8BCC4] hover:text-white border border-white/15 rounded-sm transition-colors cursor-pointer"
                >
                  Fermer
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedActivity.title;
                    setSelectedActivity(null);
                    onBookActivity(title);
                  }}
                  className="px-6 py-2.5 bg-[#8F6840] hover:bg-[#7A5735] text-white font-display text-sm font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
                >
                  Demander des informations
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
