import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import Catalog from './views/Catalog.vue'
import Property from './views/Property.vue'
import Favorites from './views/Favorites.vue'
import Contacts from './views/Contacts.vue'
import './style.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Catalog },
    { path: '/object/:id', component: Property },
    { path: '/favorites', component: Favorites },
    { path: '/contacts', component: Contacts },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ]
})

createApp(App).use(createPinia()).use(router).mount('#app')
