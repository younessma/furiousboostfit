import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Facebook,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CONTACT_PLACEHOLDERS } from '../data/clubData';

interface ContactSectionProps {
  preselectedSubject: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function ContactSection({ preselectedSubject }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    subject: preselectedSubject || '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [whatsappDraft, setWhatsappDraft] = useState(
    'Bonjour furiousboostfit Casablanca, je souhaite obtenir des informations sur vos abonnements et vos activités.'
  );
  const [whatsappSentNotice, setWhatsappSentNotice] = useState(false);

  useEffect(() => {
    if (preselectedSubject) {
      setForm((prev) => ({
        ...prev,
        subject: preselectedSubject,
        message:
          prev.message ||
          `Bonjour, je souhaite recevoir plus d'informations concernant : ${preselectedSubject}.`,
      }));
      setIsSubmitted(false);
    }
  }, [preselectedSubject]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Veuillez saisir votre nom complet.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Veuillez saisir une adresse email valide.';
    }
    const cleanedPhone = form.phone.replace(/[\s\-().]/g, '');
    if (cleanedPhone.length < 8 || !/^\+?\d+$/.test(cleanedPhone)) {
      nextErrors.phone = 'Veuillez saisir un numéro de téléphone valide.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Votre message doit contenir au moins 10 caractères.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitted(true);
  };

  const handleResetForm = () => {
    setForm({
      fullName: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-[#1A1B1E] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#C49A6C] mb-3">
            Rejoindre le club
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white [text-wrap:balance] mb-4">
            CONTACTER FURIOUSBOOSTFIT
          </h2>
          <p className="text-base text-[#B8BCC4] leading-relaxed">
            Vous souhaitez découvrir la salle de sport à Casablanca, réserver une séance
            d’information ou demander les modalités d’inscription ? Écrivez-nous directement.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#23252A] border border-white/10 rounded-sm p-6 sm:p-8"
          >
            {isSubmitted ? (
              <div className="py-10 text-center max-w-md mx-auto">
                <CheckCircle2
                  className="w-12 h-12 text-[#C49A6C] mx-auto mb-4"
                  aria-hidden="true"
                />
                <h3 className="font-display text-3xl font-bold uppercase text-white mb-3">
                  Demande enregistrée
                </h3>
                <p className="text-sm text-[#B8BCC4] leading-relaxed mb-6">
                  Merci <span className="text-white font-semibold">{form.fullName}</span>. Votre
                  message a bien été pris en compte
                  {form.subject ? ` concernant « ${form.subject} »` : ''}. L’équipe
                  furiousboostfit Casablanca vous recontactera prochainement.
                </p>
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="px-6 py-3 bg-[#8F6840] hover:bg-[#7A5735] text-white font-display text-sm font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {form.subject && (
                  <div className="flex items-center justify-between gap-4 bg-[#141518] border border-white/15 px-4 py-3 rounded-sm">
                    <div className="text-xs text-[#B8BCC4]">
                      Objet sélectionné :{' '}
                      <span className="text-white font-semibold">{form.subject}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, subject: '' }))}
                      aria-label="Effacer l'objet sélectionné"
                      className="text-xs text-[#B8BCC4] hover:text-white cursor-pointer"
                    >
                      Effacer
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullname"
                      className="block text-xs font-semibold uppercase tracking-wider text-white mb-2"
                    >
                      Nom complet *
                    </label>
                    <input
                      id="contact-fullname"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm({ ...form, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      placeholder="Votre nom et prénom"
                      className={`w-full bg-[#141518] border rounded-sm px-4 py-3 text-sm text-white placeholder:text-[#B8BCC4]/50 focus:outline-none transition-colors ${
                        errors.fullName
                          ? 'border-[#C49A6C]'
                          : 'border-white/15 focus:border-[#A67C52]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-[#C49A6C]" role="alert">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-white mb-2"
                    >
                      Numéro de téléphone *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="+212 6 XX XX XX XX"
                      className={`w-full bg-[#141518] border rounded-sm px-4 py-3 text-sm text-white placeholder:text-[#B8BCC4]/50 focus:outline-none transition-colors tabular-nums ${
                        errors.phone
                          ? 'border-[#C49A6C]'
                          : 'border-white/15 focus:border-[#A67C52]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#C49A6C]" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-white mb-2"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="votre.email@exemple.com"
                    className={`w-full bg-[#141518] border rounded-sm px-4 py-3 text-sm text-white placeholder:text-[#B8BCC4]/50 focus:outline-none transition-colors ${
                      errors.email
                        ? 'border-[#C49A6C]'
                        : 'border-white/15 focus:border-[#A67C52]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#C49A6C]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-white mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Précisez vos objectifs, l'activité qui vous intéresse ou vos questions sur le club..."
                    className={`w-full bg-[#141518] border rounded-sm px-4 py-3 text-sm text-white placeholder:text-[#B8BCC4]/50 focus:outline-none transition-colors resize-y ${
                      errors.message
                        ? 'border-[#C49A6C]'
                        : 'border-white/15 focus:border-[#A67C52]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#C49A6C]" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#8F6840] hover:bg-[#7A5735] text-white font-display text-base font-bold uppercase tracking-wider px-8 py-3.5 rounded-sm transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Envoyer le message</span>
                </button>
              </form>
            )}
          </motion.div>

          {/* Right Column: Casablanca Placeholders, Maps Placeholder, WhatsApp & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Club Info Placeholders */}
            <div className="bg-[#23252A] border border-white/10 rounded-sm p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#C49A6C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white mb-1">
                    Localisation
                  </p>
                  <p className="text-sm text-white font-medium">{CONTACT_PLACEHOLDERS.city}</p>
                  <p className="text-xs text-[#B8BCC4] mt-0.5">
                    {CONTACT_PLACEHOLDERS.addressPlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-white/10">
                <Phone className="w-5 h-5 text-[#C49A6C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white mb-1">
                    Téléphone
                  </p>
                  <p className="text-sm text-[#B8BCC4] tabular-nums">
                    {CONTACT_PLACEHOLDERS.phonePlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-white/10">
                <Clock className="w-5 h-5 text-[#C49A6C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white mb-1">
                    Horaires d’ouverture
                  </p>
                  <p className="text-sm text-[#B8BCC4]">
                    {CONTACT_PLACEHOLDERS.hoursPlaceholder}
                  </p>
                </div>
              </div>

              {/* WhatsApp & Social Actions */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setWhatsappSentNotice(false);
                    setWhatsappOpen(true);
                  }}
                  className="group w-full inline-flex items-center justify-center gap-2.5 bg-[#141518] hover:bg-[#8F6840] text-white border border-white/20 hover:border-[#A67C52] font-display text-sm font-bold uppercase tracking-wider py-3 px-5 rounded-sm transition-colors duration-200 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#C49A6C] group-hover:text-white transition-colors" aria-hidden="true" />
                  <span>Contacter sur WhatsApp</span>
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      setForm((prev) => ({
                        ...prev,
                        subject: 'Lien Instagram furiousboostfit (espace réservé)',
                      }));
                    }}
                    className="inline-flex items-center justify-center gap-2 bg-[#141518] hover:border-[#A67C52] text-[#B8BCC4] hover:text-white border border-white/10 py-2.5 px-4 rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#C49A6C]" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      setForm((prev) => ({
                        ...prev,
                        subject: 'Lien Facebook furiousboostfit (espace réservé)',
                      }));
                    }}
                    className="inline-flex items-center justify-center gap-2 bg-[#141518] hover:border-[#A67C52] text-[#B8BCC4] hover:text-white border border-white/10 py-2.5 px-4 rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <Facebook className="w-4 h-4 text-[#C49A6C]" aria-hidden="true" />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps Embed Placeholder for Casablanca */}
            <div className="bg-[#23252A] border border-white/10 rounded-sm overflow-hidden">
              <div className="relative h-56 bg-[#141518] flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                {/* Subtle architectural grid lines */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                  }}
                />
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-11 h-11 rounded-sm bg-[#23252A] border border-[#A67C52]/70 flex items-center justify-center mb-3">
                    <MapPin className="w-5 h-5 text-[#C49A6C]" aria-hidden="true" />
                  </div>
                  <p className="font-display text-xl font-bold uppercase tracking-wide text-white">
                    Casablanca, Maroc
                  </p>
                  <p className="text-xs text-[#B8BCC4] mt-1 max-w-xs">
                    {CONTACT_PLACEHOLDERS.mapsNote}
                  </p>
                  <span className="mt-3 text-[11px] font-medium tabular-nums text-[#B8BCC4]/70">
                    33.5731° N · 7.5898° O
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* WhatsApp Integration Placeholder Modal */}
      {whatsappOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="whatsapp-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setWhatsappOpen(false)}
        >
          <div
            className="bg-[#23252A] border border-white/15 rounded-sm max-w-md w-full p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-5 h-5 text-[#C49A6C]" aria-hidden="true" />
                <h3
                  id="whatsapp-modal-title"
                  className="font-display text-2xl font-bold uppercase text-white"
                >
                  WhatsApp furiousboostfit
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setWhatsappOpen(false)}
                aria-label="Fermer la fenêtre WhatsApp"
                className="w-8 h-8 flex items-center justify-center text-[#B8BCC4] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#B8BCC4] mb-4 leading-relaxed">
              Numéro configuré en attente :{' '}
              <span className="text-white font-semibold tabular-nums">
                {CONTACT_PLACEHOLDERS.whatsappPlaceholder}
              </span>
              . Préparez votre message ci-dessous avant la mise en ligne du numéro officiel.
            </p>

            {whatsappSentNotice ? (
              <div className="bg-[#141518] border border-white/10 p-4 rounded-sm text-sm text-[#B8BCC4]">
                Message WhatsApp prêt pour l’envoi dès l’association du numéro officiel
                furiousboostfit Casablanca.
              </div>
            ) : (
              <div className="space-y-4">
                <textarea
                  rows={4}
                  value={whatsappDraft}
                  onChange={(e) => setWhatsappDraft(e.target.value)}
                  aria-label="Message WhatsApp"
                  className="w-full bg-[#141518] border border-white/15 focus:border-[#A67C52] focus:outline-none rounded-sm p-3 text-sm text-white"
                />
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setWhatsappOpen(false)}
                    className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#B8BCC4] hover:text-white border border-white/15 rounded-sm cursor-pointer"
                  >
                    Fermer
                  </button>
                  <button
                    type="button"
                    onClick={() => setWhatsappSentNotice(true)}
                    className="px-5 py-2 bg-[#8F6840] hover:bg-[#7A5735] text-white font-display text-sm font-bold uppercase tracking-wider rounded-sm cursor-pointer"
                  >
                    Préparer l’envoi
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
