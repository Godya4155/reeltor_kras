<script setup>
import { onMounted } from 'vue'
import { useRealtyStore } from '../stores/realty'
import ObjectCard from '../components/ObjectCard.vue'
const store = useRealtyStore()
onMounted(() => store.load())
</script>

<template>
  <h1>Избранное</h1>
  <p v-if="store.loading">Загрузка...</p>
  <p v-else-if="store.error">{{ store.error }}</p>
  <template v-else>
    <p v-if="!store.favoriteObjects.length">Вы пока ничего не добавили.</p>
    <div class="objects">
      <ObjectCard v-for="item in store.favoriteObjects" :key="item.id" :item="item" />
    </div>
  </template>
</template>
