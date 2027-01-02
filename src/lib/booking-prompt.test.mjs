import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const layout = readFileSync(new URL("../app/layout.js", import.meta.url), "utf8");
const popup = readFileSync(new URL("../components/LocalBookingPopup.jsx", import.meta.url), "utf8");

test("popup belongs to the shared root layout, starts on each document load and has no cross-load suppression", () => {
  assert.equal((layout.match(/<LocalBookingPopup\s*\/>/g) ?? []).length, 1);
  assert.match(popup, /window\.setTimeout\(\(\) => setOpen\(true\), 300\)/);
  assert.match(popup, /clearTimeout\(timer\);\s*\}, \[\]\)/);
  assert.doesNotMatch(popup, /localStorage|sessionStorage|usePathname|shownInMemory|key=\{pathname\}/);
});

test("dismissal remains component-local state and the popup offers accessible close actions", () => {
  assert.match(popup, /const \[open, setOpen\] = useState\(false\)/);
  assert.match(popup, /if \(!open\) return null/);
  assert.match(popup, /aria-label="Dismiss local booking popup" onClick=\{\(\) => setOpen\(false\)\}/);
  assert.match(popup, /event\.key === "Escape"\) setOpen\(false\)/);
});
