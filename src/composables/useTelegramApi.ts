export function useTelegram() {
  const sendMessage = async (message: string) => {
    try {
      const res = await fetch('/api/send-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      })

      return res.ok
    }
    catch (e) {
      console.error('Telegram error', e)
      return false
    }
  }

  return { sendMessage }
}
