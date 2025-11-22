export function getRentalDays(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const msInDay = 1000 * 60 * 60 * 24;
  return Math.round((end - start) / msInDay);
}
