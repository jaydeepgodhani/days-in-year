/**
 * Calculates the number of full days that have passed since January 1st of the current year.
 *
 * @param asPercentage - If `true`, returns the elapsed days as a percentage of the total year (rounded to 2 decimal places). Defaults to `false`.
 * @returns The number of days passed, or the percentage of the year elapsed.
 */
export function getDaysPassed(asPercentage?: boolean): number;

/**
 * Calculates the number of days remaining in the current calendar year.
 *
 * @param asPercentage - If `true`, returns the remaining days as a percentage of the total year (rounded to 2 decimal places). Defaults to `false`.
 * @returns The number of days remaining, or the percentage of the year remaining.
 */
export function getDaysRemaining(asPercentage?: boolean): number;
