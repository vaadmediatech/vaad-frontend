/** Board summary returned for each entry in a user's watchlist. */
export type WatchedBoard = {
  watchedAt: string
  billboard: {
    _id: string
    mediaType: string
    productType: string
    locationAddress: string
    city: string
    state: string
    bookable: boolean
  } | null
}
