<script setup lang="ts">
import { STAR } from '../api'
import type { Hotel } from '../types'

defineProps<{ hotel: Hotel }>()
defineEmits<{ close: [] }>()

// Move keyboard focus into the dialog when it opens.
const vFocus = { mounted: (el: HTMLElement) => el.focus() }
</script>

<template>
    <!-- Only the close button dismisses this (no backdrop click / Esc), per FR-07. -->
    <div class="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
        <section role="dialog" aria-modal="true" :aria-label="`${hotel.name} reviews`" class="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg bg-white p-6">
            <button v-focus aria-label="Close" class="absolute top-3 right-3 text-2xl leading-none" @click="$emit('close')">✕</button>
            <h2 class="mb-4 pr-8 text-2xl font-bold">{{ hotel.name }}</h2>

            <!-- Gold stars fill to the average score; replays each time the dialog mounts. -->
            <div class="mb-6 text-center">
                <div class="relative mx-auto w-max">
                    <div class="flex opacity-25 grayscale">
                        <img v-for="i in 5" :key="i" :src="STAR" alt="" class="size-10">
                    </div>
                    <div class="fill absolute inset-0 overflow-hidden" :style="{ '--fill': `${(hotel.rating / 5) * 100}%` }">
                        <div class="flex w-max">
                            <img v-for="i in 5" :key="i" :src="STAR" alt="" class="size-10">
                        </div>
                    </div>
                </div>
                <p class="mt-2 text-xl font-bold">{{ hotel.rating.toFixed(1) }} / 5</p>
            </div>

            <ul class="space-y-3">
                <li v-for="r in hotel.reviews" :key="r.user + r.date" class="rounded border p-3">
                    <div class="flex justify-between font-semibold">
                        <span>{{ r.user }}</span>
                        <span>{{ r.rating }} ★</span>
                    </div>
                    <time class="text-sm text-gray-500">{{ r.date }}</time>
                    <p class="mt-1">{{ r.comment }}</p>
                </li>
            </ul>
        </section>
    </div>
</template>

<style scoped>
.fill {
    width: var(--fill);
    animation: fill 1.5s ease-out;
}

@keyframes fill {
    from { width: 0; }
}
</style>
