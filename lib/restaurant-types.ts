export type RestaurantVisit = {
  restaurant: { id: string; name: string; description: string | null; aboutQuote: string | null; address: string | null; phone: string | null; email: string | null; hours: string | null; accentColor: string | null; glassColor: string | null; templateKey: string | null; templateStartsAt: string | null; templateEndsAt: string | null; heroImageUrl: string | null; heroSecondImageUrl: string | null; storyImageUrl: string | null }
  table: { number: string; latitude: number | null; longitude: number | null }
}
export type GuestAccess = { table: string; token: string }
