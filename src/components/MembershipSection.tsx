import { useState } from 'react';
import { Check, Pencil, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { INITIAL_MEMBERSHIP_PLANS, MembershipPlan } from '../data/clubData';

interface MembershipSectionProps {
  selectedPlanId: string | null;
  onSelectPlan: (planName: string, planId: string) => void;
}

export function MembershipSection({ selectedPlanId, onSelectPlan }: MembershipSectionProps) {
  const [plans, setPlans] = useState<MembershipPlan[]>(INITIAL_MEMBERSHIP_PLANS);
  const [isEditing, setIsEditing] = useState(false);

  const handlePriceChange = (id: MembershipPlan['id'], value: string) => {
    setPlans((prev) =>
      prev.map((plan) => (plan.id === id ? { ...plan, pricePlaceholder: value } : plan))
    );
  };

  const handlePeriodChange = (id: MembershipPlan['id'], value: string) => {
    setPlans((prev) =>
      prev.map((plan) => (plan.id === id ? { ...plan, periodLabel: value } : plan))
    );
  };

  const handleConditionChange = (
    id: MembershipPlan['id'],
    index: number,
    value: string
  ) => {
    setPlans((prev) =>
      prev.map((plan) => {
        if (plan.id !== id) return plan;
        const nextConditions = [...plan.conditionsPlaceholder];
        nextConditions[index] = value;
        return { ...plan, conditionsPlaceholder: nextConditions };
      })
    );
  };

  const handleReset = () => {
    setPlans(INITIAL_MEMBERSHIP_PLANS);
  };

  return (
    <section
      id="abonnements"
      className="py-20 lg:py-28 bg-[#1A1B1E] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#C49A6C] mb-3">
              Formules du club
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white [text-wrap:balance]">
              NOS ABONNEMENTS
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setIsEditing((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider border rounded-sm transition-colors cursor-pointer ${
                isEditing
                  ? 'bg-[#8F6840] border-[#8F6840] text-white'
                  : 'bg-[#23252A] border-white/15 text-[#B8BCC4] hover:text-white hover:border-[#A67C52]'
              }`}
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isEditing ? 'Terminer l’édition' : 'Éditer les tarifs (MAD)'}</span>
            </button>

            {isEditing && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider bg-[#23252A] border border-white/15 text-[#B8BCC4] hover:text-white rounded-sm transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Réinitialiser</span>
              </button>
            )}
          </div>
        </div>

        <p className="text-sm text-[#B8BCC4] max-w-2xl mb-10 leading-relaxed">
          Choisissez la formule adaptée à votre rythme d’entraînement. Les montants en MAD et les
          conditions d’adhésion ci-dessous sont des emplacements modifiables en attente des tarifs
          officiels du club.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, idx) => {
            const isHighlighted = Boolean(plan.highlighted);
            const isSelected = selectedPlanId === plan.id;

            return (
              <motion.article
                key={plan.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`relative flex flex-col justify-between rounded-sm p-7 sm:p-8 transition-colors duration-200 ${
                  isHighlighted
                    ? 'bg-[#23252A] border-2 border-[#A67C52]'
                    : 'bg-[#23252A] border border-white/10 hover:border-[#A67C52]/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#B8BCC4]">
                      {plan.tierLabel}
                    </span>
                    {isHighlighted && (
                      <span className="text-xs font-bold uppercase tracking-wider text-[#C49A6C]">
                        Recommandé
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-4xl font-extrabold uppercase tracking-wide text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-[#B8BCC4] leading-relaxed mb-6">{plan.summary}</p>

                  {/* Editable Price Area in MAD */}
                  <div className="py-5 border-y border-white/10 mb-6">
                    {isEditing ? (
                      <div className="space-y-2">
                        <label className="block text-xs text-[#B8BCC4]">
                          Montant en MAD ({plan.name})
                          <input
                            type="text"
                            value={plan.pricePlaceholder}
                            onChange={(e) => handlePriceChange(plan.id, e.target.value)}
                            className="mt-1 w-full bg-[#141518] border border-white/20 focus:border-[#A67C52] focus:outline-none px-3 py-2 text-lg font-bold tabular-nums text-white rounded-sm"
                          />
                        </label>
                        <label className="block text-xs text-[#B8BCC4]">
                          Unité / Périodicité
                          <input
                            type="text"
                            value={plan.periodLabel}
                            onChange={(e) => handlePeriodChange(plan.id, e.target.value)}
                            className="mt-1 w-full bg-[#141518] border border-white/20 focus:border-[#A67C52] focus:outline-none px-3 py-1.5 text-xs text-[#B8BCC4] rounded-sm"
                          />
                        </label>
                      </div>
                    ) : (
                      <div className="flex items-baseline gap-2.5 flex-wrap">
                        <span className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums text-white">
                          {plan.pricePlaceholder}
                        </span>
                        <span className="text-sm font-medium text-[#B8BCC4]">
                          {plan.periodLabel}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Editable Conditions / Benefits Placeholders */}
                  <ul className="space-y-3 mb-8">
                    {plan.conditionsPlaceholder.map((item, cIdx) => (
                      <li key={`${plan.id}-cond-${cIdx}`} className="flex items-start gap-3">
                        <Check
                          className="w-4 h-4 text-[#C49A6C] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        {isEditing ? (
                          <input
                            type="text"
                            value={item}
                            onChange={(e) =>
                              handleConditionChange(plan.id, cIdx, e.target.value)
                            }
                            aria-label={`Condition ${cIdx + 1} pour ${plan.name}`}
                            className="w-full bg-[#141518] border border-white/20 focus:border-[#A67C52] focus:outline-none px-2.5 py-1 text-sm text-white rounded-sm"
                          />
                        ) : (
                          <span className="text-sm text-[#B8BCC4] leading-relaxed">{item}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.name, plan.id)}
                    className={`w-full py-3.5 px-6 font-display text-base font-bold uppercase tracking-wider rounded-sm transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isHighlighted || isSelected
                        ? 'bg-[#8F6840] hover:bg-[#7A5735] text-white'
                        : 'bg-[#141518] hover:bg-[#8F6840] text-white border border-white/20 hover:border-[#A67C52]'
                    }`}
                  >
                    {isSelected ? `Formule ${plan.name} sélectionnée` : 'Rejoindre'}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
