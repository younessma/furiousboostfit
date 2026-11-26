import { useCallback, useEffect, useMemo, useState } from 'react';
import { CalendarDays, Check, Clock, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import {
  DAYS_OF_WEEK,
  PLANNING_ACTIVITY_TYPES,
  WEEKLY_SCHEDULE,
} from '../data/planningData';
import { fetchBookingAvailability } from '../services/bookingsApi';
import type {
  ClassBooking,
  DayOfWeek,
  GroupClassSession,
  PlanningActivityType,
} from '../types/booking';
import { BookingModal } from './planning/BookingModal';

type ActivityFilter = 'Tous' | PlanningActivityType;
type DayFilter = 'Toute la semaine' | DayOfWeek;

export function PlanningSection() {
  const [selectedActivity, setSelectedActivity] = useState<ActivityFilter>('Tous');
  const [selectedDay, setSelectedDay] = useState<DayFilter>('Toute la semaine');
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const [bookedCounts, setBookedCounts] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    for (const session of WEEKLY_SCHEDULE) {
      initial[session.id] = session.initialBooked;
    }
    return initial;
  });

  const [userBookings, setUserBookings] = useState<Record<string, ClassBooking>>({});
  const [activeSession, setActiveSession] = useState<GroupClassSession | null>(null);
  const [availabilityError, setAvailabilityError] = useState<string | null>(null);

  const loadAvailability = useCallback(async () => {
    setAvailabilityError(null);
    try {
      const data = await fetchBookingAvailability();
      if (data?.bookedCounts) {
        setBookedCounts((prev) => ({ ...prev, ...data.bookedCounts }));
      }
    } catch (err) {
      setAvailabilityError(
        err instanceof Error
          ? err.message
          : 'Les disponibilités en direct sont temporairement indisponibles.'
      );
    }
  }, []);

  useEffect(() => {
    void loadAvailability();
  }, [loadAvailability]);

  const getRemainingSpots = useCallback(
    (session: GroupClassSession): number => {
      const booked = bookedCounts[session.id] ?? session.initialBooked;
      return Math.max(0, session.capacity - booked);
    },
    [bookedCounts]
  );

  const filteredSessions = useMemo(() => {
    return WEEKLY_SCHEDULE.filter((session) => {
      if (selectedActivity !== 'Tous' && session.activityType !== selectedActivity) {
        return false;
      }
      if (selectedDay !== 'Toute la semaine' && session.day !== selectedDay) {
        return false;
      }
      if (onlyAvailable && getRemainingSpots(session) === 0) {
        return false;
      }
      return true;
    });
  }, [selectedActivity, selectedDay, onlyAvailable, getRemainingSpots]);

  const groupedByDay = useMemo(() => {
    const daysToDisplay =
      selectedDay === 'Toute la semaine' ? DAYS_OF_WEEK : [selectedDay];

    return daysToDisplay
      .map((day) => ({
        day,
        sessions: filteredSessions
          .filter((s) => s.day === day)
          .sort((a, b) => a.startTime.localeCompare(b.startTime)),
      }))
      .filter((group) => group.sessions.length > 0);
  }, [filteredSessions, selectedDay]);

  const handleBookingConfirmed = (booking: ClassBooking, nextBookedCount: number) => {
    setBookedCounts((prev) => ({
      ...prev,
      [booking.sessionId]: nextBookedCount,
    }));
    setUserBookings((prev) => ({
      ...prev,
      [booking.sessionId]: booking,
    }));
  };

  const resetFilters = () => {
    setSelectedActivity('Tous');
    setSelectedDay('Toute la semaine');
    setOnlyAvailable(false);
  };

  const userBookingEntries = Object.values(userBookings);

  return (
    <section
      id="planning"
      className="py-20 lg:py-28 bg-[#1A1B1E] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#C49A6C] mb-3">
              Cours collectifs &amp; Créneaux
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white [text-wrap:balance]">
              PLANNING HEBDOMADAIRE
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#B8BCC4] tabular-nums">
            <span>{WEEKLY_SCHEDULE.length} séances / semaine</span>
            <span aria-hidden="true">·</span>
            <span>{PLANNING_ACTIVITY_TYPES.length} disciplines</span>
            <span aria-hidden="true">·</span>
            <span>Réservation directe</span>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="bg-[#23252A] border border-white/10 rounded-sm p-5 sm:p-6 mb-10 space-y-5">
          {/* Activity Type Filter */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrer par type d'activité">
              <button
                type="button"
                onClick={() => setSelectedActivity('Tous')}
                className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A67C52] ${
                  selectedActivity === 'Tous'
                    ? 'bg-[#8F6840] text-white'
                    : 'bg-[#141518] text-[#B8BCC4] hover:text-white border border-white/10'
                }`}
              >
                Toutes les activités
              </button>

              {PLANNING_ACTIVITY_TYPES.map((activity) => {
                const isSelected = selectedActivity === activity;
                return (
                  <button
                    key={activity}
                    type="button"
                    onClick={() => setSelectedActivity(activity)}
                    className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A67C52] ${
                      isSelected
                        ? 'bg-[#8F6840] text-white'
                        : 'bg-[#141518] text-[#B8BCC4] hover:text-white border border-white/10'
                    }`}
                  >
                    {activity}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-pressed={onlyAvailable}
              onClick={() => setOnlyAvailable((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm border transition-colors duration-200 whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A67C52] ${
                onlyAvailable
                  ? 'bg-white text-[#1A1B1E] border-white'
                  : 'bg-[#141518] text-[#B8BCC4] hover:text-white border-white/15'
              }`}
            >
              <Check className={`w-3.5 h-3.5 ${onlyAvailable ? 'opacity-100' : 'opacity-40'}`} aria-hidden="true" />
              <span>Places disponibles</span>
            </button>
          </div>

          {/* Day Filter Strip */}
          <div className="pt-4 border-t border-white/10 flex items-center gap-2 overflow-x-auto pb-1" role="group" aria-label="Filtrer par jour de la semaine">
            <button
              type="button"
              onClick={() => setSelectedDay('Toute la semaine')}
              className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A67C52] ${
                selectedDay === 'Toute la semaine'
                  ? 'bg-white text-[#1A1B1E]'
                  : 'bg-[#141518] text-[#B8BCC4] hover:text-white border border-white/10'
              }`}
            >
              Toute la semaine
            </button>

            {DAYS_OF_WEEK.map((day) => {
              const isSelected = selectedDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A67C52] ${
                    isSelected
                      ? 'bg-white text-[#1A1B1E]'
                      : 'bg-[#141518] text-[#B8BCC4] hover:text-white border border-white/10'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        {/* Availability Fetch Warning (Non-blocking) */}
        {availabilityError && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 bg-[#23252A] border border-white/15 px-5 py-3.5 rounded-sm text-xs sm:text-sm text-[#B8BCC4]">
            <span>{availabilityError}</span>
            <button
              type="button"
              onClick={() => void loadAvailability()}
              className="text-xs font-semibold uppercase tracking-wider text-white hover:text-[#C49A6C] cursor-pointer"
            >
              Actualiser
            </button>
          </div>
        )}

        {/* Current Session Bookings Summary */}
        {userBookingEntries.length > 0 && (
          <div className="mb-10 bg-[#23252A] border border-[#A67C52]/50 rounded-sm p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C49A6C] mb-2.5">
              Vos réservations confirmées ({userBookingEntries.length})
            </p>
            <div className="divide-y divide-white/10">
              {userBookingEntries.map((booking) => {
                const session = WEEKLY_SCHEDULE.find((s) => s.id === booking.sessionId);
                if (!session) return null;
                return (
                  <div
                    key={booking.id}
                    className="py-2.5 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm"
                  >
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-white">
                      <span className="font-semibold">{session.title}</span>
                      <span aria-hidden="true" className="text-[#B8BCC4]">·</span>
                      <span className="text-[#B8BCC4]">
                        {session.day} {session.startTime}
                      </span>
                      <span aria-hidden="true" className="text-[#B8BCC4]">·</span>
                      <span className="text-[#B8BCC4]">{session.studio}</span>
                    </div>
                    <span className="font-mono text-xs text-white tabular-nums">
                      Réf. {booking.referenceCode}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Schedule Groups by Day */}
        {groupedByDay.length === 0 ? (
          <div className="bg-[#23252A] border border-white/10 rounded-sm p-10 text-center">
            <CalendarDays
              className="w-10 h-10 text-[#C49A6C] mx-auto mb-3"
              aria-hidden="true"
            />
            <h3 className="font-display text-2xl font-bold uppercase text-white mb-2">
              Aucune séance ne correspond à vos filtres
            </h3>
            <p className="text-sm text-[#B8BCC4] mb-6 max-w-md mx-auto">
              Essayez de sélectionner une autre discipline ou d’afficher tous les jours de la
              semaine.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#8F6840] hover:bg-[#7A5735] text-white font-display text-sm font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Réinitialiser les filtres</span>
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {groupedByDay.map((group) => (
              <div key={group.day}>
                <div className="flex items-baseline justify-between gap-4 pb-3 mb-5 border-b border-white/10">
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-white">
                    {group.day}
                  </h3>
                  <span className="text-xs font-medium text-[#B8BCC4] tabular-nums">
                    {group.sessions.length} séance{group.sessions.length > 1 ? 's' : ''}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {group.sessions.map((session, idx) => {
                    const remaining = getRemainingSpots(session);
                    const userBooking = userBookings[session.id];
                    const isBooked = Boolean(userBooking);
                    const isFull = remaining === 0;

                    return (
                      <motion.article
                        key={session.id}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                          duration: 0.35,
                          delay: Math.min(idx * 0.04, 0.16),
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="bg-[#23252A] border border-white/10 hover:border-[#A67C52] rounded-sm p-5 sm:p-6 flex flex-col justify-between transition-colors duration-200"
                      >
                        <div>
                          {/* Time & Duration / Level */}
                          <div className="flex items-center justify-between gap-3 mb-2.5">
                            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white tabular-nums">
                              <Clock className="w-3.5 h-3.5 text-[#C49A6C]" aria-hidden="true" />
                              {session.startTime} – {session.endTime}
                            </span>
                            <span className="text-xs text-[#B8BCC4] tabular-nums">
                              {session.durationMin} min · {session.level}
                            </span>
                          </div>

                          {/* Title */}
                          <h4 className="font-display text-2xl font-bold uppercase tracking-wide text-white mb-2">
                            {session.title}
                          </h4>

                          {/* Unboxed Metadata with · separators */}
                          <p className="text-xs sm:text-sm text-[#B8BCC4] leading-relaxed">
                            <span className="text-white/90 font-medium">
                              {session.activityType}
                            </span>
                            <span aria-hidden="true"> · </span>
                            <span>{session.coach}</span>
                            <span aria-hidden="true"> · </span>
                            <span>{session.studio}</span>
                          </p>
                        </div>

                        {/* Availability & Action */}
                        <div className="border-t border-white/10 pt-4 mt-5 flex items-center justify-between gap-4">
                          <div className="text-xs font-medium tabular-nums">
                            {isBooked ? (
                              <span className="inline-flex items-center gap-1.5 text-white font-semibold">
                                <Check className="w-4 h-4 text-[#C49A6C]" aria-hidden="true" />
                                Réservé · {userBooking.referenceCode}
                              </span>
                            ) : isFull ? (
                              <span className="text-[#B8BCC4]/70 uppercase tracking-wider font-semibold">
                                Complet
                              </span>
                            ) : (
                              <span
                                className={
                                  remaining <= 3 ? 'text-white font-semibold' : 'text-[#B8BCC4]'
                                }
                              >
                                {remaining} place{remaining > 1 ? 's' : ''} restante
                                {remaining > 1 ? 's' : ''}
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            disabled={isFull || isBooked}
                            onClick={() => setActiveSession(session)}
                            className={`px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                              isBooked
                                ? 'bg-[#141518] text-white border border-[#A67C52] cursor-default'
                                : isFull
                                  ? 'bg-[#141518] text-[#B8BCC4]/50 border border-white/10 cursor-not-allowed'
                                  : 'bg-[#8F6840] hover:bg-[#7A5735] text-white cursor-pointer'
                            }`}
                          >
                            {isBooked ? 'Confirmé' : isFull ? 'Complet' : 'Réserver'}
                          </button>
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      <BookingModal
        session={activeSession}
        remainingSpots={activeSession ? getRemainingSpots(activeSession) : 0}
        onClose={() => setActiveSession(null)}
        onBookingConfirmed={handleBookingConfirmed}
      />
    </section>
  );
}
