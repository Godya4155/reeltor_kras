<script setup>
import { useRealtyStore } from './stores/realty'
const store = useRealtyStore()
</script>

<template>
  <header>
    <h2>Недвижимость Краснодар</h2>
    <nav>
      <RouterLink to="/">Объекты</RouterLink>
      <RouterLink to="/favorites">Избранное ({{ store.favorites.length }})</RouterLink>
      <RouterLink to="/contacts">Контакты</RouterLink>
    </nav>
  </header>
  <main><RouterView /></main>
  <footer>Учебный проект. Все объявления вымышлены.</footer>
</template>
