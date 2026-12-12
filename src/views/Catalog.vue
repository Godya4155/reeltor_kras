<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRealtyStore } from '../stores/realty'
import ObjectCard from '../components/ObjectCard.vue'

const store = useRealtyStore()
const type = ref('')
const maxPrice = ref('')
const search = ref('')
const filtered = computed(() => store.objects.filter(item => {
  return (!type.value || item.type === type.value) &&
    (!maxPrice.value || item.price <= Number(maxPrice.value)) &&
    (item.title + ' ' + item.district).toLowerCase().includes(search.value.toLowerCase())
}))
onMounted(() => store.load())
</script>

<template>
  <h1>Каталог недвижимости</h1>
  <p>Квартиры, дома и коммерческие помещения в Краснодаре.</p>
  <div class="filters">
    <input v-model="search" placeholder="Поиск по названию или району">
    <select v-model="type">
      <option value="">Все типы</option>
      <option>Квартира</option>
      <option>Дом</option>
      <option>Коммерция</option>
    </select>
    <input v-model="maxPrice" type="number" min="0" placeholder="Цена до, ₽">
    <button @click="type = ''; maxPrice = ''; search = ''">Сбросить</button>
  </div>
  <p v-if="store.loading">Загрузка...</p>
  <p v-else-if="store.error">{{ store.error }}</p>
  <template v-else>
    <p>Найдено: {{ filtered.length }}</p>
    <div class="objects">
      <ObjectCard v-for="item in filtered" :key="item.id" :item="item" />
    </div>
    <p v-if="!filtered.length">Ничего не найдено.</p>
  </template>
</template>
