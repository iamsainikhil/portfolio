const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/**
 * Firestore document id from a date, matching the legacy Angular
 * format: Month-Day-Year-Hours-Minutes (plus seconds when asked).
 */
export function timestampDocId(
  date = new Date(),
  { seconds = false }: { seconds?: boolean } = {},
): string {
  const parts: Array<string | number> = [
    MONTH_NAMES[date.getMonth()],
    date.getDate(),
    date.getFullYear(),
    date.getHours(),
    date.getMinutes(),
  ];
  if (seconds) parts.push(date.getSeconds());
  return parts.join("-");
}
