import { FormEvent, useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, MapPin, User, X } from 'lucide-react';
import { createClassBooking } from '../../services/bookingsApi';
import type { ClassBooking, GroupClassSession } from '../../types/booking';

interface BookingModalProps {
  session: GroupClassSession | null;
  remainingSpots: number;
  onClose: () => void;
  onBookingConfirmed: (booking: ClassBooking, bookedCount: number) => void;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  notes?: string;
}

export function BookingModal({
  session,
  remainingSpots,
  onClose,
  onBookingConfirmed,
}: BookingModalProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<ClassBooking | null>(null);

  useEffect(() => {
    if (session) {
      setErrors({});
      setServerError(null);
      setConfirmedBooking(null);
      setIsSubmitting(false);
    }
  }, [session?.id]);

  useEffect(() => {
    if (!session) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [session, isSubmitting, onClose]);

  if (!session) return null;

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const trimmedName = form.fullName.trim();
    const trimmedEmail = form.email.trim();
    const cleanedPhone = form.phone.replace(/[\s\-().]/g, '');

    if (trimmedName.length < 2 || trimmedName.length > 80) {
      nextErrors.fullName = 'Veuillez saisir votre nom complet (2 à 80 caractères).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Veuillez saisir une adresse email valide.';
    }
    if (cleanedPhone.length < 8 || !/^\+?\d+$/.test(cleanedPhone)) {
      nextErrors.phone = 'Veuillez saisir un numéro de téléphone valide.';
    }
    if (form.notes.trim().length > 300) {
      nextErrors.notes = 'La remarque ne peut pas dépasser 300 caractères.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !validate()) return;

    setIsSubmitting(true);
    setServerError(null);

    try {
      const response = await createClassBooking({
        sessionId: session.id,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        notes: form.notes.trim(),
      });

      setConfirmedBooking(response.booking);
      onBookingConfirmed(response.booking, response.bookedCount);
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : 'Impossible de confirmer la réservation pour le moment.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto"
      onClick={() => {
        if (!isSubmitting) onClose();
      }}
    >
      <div
        className="bg-[#23252A] border border-white/15 rounded-sm max-w-lg w-full overflow-hidden shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C49A6C] mb-1">
              Confirmation de réservation
            </p>
            <h3
              id="booking-modal-title"
              className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white"
            >
              {confirmedBooking ? 'Place réservée' : session.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              if (!isSubmitting) onClose();
            }}
            disabled={isSubmitting}
            aria-label="Fermer la fenêtre de réservation"
            className="w-10 h-10 bg-[#141518] hover:bg-[#8F6840] text-white border border-white/15 rounded-sm flex items-center justify-center transition-colors shrink-0 cursor-pointer disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Session Summary Card */}
          <div className="bg-[#141518] border border-white/10 rounded-sm p-4 mb-6 space-y-2">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#B8BCC4]">
              <span className="inline-flex items-center gap-1.5 text-white font-semibold">
                <Calendar className="w-3.5 h-3.5 text-[#C49A6C]" aria-hidden="true" />
                {session.day}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 tabular-nums text-white font-semibold">
                <Clock className="w-3.5 h-3.5 text-[#C49A6C]" aria-hidden="true" />
                {session.startTime} – {session.endTime}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{session.durationMin} min</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#B8BCC4]">
              <span>{session.activityType}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-[#C49A6C]" aria-hidden="true" />
                {session.coach}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#C49A6C]" aria-hidden="true" />
                {session.studio}
              </span>
            </div>

            {!confirmedBooking && (
              <p className="text-xs text-[#B8BCC4] pt-1 tabular-nums">
                Disponibilité actuelle :{' '}
                <span className="text-white font-semibold">
                  {remainingSpots} place{remainingSpots > 1 ? 's' : ''} restante
                  {remainingSpots > 1 ? 's' : ''}
                </span>
              </p>
            )}
          </div>

          {confirmedBooking ? (
            <div className="text-center py-2">
              <CheckCircle2
                className="w-12 h-12 text-[#C49A6C] mx-auto mb-3"
                aria-hidden="true"
              />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B8BCC4] mb-1">
                Référence de réservation
              </p>
              <p className="font-display text-3xl font-extrabold tracking-wider text-white tabular-nums mb-4">
                {confirmedBooking.referenceCode}
              </p>
              <p className="text-sm text-[#B8BCC4] leading-relaxed mb-6">
                Merci{' '}
                <span className="text-white font-semibold">
                  {confirmedBooking.fullName}
                </span>
                . Votre inscription à la séance{' '}
                <span className="text-white font-semibold">{session.title}</span> ({session.day}{' '}
                à {session.startTime}) est enregistrée. Présentez-vous 10 minutes avant le début
                au {session.studio}.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 px-6 bg-[#8F6840] hover:bg-[#7A5735] text-white font-display text-base font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
              >
                Fermer et revenir au planning
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {serverError && (
                <div
                  role="alert"
                  className="bg-[#8F6840]/20 border border-[#A67C52] text-white text-xs sm:text-sm px-4 py-3 rounded-sm"
                >
                  {serverError}
                </div>
              )}

              <div>
                <label
                  htmlFor="booking-fullname"
                  className="block text-xs font-semibold uppercase tracking-wider text-white mb-1.5"
                >
                  Nom complet *
                </label>
                <input
                  id="booking-fullname"
                  type="text"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(e) => {
                    setForm({ ...form, fullName: e.target.value });
                    if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                  }}
                  placeholder="Votre nom et prénom"
                  className={`w-full bg-[#141518] border rounded-sm px-4 py-2.5 text-sm text-white placeholder:text-[#B8BCC4]/50 focus:outline-none transition-colors ${
                    errors.fullName
                      ? 'border-[#C49A6C]'
                      : 'border-white/15 focus:border-[#A67C52]'
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#C49A6C]" role="alert">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-white mb-1.5"
                  >
                    Email *
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="nom@exemple.com"
                    className={`w-full bg-[#141518] border rounded-sm px-4 py-2.5 text-sm text-white placeholder:text-[#B8BCC4]/50 focus:outline-none transition-colors ${
                      errors.email
                        ? 'border-[#C49A6C]'
                        : 'border-white/15 focus:border-[#A67C52]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#C49A6C]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-white mb-1.5"
                  >
                    Téléphone *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => {
                      setForm({ ...form, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    placeholder="+212 6 XX XX XX XX"
                    className={`w-full bg-[#141518] border rounded-sm px-4 py-2.5 text-sm text-white placeholder:text-[#B8BCC4]/50 focus:outline-none transition-colors tabular-nums ${
                      errors.phone
                        ? 'border-[#C49A6C]'
                        : 'border-white/15 focus:border-[#A67C52]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#C49A6C]" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-xs font-semibold uppercase tracking-wider text-white mb-1.5"
                >
                  Remarque ou niveau (optionnel)
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  value={form.notes}
                  onChange={(e) => {
                    setForm({ ...form, notes: e.target.value });
                    if (errors.notes) setErrors({ ...errors, notes: undefined });
                  }}
                  placeholder="Première séance, objectif particulier, matériel..."
                  className="w-full bg-[#141518] border border-white/15 focus:border-[#A67C52] focus:outline-none rounded-sm px-4 py-2.5 text-sm text-white placeholder:text-[#B8BCC4]/50 transition-colors resize-none"
                />
                {errors.notes && (
                  <p className="mt-1 text-xs text-[#C49A6C]" role="alert">
                    {errors.notes}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={isSubmitting}
                  className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#B8BCC4] hover:text-white border border-white/15 rounded-sm transition-colors cursor-pointer disabled:opacity-50"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 bg-[#8F6840] hover:bg-[#7A5735] text-white font-display text-sm font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? 'Confirmation...' : 'Confirmer la réservation'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
