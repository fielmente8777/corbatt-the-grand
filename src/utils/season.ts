// New Year 2027 push. Everything "New Year first" on the site switches itself off
// when the stay is over (end of 1 January 2027, India time).
export const NEW_YEAR_ENDS = new Date("2027-01-01T23:59:59+05:30").getTime();
export const isNewYearSeason = (now: number = Date.now()) => now <= NEW_YEAR_ENDS;

export const NEW_YEAR_STAY = {
  checkIn: "2026-12-30",
  checkOut: "2027-01-01",
  label: "30 December 2026 – 1 January 2027",
  page: "https://corbettthegrand.com/new-year-2027",
};
export const NEW_YEAR_WHATSAPP_TEXT =
  "Hello! I’m interested in the New Year stay at Corbett The Grand from 30 December 2026 to 1 January 2027. Could you share availability and rates?";
