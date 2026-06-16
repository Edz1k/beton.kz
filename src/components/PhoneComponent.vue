<script setup lang="ts">
function trackCallClick(event?: MouseEvent) {
  if (event)
    event.preventDefault()

  const phoneUrl = 'tel:+77751442023'

  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    // GA4 событие
    window.gtag('event', 'click_to_call', {
      event_category: 'engagement',
      event_label: 'Кнопка Позвонить (floating)',
    })

    // Google Ads конверсия
    window.gtag('event', 'conversion', {
      send_to: 'AW-17169847962/bLEOCJioyZAcEJqtnPs_',
      event_callback: () => {
        window.location.href = phoneUrl
      },
    })

    setTimeout(() => {
      window.location.href = phoneUrl
    }, 500)
  }
  else {
    window.location.href = phoneUrl
  }
}
</script>

<template>
  <div class="bottom-4 left-4 fixed z-50">
    <a
      href="tel:+77751442023"
      class="p-4 rounded-full bg-blue-500 flex shadow-lg transition-shadow duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-2 hover:shadow-xl"
      aria-label="Позвонить MG Бетон"
      @click="trackCallClick"
    >
      <div class="i-mdi:phone text-3xl text-white" aria-hidden="true" />
    </a>
  </div>
</template>
