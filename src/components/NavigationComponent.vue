<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'

defineOptions({ name: 'NavigationComponent' })

const route = useRoute()

const links = [
  { label: 'Главная', href: '/' },
  { label: 'Керамзит', href: '/keramzit' },
  { label: 'Бетонный насос', href: '/services' },
  { label: 'Monolith', href: '/monolith' },
  { label: 'Контакты', href: '/contacts' },
  { label: 'Гид', href: '/articles' },
]

const isOpen = ref(false)
</script>

<template>
  <header class="text-textColor py-4 border-b border-concrete bg-white/90 shadow-sm top-0 sticky z-50 backdrop-blur-xs">
    <div class="mx-auto px-4 flex h-16 items-center justify-between md:px-8 container">
      <!-- Логотип -->
      <RouterLink to="/" class="flex gap-2 items-center animate-fade-in" aria-label="На главную">
        <img
          src="/logo.webp"
          alt="Логотип MEGA BETON"
          width="160"
          height="160"
          class="h-20 w-auto scale-160 transition-transform duration-300 object-contain hover:scale-180"
        >
      </RouterLink>

      <!-- Навигация (desktop) -->
      <div class="flex flex-col w-[80%]">
        <!-- Контакты (desktop только) -->
        <div class="mb-2 pb-2 border-b border-concrete hidden lg:block">
          <ul class="text-sm flex justify-between">
            <li>РК, г. Алматы, Улица Казыбаева, 262</li>
            <li>
              <a href="tel:+77751442023" class="flex items-center focus:outline-none hover:underline focus-visible:ring-2 focus-visible:ring-main">
                <div class="i-mdi:phone text-main mr-2" aria-hidden="true" />+7 775 144 20 23
              </a>
            </li>
            <li><a href="mailto:megabeton@mail.ru" class="transition-colors focus:outline-none hover:underline focus-visible:ring-2 focus-visible:ring-main">megabeton@mail.ru</a></li>
          </ul>
        </div>

        <!-- Ссылки (desktop) -->
        <nav class="text-base gap-10 hidden justify-end md:flex">
          <RouterLink
            v-for="link in links"
            :key="link.href"
            :to="link.href"
            class="transition-colors duration-300 relative hover:text-main focus:outline-none after:bg-main after:h-0.5 after:w-0 after:content-[''] focus-visible:ring-2 focus-visible:ring-main after:transition-[width] after:duration-300 after:left-0 after:absolute hover:after:w-full after:-bottom-1"
            :class="route.path === link.href ? 'text-main font-medium after:w-full' : ''"
          >
            {{ link.label }}
          </RouterLink>
        </nav>
      </div>

      <!-- Кнопка бургера (mobile) -->
      <button
        class="text-2xl transition-transform focus:outline-none md:hidden focus-visible:ring-2 focus-visible:ring-main"
        :aria-label="isOpen ? 'Закрыть меню' : 'Открыть меню'"
        aria-controls="mobile-navigation"
        :aria-expanded="isOpen"
        @click="isOpen = !isOpen"
      >
        <div class="i-mdi:menu" aria-hidden="true" />
      </button>
    </div>

    <!-- Мобильное меню -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <nav
        v-show="isOpen"
        id="mobile-navigation"
        class="text-base mx-auto px-4 pb-4 pt-2 border-t border-concrete bg-white/95 flex flex-col gap-2 backdrop-blur-sm container md:hidden"
        aria-label="Мобильная навигация"
      >
        <RouterLink
          v-for="link in links"
          :key="link.href"
          :to="link.href"
          class="transition-colors hover:text-main focus:outline-none focus-visible:ring-2 focus-visible:ring-main"
          @click="isOpen = false"
        >
          {{ link.label }}
        </RouterLink>

        <!-- Контакты (mobile) -->
        <div class="text-sm text-gray-700 mt-4 pt-3 border-t border-concrete">
          <div>РК, г. Алматы, Улица Казыбаева, 262</div>
          <a href="tel:+77751442023" class="mt-1 flex items-center focus:outline-none hover:underline focus-visible:ring-2 focus-visible:ring-main">
            <div class="i-mdi:phone text-main mr-2" aria-hidden="true" />+7 775 144 20 23
          </a>
          <a href="mailto:megabeton@mail.ru" class="mt-1 block focus:outline-none hover:underline focus-visible:ring-2 focus-visible:ring-main">
            megabeton@mail.ru
          </a>
        </div>
      </nav>
    </transition>
  </header>
</template>
