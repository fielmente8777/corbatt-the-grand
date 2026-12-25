// Date -> "YYYY-MM-DD" in the visitor's own time zone.
// (toISOString() converts to UTC first, so 30 Dec picked in India was sent as 29 Dec.)
export const toLocalDateString = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};
