/*
 * Which New Year we are celebrating, and how long until it starts.
 *
 * From July onwards the template counts down to next year's January 1; from January to
 * June it celebrates the year that has just begun. Times are the guest's local midnight.
 * Pure functions of `now`, so they are easy to test and identical on server and client
 * except in the minutes around a year boundary (callers render the live part client-side).
 */

export function celebrationYear(now: Date): number {
  return now.getMonth() >= 6 ? now.getFullYear() + 1 : now.getFullYear()
}

export type Countdown = { days: number; hours: number; minutes: number; seconds: number }

/** Time left until local midnight on January 1 of the celebrated year, or null once it has arrived. */
export function countdownTo(now: Date): Countdown | null {
  const midnight = new Date(celebrationYear(now), 0, 1, 0, 0, 0, 0)
  const left = Math.floor((midnight.getTime() - now.getTime()) / 1000)
  if (left <= 0) return null
  return {
    days: Math.floor(left / 86400),
    hours: Math.floor((left % 86400) / 3600),
    minutes: Math.floor((left % 3600) / 60),
    seconds: left % 60,
  }
}

/** The first week of January: the hero adds a fireworks finale. */
export function isCelebrationWeek(now: Date): boolean {
  return now.getMonth() === 0 && now.getDate() <= 7
}
