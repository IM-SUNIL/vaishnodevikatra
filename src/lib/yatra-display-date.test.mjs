import test from "node:test";
import assert from "node:assert/strict";
import { yatraDisplayDate } from "./yatra-display-date.mjs";

test("the displayed date follows India midnight rather than UTC", () => {
  assert.equal(yatraDisplayDate(new Date("2027-01-02T18:29:59Z")), "2 January 2027");
  assert.equal(yatraDisplayDate(new Date("2027-01-02T18:30:00Z")), "3 January 2027");
  assert.equal(yatraDisplayDate(new Date("2026-12-31T18:30:00Z")), "1 January 2027");
});
