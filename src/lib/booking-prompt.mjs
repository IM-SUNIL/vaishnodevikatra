export const BOOKING_PROMPT_KEY = "vd-katra-local-booking-seen-v1";

// Set once when displayed, not when dismissed, so refresh and navigation cannot repeat it.
export function claimBookingPrompt(storage) {
  try {
    if (storage.getItem(BOOKING_PROMPT_KEY)) return false;
    storage.setItem(BOOKING_PROMPT_KEY, "1");
    return true;
  } catch {
    return null;
  }
}
