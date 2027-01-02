import test from "node:test";
import assert from "node:assert/strict";
import { localServices, localWhatsAppUrl, otherLocalServices } from "./local-enquiry.mjs";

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

test("taxi, guide, and hotel forms populate the same WhatsApp contact without including empty or unknown fields", () => {
  const taxi = new URL(localWhatsAppUrl("taxi", {date:"2027-01-12", travellers:"4", pickup:"Katra station", dropoff:"Shiv Khori", trip:"Round trip", budget:"", secret:"excluded"}));
  assert.equal(taxi.pathname, "/919797698088");
  const msg = taxi.searchParams.get("text");
  assert.match(msg, /local taxi/);
  assert.match(msg, /Pickup location: Katra station/);
  assert.match(msg, /Drop-off or destinations: Shiv Khori/);
  assert.match(msg, /Number of travellers: 4/);
  assert.doesNotMatch(msg, /secret|excluded|Approximate budget/);
  assert.match(new URL(localWhatsAppUrl("guide", {help:"Full Yatra trek assistance", places:"A & B"})).searchParams.get("text"), /Places you wish to visit: A & B/);
  assert.match(new URL(localWhatsAppUrl("hotel", {checkin:"2027-01-12", checkout:"2027-01-13"})).searchParams.get("text"), /Check-out date: 2027-01-13/);
  for (const service of ["guide", "taxi", "hotel"]) assert.equal(new URL(localWhatsAppUrl(service)).pathname, "/919797698088");
});

test("booking CTA labels distinguish travel guide, local taxi and hotel", () => {
  assert.equal(localServices.guide.booking, "Book Travel Guide");
  assert.equal(localServices.taxi.booking, "Book Local Taxi");
  assert.equal(localServices.hotel.booking, "Book Local Hotel");
});

test("consultation advertises the agreed ₹100 fee and sends only its entered planning details to the local contact", () => {
  assert.equal(localServices.consultation.fee, 100);
  const url = new URL(localWhatsAppUrl("consultation", {origin:"Delhi", help:"Complete Yatra planning", dates:"", questions:"Train and hotel options"}));
  assert.equal(url.pathname, "/919797698088");
  const text = url.searchParams.get("text");
  assert.match(text, /₹100 local travel planning consultation/);
  assert.match(text, /Travelling from: Delhi/);
  assert.match(text, /Questions or preferences: Train and hotel options/);
  assert.doesNotMatch(text, /Tentative travel dates:/);
});


test("every local service page offers the other three booking services", () => {
  for (const service of ["guide", "taxi", "hotel", "consultation"]) {
    const other = otherLocalServices(service);
    assert.equal(other.length, 3);
    assert.ok(!other.includes(service));
    assert.deepEqual(new Set([...other, service]), new Set(Object.keys(localServices)));
  }
});
