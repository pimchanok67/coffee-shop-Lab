import { Hono } from 'hono';

export type CoffeeType = 'hot' | 'iced' | 'frappe';

export interface Coffee {
  id: number;
  name: string;
  price: number;
  type: CoffeeType;
  description: string;
  available: boolean;
}

const coffees: Coffee[] = [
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
];

let nextId = 4;

const validTypes: CoffeeType[] = ['hot', 'iced', 'frappe'];

export const app = new Hono()
  .basePath('/api')
  // 1. GET /api/coffees
  .get('/coffees', (c) => {
    return c.json(coffees, 200);
  })
  // 2. GET /api/coffees/:id
  .get('/coffees/:id', (c) => {
    const id = Number(c.req.param('id'));
    const coffee = coffees.find((item) => item.id === id);

    if (!coffee) {
      return c.json({ error: 'ไม่พบเมนูกาแฟที่ระบุ' }, 404);
    }

    return c.json(coffee, 200);
  })
  // 3. POST /api/coffees
  .post('/coffees', async (c) => {
    const body = (await c.req.json().catch(() => null)) as Record<string, any> | null;

    if (
      !body ||
      typeof body.name !== 'string' ||
      body.name.trim() === '' ||
      typeof body.price !== 'number' ||
      !validTypes.includes(body.type)
    ) {
      return c.json(
        { error: 'กรุณาระบุ name (ไม่ว่าง), price (ตัวเลข) และ type (hot | iced | frappe) ให้ครบถ้วน' },
        400
      );
    }

    const newCoffee: Coffee = {
      id: nextId++,
      name: body.name.trim(),
      price: body.price,
      type: body.type,
      description: body.description ?? '',
      available: body.available ?? true,
    };

    coffees.push(newCoffee);
    return c.json(newCoffee, 201);
  })
  // 4. PATCH /api/coffees/:id
  .patch('/coffees/:id', async (c) => {
    const id = Number(c.req.param('id'));
    const coffee = coffees.find((item) => item.id === id);

    if (!coffee) {
      return c.json({ error: 'ไม่พบเมนูกาแฟที่ระบุ' }, 404);
    }

    const body = (await c.req.json().catch(() => ({}))) as Record<string, any>;

    if (body.name !== undefined) coffee.name = body.name;
    if (body.price !== undefined) coffee.price = body.price;
    if (body.type !== undefined) coffee.type = body.type;
    if (body.description !== undefined) coffee.description = body.description;
    if (body.available !== undefined) coffee.available = body.available;

    return c.json(coffee, 200);
  })
  // 5. DELETE /api/coffees/:id
  .delete('/coffees/:id', (c) => {
    const id = Number(c.req.param('id'));
    const index = coffees.findIndex((item) => item.id === id);

    if (index === -1) {
      return c.json({ error: 'ไม่พบเมนูกาแฟที่ระบุ' }, 404);
    }

    coffees.splice(index, 1);
    return c.body(null, 204);
  });

export type AppType = typeof app;
export default app;