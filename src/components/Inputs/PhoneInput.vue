<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  id?: string
  label?: string
  name?: string
  placeholder?: string
  autocomplete?: string
}>(), {
  label: 'Номер телефона',
  name: 'phone',
  placeholder: 'Номер телефона',
  autocomplete: 'tel',
})

const phone = defineModel<string>()
const fallbackId = useId()
</script>

<template>
  <div class="w-full relative">
    <div
      aria-hidden="true"
      class="i-mdi:phone text-xl text-gray-400 transition-colors duration-300 left-4 top-1/2 absolute peer-focus:text-accent -translate-y-1/2"
    />

    <label :for="props.id || fallbackId" class="sr-only">{{ props.label }}</label>
    <input
      :id="props.id || fallbackId"
      v-model="phone"
      v-bind="$attrs"
      :name="props.name"
      :autocomplete="props.autocomplete"
      :placeholder="props.placeholder"
      type="tel"
      inputmode="tel"
      pattern="\\+?[0-9\\s()\\-]{10,20}"
      class="peer text-lg text-textColor py-3 pl-12 pr-4 border border-concrete rounded-lg w-full transition-[border-color,box-shadow] duration-300 focus:outline-none hover:border-main focus-visible:ring-2 focus-visible:ring-main hover:shadow-md"
    >
  </div>
</template>
