<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()
const name = ref('')
const phone = ref('')
const message = ref(route.query.object ? 'Интересует объект №' + route.query.object : '')
const status = ref('')
const sending = ref(false)

async function send() {
  sending.value = true
  status.value = ''
  try {
    const res = await fetch('/api/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name.value, phone: phone.value, message: message.value })
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error)
    status.value = 'Заявка сохранена.'
    name.value = ''; phone.value = ''; message.value = ''
  } catch (error) {
    status.value = error.message || 'Ошибка отправки.'
  } finally { sending.value = false }
}
</script>

<template>
  <h1>Контакты</h1>
  <p>Подбор недвижимости в Краснодаре.</p>
  <p>Это демонстрационная форма. Используйте вымышленные данные.</p>
  <h2>Оставить заявку</h2>
  <form @submit.prevent="send">
    <label>Имя <input v-model.trim="name" required maxlength="80"></label>
    <label>Телефон <input v-model.trim="phone" required type="tel" maxlength="40" placeholder="+7 000 000-00-00"></label>
    <label>Комментарий <textarea v-model.trim="message" rows="4" maxlength="500"></textarea></label>
    <button :disabled="sending">{{ sending ? 'Отправка...' : 'Отправить' }}</button>
  </form>
  <p role="status">{{ status }}</p>
</template>
