import { useSyncExternalStore } from 'react'

// Pointer-driven effects (tilt, parallax) only make sense with a real mouse,
// and must stay off when the guest asked the OS to reduce motion.
const QUERY = '(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)'

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

const getSnapshot = () => window.matchMedia(QUERY).matches
// The server never knows the device, so it renders the still version first.
const getServerSnapshot = () => false

export function useFinePointerMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
