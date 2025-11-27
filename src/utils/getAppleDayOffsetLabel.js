export function getAppleDayOffsetLabel(targetTZ) {
  // Получаем временную зону пользователя автоматически
  const userTZ = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const now = new Date();

  // 1. Локальное время пользователя
  const localParts = new Intl.DateTimeFormat("en-US", {
    timeZone: userTZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const local = new Date(
    `${localParts[4].value}-${localParts[0].value}-${localParts[2].value}T${localParts[6].value}:${localParts[8].value}:${localParts[10].value}`
  );

  // 2. Время целевого города
  const targetParts = new Intl.DateTimeFormat("en-US", {
    timeZone: targetTZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const target = new Date(
    `${targetParts[4].value}-${targetParts[0].value}-${targetParts[2].value}T${targetParts[6].value}:${targetParts[8].value}:${targetParts[10].value}`
  );

  // 3. Разница в часах
  const diffHours = Math.round((target - local) / (1000 * 60 * 60));

  // 4. Разница в днях
  const diffDays = Math.round(
    (new Date(target.toDateString()) - new Date(local.toDateString())) /
      (1000 * 60 * 60 * 24)
  );

  // 5. Day label
  let label = "";
  if (diffDays === 0) label = "Today";
  else if (diffDays === 1) label = "Tomorrow";
  else if (diffDays === -1) label = "Yesterday";
  else {
    label = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
    }).format(target);
  }

  // 6. Offset (+Xh / -Xh)
  if (diffHours > 0) label += ` +${diffHours}h`;
  else if (diffHours < 0) label += ` ${diffHours}h`;
  else label += " +0h";

  return label;
}