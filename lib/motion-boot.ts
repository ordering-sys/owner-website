/*
 * Motion profile for seasonal decoration, decided before the first paint.
 *
 * "lite" is chosen for touch devices and low-power hardware (≤ 4 CPU cores, ≤ 4 GB
 * memory, or Data Saver). In lite, app/seasonal.css stops animations inside SVG artwork
 * (those repaint on the main thread every frame) and drops blur filters and full-screen
 * dust layers, keeping only cheap composited motion (falling snow/confetti, swinging
 * ornaments, fireworks). Desktops with headroom get "full".
 *
 * MOTION_BOOT_SCRIPT runs inline in <head>, like the theme script, so a phone never
 * starts the heavy version. resolveMotionProfile() is the same rule for tests and code.
 */

export type MotionProfile = 'full' | 'lite'

type DeviceHints = {
  coarsePointer: boolean
  cores?: number
  memoryGb?: number
  saveData?: boolean
}

export function resolveMotionProfile({ coarsePointer, cores, memoryGb, saveData }: DeviceHints): MotionProfile {
  if (coarsePointer || saveData) return 'lite'
  if (cores !== undefined && cores <= 4) return 'lite'
  if (memoryGb !== undefined && memoryGb <= 4) return 'lite'
  return 'full'
}

/** Same rule as resolveMotionProfile, self-contained for an inline <head> script. */
export const MOTION_BOOT_SCRIPT = `(function(){try{var n=navigator,c=n.connection,lite=window.matchMedia("(pointer: coarse)").matches||!!(c&&c.saveData)||(n.hardwareConcurrency>0&&n.hardwareConcurrency<=4)||(n.deviceMemory>0&&n.deviceMemory<=4);document.documentElement.setAttribute("data-motion",lite?"lite":"full")}catch(e){}})()`
