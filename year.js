/**
 * Calculates the total number of days in the current calendar year.
 *
 * @returns {number} 366 if the current year is a leap year, otherwise 365.
 */
function getTotalDays() {
  const year = new Date().getFullYear();
  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  return isLeap ? 366 : 365;
}

/**
 * Calculates the number of full days that have passed since January 1st of the current year.
 *
 * @param {boolean} [asPercentage=false] - If `true`, returns the elapsed days as a percentage of the total year (rounded to 2 decimal places).
 * @returns {number} The number of days passed, or the percentage of the year elapsed.
 */
export function getDaysPassed(asPercentage = false) {
  const now = new Date();
  const startOfYear = Date.UTC(now.getFullYear(), 0, 1);
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const msPerDay = 1000 * 60 * 60 * 24;
  const daysPassed = Math.floor((today - startOfYear) / msPerDay);
  return returnFunction(daysPassed, asPercentage);
}

/**
 * Calculates the number of days remaining in the current calendar year.
 *
 * @param {boolean} [asPercentage=false] - If `true`, returns the remaining days as a percentage of the total year (rounded to 2 decimal places).
 * @returns {number} The number of days remaining, or the percentage of the year remaining.
 */
export function getDaysRemaining(asPercentage = false) {
  const totalDays = getTotalDays();
  const remainingDays = totalDays - getDaysPassed();
  return returnFunction(remainingDays, asPercentage);
}

function returnFunction(value, param) {
  if (typeof param !== "boolean") return value;
  if (!param) return value;
  else {
    const totalDays = getTotalDays();
    const valueAsPercentage = (value * 100) / totalDays;
    return Math.round((valueAsPercentage + Number.EPSILON) * 100) / 100;
  }
}
