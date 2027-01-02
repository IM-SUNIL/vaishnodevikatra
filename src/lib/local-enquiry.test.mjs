import test from "node:test";
import assert from "node:assert/strict";
import { localServices, localWhatsAppUrl } from "./local-enquiry.mjs";

test("local enquiries go only to the supplied WhatsApp number with distinct editable messages", () => {
  for (const service of ["guide", "hotel"]) {
    const url = new URL(localWhatsAppUrl(service));
    assert.equal(url.origin, "https://wa.me");
    assert.equal(url.pathname, "/919797698088");
    assert.equal(url.searchParams.get("text"), localServices[service].message);
  }
  assert.notEqual(localWhatsAppUrl("guide"), localWhatsAppUrl("hotel"));
  assert.match(localServices.guide.message, /Travel date/);
  assert.match(localServices.hotel.message, /Check-in/);
  assert.throws(() => localWhatsAppUrl("official"));
});
