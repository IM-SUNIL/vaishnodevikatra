// This is the current calendar date in Katra, not the date a status was verified.
export function yatraDisplayDate(now = new Date()) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata", day: "numeric", month: "long", year: "numeric",
  }).format(now);
}
