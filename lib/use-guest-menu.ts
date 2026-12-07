'use client'

import { useRestaurant } from '@/components/site/RestaurantProvider'

// The menu arrives with the restaurant visit in one server call (RestaurantProvider →
// getRestaurantPage), so the QR is verified once per page load instead of twice.
export function useGuestMenu() {
  return useRestaurant().menu
}
