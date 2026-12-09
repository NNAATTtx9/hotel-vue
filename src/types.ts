export interface Review {
    user: string
    rating: number
    comment: string
    date: string
}

export interface Hotel {
    id: number
    name: string
    distance: number
    price: number
    amenities: string[]
    reviews: Review[]
    /** Average review score, added by the client (not in the API). */
    rating: number
}
