<script setup lang="ts">
import { useSeoMeta } from '@unhead/vue'
import { defineWebPage, useSchemaOrg } from '@vueuse/schema-org'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

defineOptions({ name: 'MonolithPage' })

useSeoMeta({
  title: 'Monolith — бетон по лучшей цене в Алматы от MG Бетон',
  description: 'Monolith — приложение, где бетонные заводы Алматы соревнуются за ваш заказ. Закрытые предложения под ключ с доставкой и насосом, оплата при получении.',
  ogTitle: 'Monolith — заводы соревнуются за ваш заказ бетона',
  ogDescription: 'Опишите заказ — заводы пришлют закрытые цены под ключ. Проект команды MG Бетон.',
  ogUrl: 'https://mg-beton.kz/monolith',
  ogImage: 'https://mg-beton.kz/monolith/client-order.webp',
  twitterCard: 'summary_large_image',
})

useSchemaOrg([
  defineWebPage({
    name: 'Monolith — бетон по лучшей цене от MG Бетон',
    description: 'Приложение для заказа бетона: заводы Алматы присылают закрытые цены, вы выбираете лучшую.',
    url: 'https://mg-beton.kz/monolith',
  }),
])

const WHATSAPP = '77751442023'
const plantLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Здравствуйте! Хотим подключить наш завод к Monolith.')}`

/* ── Демо заявки: предложения появляются по одному, лучшая цена поднимается наверх ── */
const demoBids = [
  { plant: 'Завод А', km: 12.4, rating: 4.7, total: 268000 },
  { plant: 'Завод Б', km: 6.1, rating: 4.9, total: 259500 },
  { plant: 'Завод В', km: 1.8, rating: 5.0, total: 252000 },
  { plant: 'Завод Г', km: 9.3, rating: 4.6, total: 261000 },
]
const shown = ref(demoBids.length)
const seconds = ref(44 * 60 + 12)
let timer: ReturnType<typeof setInterval> | undefined
let tick: ReturnType<typeof setInterval> | undefined

const visibleBids = computed(() => demoBids.slice(0, shown.value).slice().sort((a, b) => a.total - b.total))
const clock = computed(() => {
  const m = Math.floor(seconds.value / 60)
  const s = seconds.value % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
})
const money = (n: number) => `${n.toLocaleString('ru-RU')} ₸`

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    return
  shown.value = 0
  timer = setInterval(() => {
    shown.value = shown.value >= demoBids.length + 2 ? 0 : shown.value + 1
  }, 1600)
  tick = setInterval(() => {
    seconds.value = seconds.value > 0 ? seconds.value - 1 : 44 * 60
  }, 1000)
})
onBeforeUnmount(() => {
  clearInterval(timer)
  clearInterval(tick)
})

const steps = [
  { icon: 'i-tabler:map-pin', title: 'Заявка за минуту', text: 'Точка на карте, марка, объём, дата и выгрузка — лотком или насосом.' },
  { icon: 'i-tabler:bell-ringing', title: 'Заводы получают push', text: 'Все заводы в радиусе доставки видят заявку и присылают закрытые цены.' },
  { icon: 'i-tabler:trophy', title: 'Вы выбираете лучшее', text: 'Цена под ключ, рейтинг, расстояние. Платите водителю при получении.' },
]

const customer = [
  'Цена под ключ: бетон, доставка и насос одной суммой',
  'Заводы не видят цены друг друга — сговора нет',
  'Номер телефона виден только выбранному заводу',
  'Бесплатно для заказчика, оплата при получении',
]
const plant = [
  'Заявки рядом с заводом без затрат на рекламу',
  'Push о новой заявке и ставка в пару касаний',
  'Цену назначаете вы — 0% комиссии на старте',
  'Маршрут к заказчику в 2ГИС одним касанием',
]
</script>

<template>
  <div class="text-[#0f1f2e] font-sans">
    <!-- ═══ Hero ═══ -->
    <section class="text-white bg-[#01192b] relative overflow-hidden">
      <div class="opacity-[0.07] pointer-events-none [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:56px_56px] inset-0 absolute" aria-hidden="true" />
      <div class="rounded-full bg-[#f46d02]/25 h-[34rem] w-[34rem] pointer-events-none right-[-8rem] top-[-10rem] absolute blur-[120px]" aria-hidden="true" />
      <div class="rounded-full bg-[#1A73E8]/20 h-[28rem] w-[28rem] pointer-events-none bottom-[-12rem] left-[-8rem] absolute blur-[120px]" aria-hidden="true" />

      <div class="mx-auto px-4 pb-20 pt-14 gap-12 grid items-center relative lg:pb-28 lg:pt-20 container lg:grid-cols-[1.05fr_1fr]">
        <FadeUp>
          <p class="text-sm text-white/85 px-3.5 py-1.5 border border-white/15 rounded-full bg-white/10 inline-flex gap-2 items-center backdrop-blur">
            <span class="rounded-full bg-[#f46d02] h-2 w-2" />
            MG Бетон представляет
          </p>
          <div class="mt-6 flex gap-4 items-center">
            <img src="/monolith/icon.png" alt="" width="72" height="72" class="rounded-2xl h-14 w-14 ring-1 ring-white/20 shadow-lg sm:h-18 sm:w-18">
            <h1 class="text-6xl leading-none tracking-tight font-extrabold whitespace-nowrap lg:text-8xl sm:text-7xl">
              Monolith<span class="ml-[0.04em] bg-[#f46d02] size-[0.18em] inline-block" aria-hidden="true" />
            </h1>
          </div>
          <p class="text-2xl leading-snug font-semibold mt-6 max-w-xl text-balance sm:text-3xl">
            Заводы Алматы соревнуются ценой за ваш заказ бетона
          </p>
          <p class="text-lg text-white/70 mt-4 max-w-lg">
            Вы описываете, сколько и куда нужно бетона. Заводы присылают закрытые цены под ключ. Вы выбираете лучшую — и платите при получении.
          </p>
          <div class="mt-9 flex flex-wrap gap-3">
            <a href="#download" class="group text-white font-semibold px-6 rounded-xl bg-[#f46d02] inline-flex gap-2 h-12 shadow-[#f46d02]/30 shadow-lg transition items-center hover:bg-[#d95f00]">
              Скачать приложение
              <span class="i-tabler:arrow-right transition group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a href="#plants" class="text-white font-semibold px-6 border border-white/20 rounded-xl bg-white/10 inline-flex h-12 transition items-center backdrop-blur hover:bg-white/20">
              Я — бетонный завод
            </a>
          </div>
        </FadeUp>

        <!-- Веер телефонов -->
        <div class="mx-auto h-[32rem] max-w-[30rem] w-full relative sm:h-[36rem]">
          <div class="w-[46%] left-0 top-12 absolute -rotate-8">
            <div class="phone">
              <img src="/monolith/client-new.webp" alt="Экран создания заявки: выбор марки бетона" width="600" height="1304" loading="lazy">
            </div>
          </div>
          <div class="w-[46%] rotate-8 right-0 top-12 absolute">
            <div class="phone">
              <img src="/monolith/client-home.webp" alt="Список заявок заказчика" width="600" height="1304" loading="lazy">
            </div>
          </div>
          <div class="w-[52%] left-1/2 top-0 absolute z-10 -translate-x-1/2">
            <div class="phone">
              <img src="/monolith/client-order.webp" alt="Предложения заводов по заявке, лучшая цена 252 000 тенге" width="600" height="1304">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ Демо заявки ═══ -->
    <section class="py-20 bg-gray-50 lg:py-28">
      <div class="mx-auto px-4 gap-12 grid items-center container lg:grid-cols-2">
        <FadeUp>
          <p class="text-sm text-[#f46d02] tracking-wider font-semibold uppercase">
            Как приходят цены
          </p>
          <h2 class="text-3xl text-[#023252] tracking-tight font-extrabold mt-3 text-balance sm:text-4xl">
            Цены падают, пока вы занимаетесь своими делами
          </h2>
          <p class="text-lg text-gray-600 mt-4">
            Заводы видят только, сколько конкурентов уже откликнулось, но не их цены. Чтобы выиграть заказ, им выгодно предложить меньше. Выбрать можно в любой момент, не дожидаясь конца приёма цен.
          </p>
          <dl class="mt-8 gap-4 grid grid-cols-3">
            <div v-for="s in [{ k: '0 ₸', v: 'для заказчика' }, { k: '15 мин–4 ч', v: 'на сбор цен' }, { k: 'М100–М500', v: 'все марки' }]" :key="s.v" class="p-4 border border-gray-200 rounded-2xl bg-white">
              <dd class="text-xl text-[#023252] font-extrabold sm:text-2xl">
                {{ s.k }}
              </dd>
              <dt class="text-sm text-gray-500 mt-1">
                {{ s.v }}
              </dt>
            </div>
          </dl>
        </FadeUp>

        <FadeUp :delay="100">
          <div class="mx-auto p-6 border border-gray-200 rounded-[2rem] bg-white max-w-md shadow-[#023252]/10 shadow-xl" aria-live="polite">
            <div class="text-white p-5 rounded-3xl bg-[#023252]">
              <div class="flex items-center justify-between">
                <span class="text-sm text-white/70">Заявка №23</span>
                <span class="text-xs text-[#023252] font-semibold px-2.5 py-1 rounded-full bg-white">Приём цен</span>
              </div>
              <p class="text-3xl font-extrabold mt-3">
                М250 · 8 м³
              </p>
              <p class="text-sm text-white/60 mt-1">
                Класс B20 · насос 32 м
              </p>
            </div>
            <div class="text-sm text-[#b84f00] mt-4 px-4 py-3 border border-orange-200 rounded-2xl bg-orange-50 flex gap-2 items-center">
              <span class="i-tabler:clock" aria-hidden="true" />
              Приём цен: <b class="tabular-nums">{{ clock }}</b>
              <span class="text-gray-500 ml-auto">{{ visibleBids.length }} предлож.</span>
            </div>
            <TransitionGroup tag="ul" name="bid" class="mt-4 min-h-[17rem] relative space-y-2.5">
              <li
                v-for="(b, i) in visibleBids"
                :key="b.plant"
                class="px-4 py-3 border rounded-2xl flex items-center justify-between"
                :class="i === 0 ? 'border-[#f46d02] bg-orange-50/60' : 'border-gray-200 bg-white'"
              >
                <div>
                  <p class="font-semibold flex gap-2 items-center">
                    {{ b.plant }}
                    <span v-if="i === 0" class="text-[11px] text-white font-semibold px-2 py-0.5 rounded-full bg-[#f46d02]">Лучшая цена</span>
                  </p>
                  <p class="text-xs text-gray-500 mt-0.5 flex gap-2 items-center">
                    <span class="i-tabler:star text-amber-500" aria-hidden="true" />{{ b.rating.toFixed(1) }} · {{ b.km }} км
                  </p>
                </div>
                <span class="text-lg font-extrabold tabular-nums" :class="i === 0 ? 'text-[#023252]' : 'text-gray-700'">{{ money(b.total) }}</span>
              </li>
              <li v-if="!visibleBids.length" key="wait" class="text-sm text-gray-400 py-10 text-center">
                Ждём предложения заводов…
              </li>
            </TransitionGroup>
          </div>
        </FadeUp>
      </div>
    </section>

    <!-- ═══ Шаги ═══ -->
    <section class="py-20 bg-white lg:py-28">
      <div class="mx-auto px-4 container">
        <FadeUp class="mx-auto text-center max-w-2xl">
          <p class="text-sm text-[#f46d02] tracking-wider font-semibold uppercase">
            Три шага
          </p>
          <h2 class="text-3xl text-[#023252] tracking-tight font-extrabold mt-3 sm:text-4xl">
            Не обзванивайте заводы — пусть они придут к вам
          </h2>
        </FadeUp>
        <ol class="mt-14 gap-5 grid md:grid-cols-3">
          <FadeUp v-for="(s, i) in steps" :key="s.title" tag="li" :delay="i * 120" class="group p-8 border border-gray-200 rounded-3xl bg-gray-50 transition duration-300 relative overflow-hidden hover:border-[#f46d02]/40 hover:shadow-xl hover:-translate-y-1">
            <span class="text-[7rem] text-[#023252]/5 leading-none font-extrabold select-none right-4 top-0 absolute" aria-hidden="true">{{ i + 1 }}</span>
            <span class="text-white rounded-2xl bg-[#023252] flex h-12 w-12 transition-colors items-center justify-center group-hover:bg-[#f46d02]">
              <span :class="s.icon" class="text-2xl" aria-hidden="true" />
            </span>
            <h3 class="text-xl text-[#023252] font-bold mt-6">
              {{ s.title }}
            </h3>
            <p class="text-gray-600 leading-relaxed mt-2">
              {{ s.text }}
            </p>
          </FadeUp>
        </ol>
      </div>
    </section>

    <!-- ═══ Два приложения ═══ -->
    <section id="plants" class="py-20 bg-gray-50 scroll-mt-24 lg:py-28">
      <div class="mx-auto px-4 gap-6 grid container lg:grid-cols-2">
        <!-- Заказчикам -->
        <FadeUp class="p-8 border border-gray-200 rounded-[2rem] bg-white flex flex-col overflow-hidden sm:p-10">
          <p class="text-sm text-[#023252] font-semibold px-3 py-1 rounded-full bg-[#e8f0f7] self-start">
            Monolith · заказчикам
          </p>
          <h3 class="text-2xl text-[#023252] font-extrabold mt-5 sm:text-3xl">
            Частникам и прорабам
          </h3>
          <ul class="mt-6 space-y-3">
            <li v-for="p in customer" :key="p" class="flex gap-3 items-start">
              <span class="i-tabler:circle-check-filled text-xl text-[#f46d02] mt-0.5 shrink-0" aria-hidden="true" />
              <span class="text-gray-700">{{ p }}</span>
            </li>
          </ul>
          <div class="mt-auto pt-10 flex gap-4 justify-center">
            <div class="phone w-40 translate-y-8 sm:w-48">
              <img src="/monolith/client-time.webp" alt="Выбор даты и времени доставки" width="600" height="1304" loading="lazy">
            </div>
            <div class="phone w-40 translate-y-16 sm:w-48">
              <img src="/monolith/client-order.webp" alt="Предложения заводов с ценой под ключ" width="600" height="1304" loading="lazy">
            </div>
          </div>
        </FadeUp>

        <!-- Заводам -->
        <FadeUp :delay="120" class="text-white p-8 rounded-[2rem] bg-[#01192b] flex flex-col relative overflow-hidden sm:p-10">
          <div class="rounded-full bg-[#f46d02]/25 h-72 w-72 pointer-events-none right-[-5rem] top-[-5rem] absolute blur-[90px]" aria-hidden="true" />
          <p class="text-sm text-white/85 font-semibold px-3 py-1 rounded-full bg-white/10 self-start relative">
            Monolith Merchant · заводам
          </p>
          <h3 class="text-2xl font-extrabold mt-5 relative sm:text-3xl">
            Бетонным заводам Алматы
          </h3>
          <ul class="mt-6 relative space-y-3">
            <li v-for="p in plant" :key="p" class="flex gap-3 items-start">
              <span class="i-tabler:circle-check-filled text-xl text-[#f46d02] mt-0.5 shrink-0" aria-hidden="true" />
              <span class="text-white/85">{{ p }}</span>
            </li>
          </ul>
          <a :href="plantLink" target="_blank" rel="noopener" class="text-[#023252] font-semibold mt-8 px-6 rounded-xl bg-white inline-flex gap-2 h-12 transition items-center self-start relative hover:bg-gray-100">
            <span class="i-tabler:brand-whatsapp text-xl text-green-600" aria-hidden="true" />
            Подключить завод
          </a>
          <div class="mt-auto pt-10 flex gap-4 justify-center relative">
            <div class="phone w-40 translate-y-8 sm:w-48">
              <img src="/monolith/plant-feed.webp" alt="Лента заявок для завода" width="600" height="1304" loading="lazy">
            </div>
            <div class="phone w-40 translate-y-16 sm:w-48">
              <img src="/monolith/plant-bid.webp" alt="Форма ставки завода" width="600" height="1304" loading="lazy">
            </div>
          </div>
        </FadeUp>
      </div>
    </section>

    <!-- ═══ Слово от MG ═══ -->
    <section class="py-20 bg-white lg:py-28">
      <FadeUp class="mx-auto px-4 text-center max-w-3xl">
        <img src="/logo.webp" alt="MG Бетон" width="160" height="160" class="mx-auto h-20 w-auto object-contain">
        <blockquote class="text-2xl text-[#023252] leading-snug font-semibold mt-8 text-balance sm:text-3xl">
          «Мы сами производим бетон и знаем, сколько времени уходит на обзвон заводов и сравнение прайсов. Monolith собирает цены за вас — честно и в одном окне.»
        </blockquote>
        <p class="text-gray-500 mt-6">
          Команда MG Бетон
        </p>
      </FadeUp>
    </section>

    <!-- ═══ Скачать ═══ -->
    <section id="download" class="px-4 pb-20 bg-white scroll-mt-24">
      <FadeUp class="text-white mx-auto px-6 py-14 text-center rounded-[2rem] bg-[url('/ready.webp')] relative overflow-hidden bg-cover bg-center sm:px-12 container">
        <div class="bg-[#01192b]/85 inset-0 absolute" aria-hidden="true" />
        <div class="relative">
          <h2 class="text-3xl tracking-tight font-extrabold mx-auto max-w-2xl text-balance sm:text-4xl">
            Скачайте Monolith и получите цены на бетон уже сегодня
          </h2>
          <p class="text-white/70 mt-4">
            iPhone и Android · вход по номеру, код придёт в WhatsApp
          </p>
          <div class="mt-8 flex flex-wrap gap-3 justify-center">
            <span class="text-[#023252] px-5 rounded-xl bg-white inline-flex gap-2.5 h-13 items-center">
              <span class="i-mdi:apple text-2xl" aria-hidden="true" />
              <span class="leading-tight text-left flex flex-col"><span class="text-[10px] opacity-70">Скоро в</span><span class="text-sm font-semibold">App Store</span></span>
            </span>
            <span class="text-[#023252] px-5 rounded-xl bg-white inline-flex gap-2.5 h-13 items-center">
              <span class="i-mdi:google-play text-2xl" aria-hidden="true" />
              <span class="leading-tight text-left flex flex-col"><span class="text-[10px] opacity-70">Скоро в</span><span class="text-sm font-semibold">Google Play</span></span>
            </span>
          </div>
        </div>
      </FadeUp>
    </section>
  </div>
</template>

<style scoped>
.phone {
  border-radius: 2.4rem;
  background: #0c0c0c;
  padding: 0.5rem;
  box-shadow: 0 40px 80px -24px rgb(1 25 43 / 0.55);
  outline: 1px solid rgb(255 255 255 / 0.08);
}
.phone img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 1.95rem;
}
.bid-move,
.bid-enter-active,
.bid-leave-active {
  transition: all 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
.bid-enter-from {
  opacity: 0;
  transform: translateY(-12px) scale(0.98);
}
.bid-leave-to {
  opacity: 0;
}
.bid-leave-active {
  position: absolute;
  width: 100%;
}
</style>
