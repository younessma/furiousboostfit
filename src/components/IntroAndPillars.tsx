import { Award, Dumbbell, Flame, Target } from 'lucide-react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_US } from '../data/clubData';

const ICON_MAP = {
  dumbbell: Dumbbell,
  award: Award,
  flame: Flame,
  target: Target,
};

export function IntroAndPillars() {
  return (
    <section
      id="bienvenue"
      className="py-20 lg:py-28 bg-[#1A1B1E] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Introduction Block */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-14 border-b border-white/10"
        >
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#C49A6C] mb-3">
              Club de fitness à Casablanca
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white [text-wrap:balance] leading-[1.02]">
              BIENVENUE CHEZ FURIOUSBOOSTFIT
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="text-base sm:text-lg text-[#B8BCC4] leading-relaxed">
              Un espace dédié à votre performance, votre bien-être et votre évolution. Découvrez un
              environnement motivant conçu pour vous accompagner vers vos objectifs.
            </p>
          </div>
        </motion.div>

        {/* Why Choose Us — 4 Feature Cards */}
        <div className="pt-14">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
              Pourquoi choisir furiousboostfit
            </h3>
            <span className="text-sm text-[#B8BCC4]">
              Exigence technique · Encadrement · Résultats durables
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((pillar, idx) => {
              const Icon = ICON_MAP[pillar.iconName];
              return (
                <motion.article
                  key={pillar.index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group bg-[#23252A] border border-white/10 hover:border-[#A67C52] rounded-sm p-6 flex flex-col justify-between transition-colors duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-display text-xl font-bold tabular-nums text-[#C49A6C]">
                        {pillar.index}.
                      </span>
                      <div className="w-10 h-10 flex items-center justify-center bg-[#141518] border border-white/10 rounded-sm text-white group-hover:text-[#C49A6C] transition-colors duration-200">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                    </div>

                    <h4 className="font-display text-xl font-bold uppercase tracking-wide text-white mb-3">
                      {pillar.title}
                    </h4>
                    <p className="text-sm text-[#B8BCC4] leading-relaxed">{pillar.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
