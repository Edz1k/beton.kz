<script setup lang="ts">
import { computed, ref } from 'vue'

const a = ref<number | null>(null)
const b = ref<number | null>(null)
const c = ref<number | null>(null)
const d = ref<number | null>(null)
const e = ref<number | null>(null)

function isPositiveNumber(value: number | null): value is number {
  return typeof value === 'number' && value > 0
}

const volume = computed(() => {
  const lengthA = a.value
  const lengthB = b.value
  const heightC = c.value
  const widthD = d.value
  const lengthE = e.value

  if (!isPositiveNumber(lengthA) || !isPositiveNumber(lengthB) || !isPositiveNumber(heightC) || !isPositiveNumber(widthD) || !isPositiveNumber(lengthE))
    return '0'

  const height = heightC / 100
  const width = widthD / 100
  const totalLength = 2 * lengthA + 3 * lengthB + lengthE
  const result = totalLength * height * width
  return result.toFixed(2)
})
</script>

<template>
  <div class="mx-auto px-4 py-10 max-w-7xl">
    <div class="flex flex-col-reverse gap-8 items-center md:flex-row">
      <!-- Левая колонка -->
      <div class="w-full space-y-5 md:w-1/2">
        <h2 class="text-xl text-gray-800 font-semibold">
          Введите размеры конструкции
        </h2>
        <div class="gap-4 grid">
          <input
            v-model.number="a"
            type="number"
            name="foundation-variant-4-length-a"
            aria-label="Длина ленты A в метрах"
            min="0"
            step="0.01"
            inputmode="decimal"
            placeholder="Длина ленты A (м)"
            class="p-3 border rounded-md shadow-sm transition-[border-color,box-shadow] focus:outline-none focus-visible:ring-2 focus-visible:ring-main"
          >
          <input
            v-model.number="b"
            type="number"
            name="foundation-variant-4-length-b"
            aria-label="Длина ленты B в метрах"
            min="0"
            step="0.01"
            inputmode="decimal"
            placeholder="Длина ленты B (м)"
            class="p-3 border rounded-md shadow-sm transition-[border-color,box-shadow] focus:outline-none focus-visible:ring-2 focus-visible:ring-main"
          >
          <input
            v-model.number="c"
            type="number"
            name="foundation-variant-4-height-c"
            aria-label="Высота ленты C в сантиметрах"
            min="0"
            step="1"
            inputmode="decimal"
            placeholder="Высота ленты C (см)"
            class="p-3 border rounded-md shadow-sm transition-[border-color,box-shadow] focus:outline-none focus-visible:ring-2 focus-visible:ring-main"
          >
          <input
            v-model.number="d"
            type="number"
            name="foundation-variant-4-width-d"
            aria-label="Ширина ленты D в сантиметрах"
            min="0"
            step="1"
            inputmode="decimal"
            placeholder="Ширина ленты D (см)"
            class="p-3 border rounded-md shadow-sm transition-[border-color,box-shadow] focus:outline-none focus-visible:ring-2 focus-visible:ring-main"
          >
          <input
            v-model.number="e"
            type="number"
            name="foundation-variant-4-length-e"
            aria-label="Длина ленты E в метрах"
            min="0"
            step="0.01"
            inputmode="decimal"
            placeholder="Длина ленты E (м)"
            class="p-3 border rounded-md shadow-sm transition-[border-color,box-shadow] focus:outline-none focus-visible:ring-2 focus-visible:ring-main"
          >
        </div>
        <p class="text-lg text-gray-900 font-semibold">
          Итого: <span class="text-main">{{ volume }} м³</span>
        </p>
      </div>

      <!-- Правая колонка: Картинка -->
      <div class="rounded-xl bg-gray-50 flex w-full items-center justify-center md:w-1/2">
        <img
          src="https://optim.tildacdn.pro/tild3033-6163-4134-b939-326262303834/-/resize/720x/-/format/webp/4.jpg.webp"
          alt="Ленточный фундамент с внутренним элементом"
          width="720"
          height="480"
          loading="lazy"
          class="h-full max-w-full object-cover"
        >
      </div>
    </div>
  </div>
</template>
