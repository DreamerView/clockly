import SunCalc from "suncalc";

/**
 * Возвращает sunrise как строку HH:MM
 */
export function getSunriseString(lat, lon, date = new Date()) {
  const newLat = Number(lat);
  const newLon = Number(lon);

  console.log(lat)

  // Защита от NaN
  if (isNaN(newLat) || isNaN(newLon)) return "";

  const times = SunCalc.getTimes(date, newLat, newLon);

  if (!times.sunrise || isNaN(times.sunrise.getTime())) return "";

  const d = times.sunrise;

  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");

  return `${hh}:${mm}`;
}
