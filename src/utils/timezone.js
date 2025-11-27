// utils/timezone.js

/**
 * Возвращает текущее время в указанном timezone в формате HH:MM
 * @param {string} tz - например: "Asia/Almaty"
 * @returns {string} - "14:32"
 */
export function getTimezoneTimeString(tz) {
  const now = new Date();

  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
  });

  const parts = formatter.formatToParts(now);

  const hh = parts.find(p => p.type === "hour").value;
  const mm = parts.find(p => p.type === "minute").value;

  return `${hh}:${mm}`;
}
