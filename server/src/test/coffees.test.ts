import { beforeEach, describe, expect, it } from 'vitest'
import { app, resetCoffeesForTest, type Coffee } from '../app.ts'

function sendJson(method: string, path: string, body: unknown) {
  return app.request(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

describe('/api/coffees', () => {
  beforeEach(() => {
    resetCoffeesForTest()
  })

  it('GET /api/coffees ได้ 200 และเป็น array', async () => {
    const res = await app.request('/api/coffees')
    expect(res.status).toBe(200)
    const data = (await res.json()) as Coffee[]
    expect(Array.isArray(data)).toBe(true)
    expect(data.length).toBeGreaterThanOrEqual(3)
  })

  it('GET /api/coffees?type=iced คืนเฉพาะเมนูประเภท iced', async () => {
    const res = await app.request('/api/coffees?type=iced')
    expect(res.status).toBe(200)
    const data = (await res.json()) as Coffee[]
    expect(Array.isArray(data)).toBe(true)
    expect(data.length).toBeGreaterThan(0)
    expect(data.every((item) => item.type === 'iced')).toBe(true)
  })

  it('POST ข้อมูลครบได้ 201 แล้วนำ id ไป GET, PATCH (available: false) และ DELETE ได้', async () => {
    const created = await sendJson('POST', '/api/coffees', {
      name: 'Iced Mocha',
      price: 70,
      type: 'iced',
    })
    expect(created.status).toBe(201)
    const coffee = (await created.json()) as Coffee
    expect(coffee).toMatchObject({
      name: 'Iced Mocha',
      price: 70,
      type: 'iced',
      description: '',
      available: true,
    })

    const found = await app.request(`/api/coffees/${coffee.id}`)
    expect(found.status).toBe(200)

    const patched = await sendJson('PATCH', `/api/coffees/${coffee.id}`, {
      available: false,
    })
    expect(patched.status).toBe(200)
    expect(((await patched.json()) as Coffee).available).toBe(false)

    const deleted = await app.request(`/api/coffees/${coffee.id}`, { method: 'DELETE' })
    expect(deleted.status).toBe(204)
  })

  it('POST ข้อมูลไม่ครบได้ 400', async () => {
    const res = await sendJson('POST', '/api/coffees', { name: 'Latte' })
    expect(res.status).toBe(400)
    expect(await res.json()).toHaveProperty('error')
  })

  it('GET และ DELETE id ที่ไม่มีได้ 404', async () => {
    const getRes = await app.request('/api/coffees/999')
    expect(getRes.status).toBe(404)

    const delRes = await app.request('/api/coffees/999', { method: 'DELETE' })
    expect(delRes.status).toBe(404)
  })
})
