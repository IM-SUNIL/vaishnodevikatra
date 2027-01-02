import test from "node:test";
import assert from "node:assert/strict";
import { BOOKING_PROMPT_KEY, claimBookingPrompt } from "./booking-prompt.mjs";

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
