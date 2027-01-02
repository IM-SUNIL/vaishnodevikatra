import test from "node:test";
import assert from "node:assert/strict";
import { BOOKING_PROMPT_KEY, claimBookingPrompt, shouldShowBookingPrompt } from "./booking-prompt.mjs";

test("the popup is claimed once per storage, including later page loads", () => {
  const values = new Map();
  const storage = { getItem: (key) => values.get(key), setItem: (key, value) => values.set(key, value) };
  assert.equal(claimBookingPrompt(storage), true);
  assert.equal(values.get(BOOKING_PROMPT_KEY), "1");
  assert.equal(claimBookingPrompt(storage), false);
  assert.equal(claimBookingPrompt(storage), false);
  values.clear();
  assert.equal(claimBookingPrompt(storage), true);
});

test("the popup handles restricted local storage without throwing", () => {
  assert.equal(claimBookingPrompt(undefined), null);
  assert.equal(claimBookingPrompt({ getItem() { throw new Error("blocked"); } }), null);
  assert.equal(claimBookingPrompt({ getItem() { return null; }, setItem() { throw new Error("blocked"); } }), null);
});


test("home shows on every entry and reload, other routes remain first-visit only", () => {
  assert.equal(shouldShowBookingPrompt("/", false, true), true);
  assert.equal(shouldShowBookingPrompt("/", true, null), true);
  assert.equal(shouldShowBookingPrompt("/", false, false), true);
  assert.equal(shouldShowBookingPrompt("/travel/weather", false, true), true);
  assert.equal(shouldShowBookingPrompt("/travel/local-taxi", true, null), false);
  assert.equal(shouldShowBookingPrompt("/travel/local-guide", false, false), false);
  assert.equal(shouldShowBookingPrompt("/travel/weather", false, null), true);
});
