export function getTimezoneDate(tz) {
  const now = new Date();

  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const parts = formatter.formatToParts(now);

  const h = Number(parts.find(p => p.type === "hour").value);
  const m = Number(parts.find(p => p.type === "minute").value);
  const s = Number(parts.find(p => p.type === "second").value);

  const local = new Date();
  local.setHours(h, m, s, 0);

  return local;
}