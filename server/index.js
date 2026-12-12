import express from 'express'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const app = express()
const dir = path.dirname(fileURLToPath(import.meta.url))
const objects = JSON.parse(fs.readFileSync(path.join(dir, 'objects.json'), 'utf8'))
const requestsFile = path.join(dir, 'requests.json')
app.use(express.json({ limit: '16kb' }))

app.get('/api/objects', (req, res) => res.json(objects))
app.get('/api/objects/:id', (req, res) => {
  const item = objects.find(object => object.id === Number(req.params.id))
  if (!item) return res.status(404).json({ error: 'Объект не найден' })
  res.json(item)
})

app.post('/api/requests', (req, res) => {
  const { name, phone, message = '' } = req.body || {}
  if (typeof name !== 'string' || typeof phone !== 'string' || typeof message !== 'string' ||
      !name.trim() || !phone.trim() || name.length > 80 || phone.length > 40 || message.length > 500) {
    return res.status(400).json({ error: 'Проверьте заполнение формы' })
  }
  try {
    const requests = fs.existsSync(requestsFile) ? JSON.parse(fs.readFileSync(requestsFile, 'utf8')) : []
    requests.push({ name: name.trim(), phone: phone.trim(), message: message.trim(), date: new Date().toISOString() })
    fs.writeFileSync(requestsFile, JSON.stringify(requests, null, 2))
    res.status(201).json({ ok: true })
  } catch {
    res.status(500).json({ error: 'Не удалось сохранить заявку' })
  }
})

app.use('/api', (req, res) => res.status(404).json({ error: 'Не найдено' }))
const dist = path.join(dir, '../dist')
if (fs.existsSync(dist)) {
  app.use(express.static(dist))
  app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')))
}
app.listen(process.env.PORT || 3001, () => console.log('Server started'))
