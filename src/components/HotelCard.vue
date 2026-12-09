<script setup lang="ts">
import { ref } from 'vue'
import { imageUrl } from '../api'
import type { Hotel } from '../types'

const props = defineProps<{ hotel: Hotel; images: number; price: string }>()
defineEmits<{ review: [] }>()

// Current photo (1-based); wraps around at both ends.
const photo = ref(1)
const move = (step: number) => (photo.value = ((photo.value - 1 + step + props.images) % props.images) + 1)
</script>

<template>
    <article class="flex w-64 shrink-0 flex-col overflow-hidden rounded-lg border shadow">
        <div v-if="images" class="relative">
            <img :src="imageUrl(hotel.name, photo)" :alt="`${hotel.name}, photo ${photo}`" class="h-40 w-full object-cover">
            <button aria-label="Previous photo" class="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-black/50 px-2 text-white" @click="move(-1)">‹</button>
            <button aria-label="Next photo" class="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-black/50 px-2 text-white" @click="move(1)">›</button>
            <span class="absolute right-2 bottom-2 rounded bg-black/60 px-2 text-sm text-white">{{ photo }}/{{ images }}</span>
        </div>

        <div class="flex flex-1 flex-col gap-1 p-4">
            <h2 class="text-lg font-bold">{{ hotel.name }}</h2>
            <p>{{ hotel.distance }} km away</p>
            <p>Rating {{ hotel.rating.toFixed(1) }} ({{ hotel.reviews.length }} reviews)</p>
            <p>{{ hotel.amenities.length }} amenities</p>
            <p class="mt-auto text-xl font-bold">{{ price }}</p>
            <button class="mt-2 rounded bg-teal-700 py-2 text-white" @click="$emit('review')">Review</button>
        </div>
    </article>
</template>
