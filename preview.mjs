import { dateInTaipei, day, upcoming } from "./core/src/calendar.mjs";

const today = dateInTaipei();
const dates = [day(today), ...upcoming(today, {}, 31, 31)];
for (const entry of dates) {
  const events = [entry.holiday, ...(entry.date === today ? entry.campus : entry.start)].filter(Boolean);
  if (events.length || entry.date === today)
    console.log(entry.date, events.join("、") || "沒有收錄的節日或校務活動");
}
