<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useRealtyStore } from '../stores/realty'
const route = useRoute()
const store = useRealtyStore()
const item = computed(() => store.objects.find(object => object.id === Number(route.params.id)))
onMounted(() => store.load())
</script>

<template>
  <RouterLink to="/">← Назад к каталогу</RouterLink>
  <p v-if="store.loading">Загрузка...</p>
  <p v-else-if="store.error">{{ store.error }}</p>
  <section v-else-if="item">
    <h1>{{ item.title }}</h1>
    <div class="photo large">{{ item.type }}</div>
    <h2>{{ item.price.toLocaleString('ru-RU') }} ₽</h2>
    <p>Район: {{ item.district }}</p>
    <p>Площадь: {{ item.area }} м²</p>
    <p>{{ item.description }}</p>
    <button @click="store.toggleFavorite(item.id)">{{ store.favorites.includes(item.id) ? 'Убрать из избранного' : 'В избранное' }}</button>
    <p><RouterLink :to="{ path: '/contacts', query: { object: item.id } }">Оставить заявку на объект</RouterLink></p>
  </section>
  <p v-else>Объект не найден.</p>
</template>
