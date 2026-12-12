<script setup>
import { useRealtyStore } from '../stores/realty'
defineProps({ item: { type: Object, required: true } })
const store = useRealtyStore()
</script>

<template>
  <article class="object">
    <div class="photo">{{ item.type }}</div>
    <h3><RouterLink :to="'/object/' + item.id">{{ item.title }}</RouterLink></h3>
    <p>{{ item.district }} • {{ item.area }} м²</p>
    <p><b>{{ item.price.toLocaleString('ru-RU') }} ₽</b></p>
    <button @click="store.toggleFavorite(item.id)">
      {{ store.favorites.includes(item.id) ? 'Убрать из избранного' : 'В избранное' }}
    </button>
  </article>
</template>
