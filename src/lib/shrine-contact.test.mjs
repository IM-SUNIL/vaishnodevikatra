import test from "node:test";
import assert from "node:assert/strict";
import { shrineContacts } from "./shrine-contact.mjs";

test("Board contact labels and tap-to-call values match verified numbers", () => {
  assert.deepEqual(shrineContacts.tollFree, { value: "1800-180-7212", href: "tel:18001807212" });
  assert.deepEqual(shrineContacts.callCentre, { value: "01991-234804", href: "tel:+911991234804" });
  assert.deepEqual(shrineContacts.katraControlRoom, { value: "9797477777", href: "tel:+919797477777" });
  assert.equal(shrineContacts.enquiriesEmail.href, "mailto:" + shrineContacts.enquiriesEmail.value);
});
