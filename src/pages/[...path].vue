<script setup lang="ts">
import { useHead, useSeoMeta } from '@unhead/vue'

defineOptions({
  name: 'NotFoundPage',
})

useSeoMeta({
  title: 'Страница не найдена | MG Бетон',
  description: 'Такой страницы нет. Перейдите на главную или в каталог бетона и керамзита MG Бетон.',
})

useHead({
  meta: [
    { name: 'robots', content: 'noindex, follow' },
  ],
})

const links = [
  { to: '/', label: 'Бетон с доставкой' },
  { to: '/keramzit', label: 'Керамзит' },
  { to: '/services', label: 'Услуги' },
  { to: '/articles', label: 'Статьи' },
  { to: '/contacts', label: 'Контакты' },
]
</script>

<template>
  <section class="py-20">
    <div class="mx-auto px-4 text-center max-w-3xl">
      <p class="text-6xl text-gray-300 font-bold">
        404
      </p>
      <h1 class="text-3xl font-bold mt-4">
        Страница не найдена
      </h1>
      <p class="text-black/60 mt-4">
        Возможно, ссылка устарела или такой страницы нет. Выберите нужный раздел:
      </p>
      <nav class="mt-8 flex flex-wrap gap-3 justify-center">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="px-5 py-3 border border-gray-300 rounded-lg transition hover:bg-gray-100"
        >
          {{ link.label }}
        </RouterLink>
      </nav>
    </div>
  </section>
</template>
