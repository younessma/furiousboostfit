export type DayOfWeek =
  | 'Lundi'
  | 'Mardi'
  | 'Mercredi'
  | 'Jeudi'
  | 'Vendredi'
  | 'Samedi'
  | 'Dimanche';

export type PlanningActivityType =
  | 'Cross Training'
  | 'Cardio Training'
  | 'Fitness'
  | 'Cours collectifs'
  | 'Musculation';

export type ClassLevel = 'Tous niveaux' | 'Intermédiaire' | 'Avancé';

export interface GroupClassSession {
  id: string;
  day: DayOfWeek;
  startTime: string;
  endTime: string;
  durationMin: number;
  title: string;
  activityType: PlanningActivityType;
  coach: string;
  studio: string;
  level: ClassLevel;
  capacity: number;
  initialBooked: number;
}

export interface ClassBooking {
  id: string;
  sessionId: string;
  referenceCode: string;
  fullName: string;
  email: string;
  phone: string;
  notes: string;
  createdAt: string;
}

export interface BookingAvailabilityResponse {
  bookedCounts: Record<string, number>;
}

export interface CreateBookingPayload {
  sessionId: string;
  fullName: string;
  email: string;
  phone: string;
  notes?: string;
}

export interface CreateBookingResponse {
  booking: ClassBooking;
  bookedCount: number;
  remainingSpots: number;
  message: string;
}
