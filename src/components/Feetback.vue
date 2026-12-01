<script setup lang="ts">
import { useTelegram } from '~/composables/useTelegramApi'

const username = ref('')
const phone = ref('')
const isSending = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const { sendMessage } = useTelegram()

async function handleSend() {
  errorMessage.value = ''
  successMessage.value = ''

  if (!username.value.trim() || !phone.value.trim()) {
    errorMessage.value = 'Заполните имя и телефон.'
    return
  }

  isSending.value = true

  // Отправка события в Google Analytics
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'submit_form', {
      event_category: 'lead',
      event_label: 'Форма в футере',
      value: 1,
    })
  }

  // Отправка в Telegram
  const message = `📝 Заявка\n👤 Имя: ${username.value}\n📞 Телефон: ${phone.value}`
  const sent = await sendMessage(message)
  isSending.value = false

  if (!sent) {
    errorMessage.value = 'Не удалось отправить заявку. Позвоните нам или попробуйте ещё раз.'
    return
  }

  username.value = ''
  phone.value = ''
  successMessage.value = 'Заявка отправлена.'
}
</script>

<template>
  <form class="space-y-4" aria-label="Форма обратной связи MG Бетон" @submit.prevent="handleSend">
    <UsernameInput v-model="username" label="Введите ваше имя" required />
    <PhoneInput v-model="phone" label="Введите ваш номер телефона" required />
    <p
      v-if="errorMessage || successMessage"
      :class="errorMessage ? 'text-attention' : 'text-main'"
      class="text-sm"
      role="status"
      aria-live="polite"
    >
      {{ errorMessage || successMessage }}
    </p>
    <button
      class="text-white px-6 py-3 rounded-lg bg-main shadow-md transition-opacity focus:outline-none disabled:opacity-60 hover:opacity-90 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-2"
      type="submit"
      :disabled="isSending"
    >
      {{ isSending ? 'Отправляем…' : 'Оставить заявку' }}
    </button>
  </form>
</template>
