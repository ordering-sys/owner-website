export type RestaurantVisit = {
  restaurant: { id: string; name: string; description: string | null; address: string | null; phone: string | null; email: string | null; hours: string | null }
  table: { number: string; latitude: number | null; longitude: number | null }
}
export type GuestAccess = { table: string; token: string }
