import type {
  BookingAvailabilityResponse,
  CreateBookingPayload,
  CreateBookingResponse,
} from '../types/booking';

async function parseErrorMessage(response: Response, fallback: string): Promise<string> {
  try {
    const data = (await response.json()) as { error?: string };
    if (data && typeof data.error === 'string' && data.error.trim()) {
      return data.error;
    }
  } catch {
    // Ignore non-JSON error body
  }
  return fallback;
}

export async function fetchBookingAvailability(): Promise<BookingAvailabilityResponse> {
  const response = await fetch('/api/bookings/availability', {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(
      await parseErrorMessage(
        response,
        'Impossible de charger les disponibilités du planning.'
      )
    );
  }

  return (await response.json()) as BookingAvailabilityResponse;
}

export async function createClassBooking(
  payload: CreateBookingPayload
): Promise<CreateBookingResponse> {
  const response = await fetch('/api/bookings', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(
      await parseErrorMessage(
        response,
        'Impossible de confirmer votre réservation pour le moment.'
      )
    );
  }

  return (await response.json()) as CreateBookingResponse;
}
