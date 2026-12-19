import { dateInTaipei, calendarText, day, shift } from "./core/src/calendar.mjs";

const today = dateInTaipei();
console.log(calendarText(today));
for (let i = 1; i <= 31; i++) {
  const d = day(shift(today, i));
  if (d.holiday || d.start.length) console.log(d.date, [d.holiday, ...d.start].filter(Boolean).join("、"));
}
