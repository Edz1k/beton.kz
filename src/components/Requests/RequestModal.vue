<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useTelegram } from '~/composables/useTelegramApi'

function trackLeadEvent() {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'submit_form', {
      event_category: 'lead',
      event_label: 'Форма заявки',
      value: 1,
    })
  }
}

const { sendMessage } = useTelegram()
const isOpen = ref(false)
const name = ref('')
const phone = ref('')
const isSending = ref(false)
const errorMessage = ref('')

function openModal() {
  isOpen.value = true
  errorMessage.value = ''
  document.body.style.overflow = 'hidden'
}

function closeModal() {
  isOpen.value = false
  document.body.style.overflow = ''
}

function onEsc(e: KeyboardEvent) {
  if (e.key === 'Escape')
    closeModal()
}

onMounted(() => {
  window.addEventListener('keydown', onEsc)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onEsc)
  document.body.style.overflow = ''
})

async function handleSend() {
  errorMessage.value = ''

  if (!name.value.trim() || !phone.value.trim()) {
    errorMessage.value = 'Заполните имя и телефон.'
    return
  }

  const message = `📝 Заявка\n👤 Имя: ${name.value}\n📞 Телефон: ${phone.value}`
  isSending.value = true

  const sent = await sendMessage(message)
  isSending.value = false

  if (!sent) {
    errorMessage.value = 'Не удалось отправить заявку. Позвоните нам или попробуйте ещё раз.'
    return
  }

  trackLeadEvent()

  name.value = ''
  phone.value = ''
  closeModal()
}
</script>

<template>
  <button
    class="text-white px-6 py-3 rounded-lg bg-main w-full shadow-md transition-opacity focus:outline-none hover:opacity-90 focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-2"
    type="button"
    @click="openModal"
  >
    Оставить заявку
  </button>

  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="isOpen"
        class="p-4 bg-black/40 flex items-center inset-0 justify-center fixed z-[9999] backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        @click.self="closeModal"
      >
        <div
          class="p-6 rounded-xl bg-white max-w-md w-full shadow-xl relative"
          role="document"
        >
          <form class="space-y-4" @submit.prevent="handleSend">
            <button
              class="text-2xl text-gray-400 transition-colors right-3 top-3 absolute hover:text-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-main"
              type="button"
              aria-label="Закрыть окно"
              @click="closeModal"
            >
              &times;
            </button>

            <h2
              id="modal-title"
              class="text-xl text-textColor font-semibold mb-4 text-center"
            >
              Оставьте заявку
            </h2>

            <UsernameInput v-model="name" label="Имя" required />
            <PhoneInput v-model="phone" label="Телефон" required />

            <p
              v-if="errorMessage"
              class="text-sm text-attention"
              role="status"
              aria-live="polite"
            >
              {{ errorMessage }}
            </p>

            <button
              class="text-white font-semibold mt-2 py-3 rounded-lg bg-main w-full transition-opacity focus:outline-none disabled:opacity-60 hover:opacity-90 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-2"
              type="submit"
              :disabled="isSending"
            >
              {{ isSending ? 'Отправляем…' : 'Отправить' }}
            </button>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
