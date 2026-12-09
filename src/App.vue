<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { getHotels, getImageCounts, getRates } from './api'
import HotelCard from './components/HotelCard.vue'
import ReviewDialog from './components/ReviewDialog.vue'
import type { Hotel } from './types'

const hotels = ref<Hotel[]>([])
const imageCounts = ref<Record<string, number>>({})
const rates = ref<Record<string, number>>({ USD: 1 })
const error = ref('')
const selected = ref<Hotel | null>(null)

const sorts = {
    Distance: (a, b) => a.distance - b.distance,
    Price: (a, b) => a.price - b.price,
    Rating: (a, b) => b.rating - a.rating,
} satisfies Record<string, (a: Hotel, b: Hotel) => number>

const sortBy = ref<keyof typeof sorts>('Distance')
const currency = ref('USD')

// Sorting uses the USD price, so changing currency never changes the order.
const sorted = computed(() => [...hotels.value].sort(sorts[sortBy.value]))
const price = (h: Hotel) => `$${Math.round(h.price * (rates.value[currency.value] ?? 1))} ${currency.value}`

onMounted(async () => {
    try {
        ;[hotels.value, imageCounts.value, rates.value] = await Promise.all([getHotels(), getImageCounts(), getRates()])
    } catch {
        error.value = 'Could not load hotels. Please try again later.'
    }
})
</script>

<template>
    <main class="p-6">
        <h1 class="mb-6 text-3xl font-bold">WebWanderer Hotels</h1>

        <div class="mb-6 flex gap-6 font-semibold">
            <label>
                Sort by
                <select v-model="sortBy" class="ml-2 rounded border px-2 py-1">
                    <option v-for="(_, name) in sorts" :key="name">{{ name }}</option>
                </select>
            </label>
            <label>
                Currency
                <select v-model="currency" class="ml-2 rounded border px-2 py-1">
                    <option v-for="(_, code) in rates" :key="code">{{ code }}</option>
                </select>
            </label>
        </div>

        <p v-if="error" role="alert" class="text-red-600">{{ error }}</p>

        <div class="flex gap-4 overflow-x-auto pb-4">
            <HotelCard
                v-for="hotel in sorted"
                :key="hotel.id"
                :hotel
                :images="imageCounts[hotel.name] ?? 0"
                :price="price(hotel)"
                @review="selected = hotel"
            />
        </div>

        <ReviewDialog v-if="selected" :hotel="selected" @close="selected = null" />
    </main>
</template>
