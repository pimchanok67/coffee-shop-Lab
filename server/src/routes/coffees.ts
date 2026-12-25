import { Hono } from 'hono';
import {
        CoffeeService, 
  type CoffeeRepository,
  type CoffeeType,
} from '../services/CoffeeService.ts';

const validTypes: CoffeeType[] = ['hot', 'iced', 'frappe'];

const coffeeService: CoffeeRepository = new CoffeeService ([
  {
    name: 'Hot Americano',
    price: 55,
    type: 'hot',
    description: 'เอสเพรสโซผสมน้ำร้อน รสชาติเข้มข้น',
    available: true,
  },
  {
    name: 'Iced Latte',
    price: 65,
    type: 'iced',
    description: 'เอสเพรสโซผสมนมสดเย็น หอมละมุน',
    available: true,
  },
  {
    name: 'Caramel Frappe',
    price: 80,
    type: 'frappe',
    description: 'กาแฟปั่นผสมซอสคาราเมล ท็อปด้วยวิปครีม',
    available: true,
  },
]);

export const coffeesRoute = new Hono()
  // 1. GET /api/coffees
  .get('/', async (c) => {
    const coffees = await coffeeService.findAll();
    return c.json(coffees, 200);
  })
  // 2. GET /api/coffees/:id
  .get('/:id', async (c) => {
    const id = Number(c.req.param('id'));
    const coffee = await coffeeService.findById(id);

    if (!coffee) {
      return c.json({ error: 'ไม่พบเมนูกาแฟที่ระบุ' }, 404);
    }

    return c.json(coffee, 200);
  })
  // 3. POST /api/coffees
  .post('/', async (c) => {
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

    const newCoffee = await coffeeService.create({
      name: body.name.trim(),
      price: body.price,
      type: body.type,
      description: body.description ?? '',
      available: body.available ?? true,
    });

    return c.json(newCoffee, 201);
  })
  // 4. PATCH /api/coffees/:id
  .patch('/:id', async (c) => {
    const id = Number(c.req.param('id'));
    const body = (await c.req.json().catch(() => ({}))) as Record<string, any>;

    const updatedCoffee = await coffeeService.update(id, {
      name: body.name,
      price: body.price,
      type: body.type,
      description: body.description,
      available: body.available,
    });

    if (!updatedCoffee) {
      return c.json({ error: 'ไม่พบเมนูกาแฟที่ระบุ' }, 404);
    }

    return c.json(updatedCoffee, 200);
  })
  // 5. DELETE /api/coffees/:id
  .delete('/:id', async (c) => {
    const id = Number(c.req.param('id'));
    const deleted = await coffeeService.remove(id);

    if (!deleted) {
      return c.json({ error: 'ไม่พบเมนูกาแฟที่ระบุ' }, 404);
    }

    return c.body(null, 204);
  });