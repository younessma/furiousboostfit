import { FormEvent, useState } from 'react';
import { Calendar, CheckCircle2, Loader2, Send } from 'lucide-react';
import { createReview } from '../../services/reviewsApi';
import type { Review } from '../../types/review';
import { StarRating } from './StarRating';

interface ReviewFormProps {
  onReviewCreated: (review: Review) => void;
}

interface FieldErrors {
  userName?: string;
  rating?: string;
  comment?: string;
}

const MIN_COMMENT_LENGTH = 10;
const MAX_COMMENT_LENGTH = 1000;

export function ReviewForm({ onReviewCreated }: ReviewFormProps) {
  const [userName, setUserName] = useState('');
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const todayFormatted = new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  const validate = (): boolean => {
    const nextErrors: FieldErrors = {};
    const trimmedName = userName.trim();
    const trimmedComment = comment.trim();

    if (trimmedName.length < 2 || trimmedName.length > 80) {
      nextErrors.userName =
        'Veuillez saisir votre nom complet (entre 2 et 80 caractères).';
    } else if (/<[^>]*>/.test(trimmedName)) {
      nextErrors.userName = 'Le nom ne doit pas contenir de balises HTML.';
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      nextErrors.rating = 'Veuillez sélectionner une note entre 1 et 5 étoiles.';
    }

    if (trimmedComment.length < MIN_COMMENT_LENGTH) {
      nextErrors.comment = `Votre commentaire doit contenir au moins ${MIN_COMMENT_LENGTH} caractères.`;
    } else if (trimmedComment.length > MAX_COMMENT_LENGTH) {
      nextErrors.comment = `Votre commentaire ne doit pas dépasser ${MAX_COMMENT_LENGTH} caractères.`;
    } else if (/<[^>]*>/.test(trimmedComment)) {
      nextErrors.comment = 'Le commentaire ne doit pas contenir de balises HTML.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setSuccessMessage(null);

    if (!validate() || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await createReview({
        userName: userName.trim(),
        rating,
        comment: comment.trim(),
      });

      onReviewCreated(response.review);
      setUserName('');
      setRating(0);
      setComment('');
      setErrors({});
      setSuccessMessage(
        response.message || 'Votre avis a été publié avec succès !'
      );
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue lors de l'envoi de votre avis."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#23252A] border border-white/10 rounded-sm p-6 sm:p-8 h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-white/10 mb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C49A6C] mb-1">
            Partagez votre retour
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
            LAISSER UN AVIS
          </h3>
        </div>
        <div className="inline-flex items-center gap-2 text-xs text-[#B8BCC4]">
          <Calendar className="w-3.5 h-3.5 text-[#C49A6C]" aria-hidden="true" />
          <span>{todayFormatted}</span>
        </div>
      </div>

      {successMessage && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 bg-[#141518] border border-emerald-500/40 text-white px-4 py-3.5 rounded-sm text-sm"
        >
          <CheckCircle2
            className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold text-emerald-300">Publication confirmée</p>
            <p className="text-xs text-[#B8BCC4] mt-0.5">{successMessage}</p>
          </div>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="mb-6 bg-[#141518] border border-[#A67C52] text-[#C49A6C] px-4 py-3 rounded-sm text-sm"
        >
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Full Name */}
        <div>
          <label
            htmlFor="review-username"
            className="block text-xs font-semibold uppercase tracking-wider text-white mb-2"
          >
            Nom complet *
          </label>
          <input
            id="review-username"
            type="text"
            maxLength={80}
            value={userName}
            disabled={isSubmitting}
            onChange={(e) => {
              setUserName(e.target.value);
              if (errors.userName) setErrors((prev) => ({ ...prev, userName: undefined }));
              if (successMessage) setSuccessMessage(null);
            }}
            placeholder="Ex : Youssef El Amrani"
            className={`w-full bg-[#141518] border rounded-sm px-4 py-3 text-sm text-white placeholder:text-[#B8BCC4]/50 focus:outline-none transition-colors disabled:opacity-60 ${
              errors.userName
                ? 'border-[#C49A6C]'
                : 'border-white/15 focus:border-[#A67C52]'
            }`}
          />
          {errors.userName && (
            <p className="mt-1.5 text-xs text-[#C49A6C]" role="alert">
              {errors.userName}
            </p>
          )}
        </div>

        {/* Interactive 1-5 Star Rating */}
        <div>
          <span className="block text-xs font-semibold uppercase tracking-wider text-white mb-2">
            Note globale *
          </span>
          <StarRating
            rating={rating}
            interactive
            size="md"
            ariaLabel="Sélectionner une note de 1 à 5 étoiles"
            onChange={(val) => {
              setRating(val);
              if (errors.rating) setErrors((prev) => ({ ...prev, rating: undefined }));
              if (successMessage) setSuccessMessage(null);
            }}
          />
          {errors.rating && (
            <p className="mt-1.5 text-xs text-[#C49A6C]" role="alert">
              {errors.rating}
            </p>
          )}
        </div>

        {/* Comment */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <label
              htmlFor="review-comment"
              className="block text-xs font-semibold uppercase tracking-wider text-white"
            >
              Commentaire *
            </label>
            <span className="text-xs text-[#B8BCC4] tabular-nums">
              {comment.trim().length} / {MAX_COMMENT_LENGTH}
            </span>
          </div>
          <textarea
            id="review-comment"
            rows={4}
            maxLength={MAX_COMMENT_LENGTH}
            value={comment}
            disabled={isSubmitting}
            onChange={(e) => {
              setComment(e.target.value);
              if (errors.comment) setErrors((prev) => ({ ...prev, comment: undefined }));
              if (successMessage) setSuccessMessage(null);
            }}
            placeholder="Partagez votre ressenti sur la salle, les équipements, les coachs ou l'ambiance chez furiousboostfit..."
            className={`w-full bg-[#141518] border rounded-sm px-4 py-3 text-sm text-white placeholder:text-[#B8BCC4]/50 focus:outline-none transition-colors resize-y disabled:opacity-60 ${
              errors.comment
                ? 'border-[#C49A6C]'
                : 'border-white/15 focus:border-[#A67C52]'
            }`}
          />
          {errors.comment && (
            <p className="mt-1.5 text-xs text-[#C49A6C]" role="alert">
              {errors.comment}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#B8BCC4]">
            Date générée automatiquement lors de la publication.
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2.5 bg-[#8F6840] hover:bg-[#7A5735] disabled:opacity-60 disabled:cursor-not-allowed text-white font-display text-base font-bold uppercase tracking-wider px-7 py-3.5 rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>PUBLICATION...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>PUBLIER MON AVIS</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
