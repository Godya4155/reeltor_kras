import { defineStore } from 'pinia'

function readFavorites() {
  try {
    const value = JSON.parse(localStorage.getItem('favorites') || '[]')
    return Array.isArray(value) ? value.filter(Number.isInteger) : []
  } catch { return [] }
}

export const useRealtyStore = defineStore('realty', {
  state: () => ({
    objects: [],
    favorites: readFavorites(),
    loading: false,
    error: ''
  }),
  getters: {
    favoriteObjects: state => state.objects.filter(item => state.favorites.includes(item.id))
  },
  actions: {
    async load() {
      this.loading = true
      this.error = ''
      try {
        const res = await fetch('/api/objects')
        if (!res.ok) throw new Error()
        this.objects = await res.json()
      } catch {
        this.error = 'Не удалось загрузить объекты. Проверьте запуск сервера.'
      } finally {
        this.loading = false
      }
    },
    toggleFavorite(id) {
      if (this.favorites.includes(id)) {
        this.favorites = this.favorites.filter(item => item !== id)
      } else {
        this.favorites.push(id)
      }
      localStorage.setItem('favorites', JSON.stringify(this.favorites))
    }
  }
})
