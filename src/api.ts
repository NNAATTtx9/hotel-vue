import type { Hotel } from './types'

const API = '/webwanderer/module_d_api.php'
const PICS = '/webwanderer/pics/'
export const STAR = '/webwanderer/rating.svg'

async function request(url: string) {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Request failed (${res.status}): ${url}`)
    return res
}

const getJson = async <T>(url: string): Promise<T> => (await request(url)).json()

/** Hotels with the average review score added as `rating`. */
export async function getHotels(): Promise<Hotel[]> {
    const { hotels } = await getJson<{ hotels: Omit<Hotel, 'rating'>[] }>(`${API}/hotel.json`)
    return hotels.map((h) => ({
        ...h,
        rating: h.reviews.reduce((sum, r) => sum + r.rating, 0) / (h.reviews.length || 1),
    }))
}

/** Exchange rates from USD, e.g. { USD: 1, SGD: 1.35 }. */
export const getRates = async () =>
    (await getJson<{ rates: Record<string, number> }>(`${API}/exchange.json`)).rates

/** Number of photos per hotel, read from the pics folder listing ("Hotel Name_1.jpg" ...). */
export async function getImageCounts() {
    const html = await (await request(PICS)).text()
    const counts: Record<string, number> = {}
    for (const [, file = ''] of html.matchAll(/href="([^"?/]+\.jpe?g)"/gi)) {
        const name = decodeURIComponent(file).replace(/_\d+\.jpe?g$/i, '')
        counts[name] = (counts[name] ?? 0) + 1
    }
    return counts
}

export const imageUrl = (hotel: string, n: number) => PICS + encodeURIComponent(`${hotel}_${n}.jpg`)
