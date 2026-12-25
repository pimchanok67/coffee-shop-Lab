import { Hono } from 'hono'

export type CoffeeType = 'hot' | 'iced' | 'frappe'

export interface Coffee {
  id: number
  name: string
  price: number
  type: CoffeeType
  description: string
  available: boolean
}

const initialCoffees: Coffee[] = [
  {
    id: 1,
    name: 'Hot Americano',
    price: 55,
    type: 'hot',
    description: 'เอสเพรสโซผสมน้ำร้อน รสชาติเข้มข้น',
    available: true,
  },
  {
    id: 2,
    name: 'Iced Latte',
    price: 65,
    type: 'iced',
    description: 'เอสเพรสโซผสมนมสดเย็น หอมละมุน',
    available: true,
  },
  {
    id: 3,
    name: 'Caramel Frappe',
    price: 80,
    type: 'frappe',
    description: 'กาแฟปั่นผสมซอสคาราเมล ท็อปด้วยวิปครีม',
    available: true,
  },
]

let coffees: Coffee[] = initialCoffees.map((item) => ({ ...item }))
let nextId = 4
const validTypes: CoffeeType[] = ['hot', 'iced', 'frappe']

function parseId(raw: string): number | null {
  const id = Number(raw)
  return Number.isInteger(id) && id > 0 ? id : null
}

export function resetCoffeesForTest(): void {
  coffees = initialCoffees.map((item) => ({ ...item }))
  nextId = 4
}

export const app = new Hono()
  .basePath('/api')
  // 1. GET /api/coffees (รองรับ ?type=iced)
  .get('/coffees', (c) => {
    const rawType = c.req.query('type')
    if (rawType === undefined) {
      return c.json(coffees, 200)
    }

    const type = rawType.trim().toLowerCase() as CoffeeType
    if (!validTypes.includes(type)) {
      return c.json({ error: 'type ต้องเป็น hot | iced | frappe' }, 400)
    }

    const filtered = coffees.filter((item) => item.type === type)
    return c.json(filtered, 200)
  })
  // 2. GET /api/coffees/:id
  .get('/coffees/:id', (c) => {
    const id = parseId(c.req.param('id'))
    if (!id) {
      return c.json({ error: 'ไม่พบเมนูกาแฟที่ระบุ' }, 404)
    }

    const coffee = coffees.find((item) => item.id === id)
    if (!coffee) {
      return c.json({ error: 'ไม่พบเมนูกาแฟที่ระบุ' }, 404)
    }

    return c.json(coffee, 200)
  })
  // 3. POST /api/coffees
  .post('/coffees', async (c) => {
    const body = (await c.req.json().catch(() => null)) as Record<string, unknown> | null

    if (
      !body ||
      typeof body.name !== 'string' ||
      body.name.trim() === '' ||
      typeof body.price !== 'number' ||
      Number.isNaN(body.price) ||
      typeof body.type !== 'string' ||
      !validTypes.includes(body.type as CoffeeType)
    ) {
      return c.json(
        {
          error:
            'กรุณาระบุ name (ไม่ว่าง), price (ตัวเลข) และ type (hot | iced | frappe) ให้ครบถ้วน',
        },
        400
      )
    }

    const newCoffee: Coffee = {
      id: nextId++,
      name: body.name.trim(),
      price: body.price,
      type: body.type as CoffeeType,
      description: typeof body.description === 'string' ? body.description : '',
      available: typeof body.available === 'boolean' ? body.available : true,
    }

    coffees.push(newCoffee)
    return c.json(newCoffee, 201)
  })
  // 4. PATCH /api/coffees/:id
  .patch('/coffees/:id', async (c) => {
    const id = parseId(c.req.param('id'))
    if (!id) {
      return c.json({ error: 'ไม่พบเมนูกาแฟที่ระบุ' }, 404)
    }

    const coffee = coffees.find((item) => item.id === id)
    if (!coffee) {
      return c.json({ error: 'ไม่พบเมนูกาแฟที่ระบุ' }, 404)
    }

    const body = (await c.req.json().catch(() => null)) as Record<string, unknown> | null
    if (!body || typeof body !== 'object') {
      return c.json({ error: 'รูปแบบ JSON ไม่ถูกต้อง' }, 400)
    }

    if (body.name !== undefined) {
      if (typeof body.name !== 'string' || body.name.trim() === '') {
        return c.json({ error: 'name ต้องเป็นข้อความที่ไม่ว่าง' }, 400)
      }
      coffee.name = body.name.trim()
    }

    if (body.price !== undefined) {
      if (typeof body.price !== 'number' || Number.isNaN(body.price)) {
        return c.json({ error: 'price ต้องเป็นตัวเลข' }, 400)
      }
      coffee.price = body.price
    }

    if (body.type !== undefined) {
      if (typeof body.type !== 'string' || !validTypes.includes(body.type as CoffeeType)) {
        return c.json({ error: 'type ต้องเป็น hot | iced | frappe' }, 400)
      }
      coffee.type = body.type as CoffeeType
    }

    if (body.description !== undefined) {
      if (typeof body.description !== 'string') {
        return c.json({ error: 'description ต้องเป็นข้อความ' }, 400)
      }
      coffee.description = body.description
    }

    if (body.available !== undefined) {
      if (typeof body.available !== 'boolean') {
        return c.json({ error: 'available ต้องเป็น boolean' }, 400)
      }
      coffee.available = body.available
    }

    return c.json(coffee, 200)
  })
  // 5. DELETE /api/coffees/:id
  .delete('/coffees/:id', (c) => {
    const id = parseId(c.req.param('id'))
    if (!id) {
      return c.json({ error: 'ไม่พบเมนูกาแฟที่ระบุ' }, 404)
    }

    const index = coffees.findIndex((item) => item.id === id)
    if (index === -1) {
      return c.json({ error: 'ไม่พบเมนูกาแฟที่ระบุ' }, 404)
    }

    coffees.splice(index, 1)
    return c.body(null, 204)
  })

export type AppType = typeof app
export default app
