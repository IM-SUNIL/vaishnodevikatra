export const BOOKING_PROMPT_KEY = "vd-katra-local-booking-seen-v1";

// Set once when displayed, so other routes stay quiet after the first visit.
export function claimBookingPrompt(storage) {
  try {
    if (storage.getItem(BOOKING_PROMPT_KEY)) return false;
    storage.setItem(BOOKING_PROMPT_KEY, "1");
    return true;
  } catch {
    return null;
  }
}

// The homepage intentionally shows on every new route entry or full page load.
export function shouldShowBookingPrompt(pathname, shownInMemory, firstVisit) {
  return pathname === "/" || (!shownInMemory && firstVisit !== false);
}
