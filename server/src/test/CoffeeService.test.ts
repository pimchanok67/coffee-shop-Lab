import { describe, it, expect } from 'vitest';
import { CoffeeService, type NewCoffee } from '../services/CoffeeService.ts'

const sampleCoffees: NewCoffee[] = [
  {
    name: 'Hot Americano',
    price: 55,
    type: 'hot',
    description: 'เอสเพรสโซผสมน้ำร้อน',
    available: true,
  },
  {
    name: 'Iced Latte',
    price: 65,
    type: 'iced',
    description: 'เอสเพรสโซผสมนมสดเย็น',
    available: true,
  },
];

describe('CoffeeService', () => {
  it('(ก) id ถูกกำหนดอัตโนมัติเริ่มจาก 1 เมื่อส่ง initialCoffees เข้า constructor', async () => {
    const service = new CoffeeService(sampleCoffees);
    const all = await service.findAll();

    expect(all).toHaveLength(2);
    expect(all[0].id).toBe(1);
    expect(all[0].name).toBe('Hot Americano');
    expect(all[1].id).toBe(2);
    expect(all[1].name).toBe('Iced Latte');
  });

  it('(ข) create แล้ว findById เจอข้อมูลที่สร้างใหม่', async () => {
    const service = new CoffeeService(sampleCoffees);
    const created = await service.create({
      name: 'Caramel Frappe',
      price: 80,
      type: 'frappe',
      description: 'กาแฟปั่นคาราเมล',
      available: true,
    });

    expect(created.id).toBe(3);

    const found = await service.findById(3);
    expect(found).toBeDefined();
    expect(found?.name).toBe('Caramel Frappe');
    expect(found?.price).toBe(80);
  });

  it('(ค) update เปลี่ยนเฉพาะฟิลด์ที่ส่งมา รวมถึงเปลี่ยน available เป็น false และ price เป็น 0 ได้', async () => {
    const service = new CoffeeService(sampleCoffees);
    const updated = await service.update(1, {
      available: false,
      price: 0,
    });

    expect(updated).toBeDefined();
    expect(updated?.available).toBe(false);
    expect(updated?.price).toBe(0);
    // ฟิลด์อื่นที่ไม่ได้ส่งมาต้องคงเดิม
    expect(updated?.name).toBe('Hot Americano');
    expect(updated?.type).toBe('hot');
  });

  it('(ง) update และ findById ด้วย id ที่ไม่มีอยู่จริงจะได้ undefined', async () => {
    const service = new CoffeeService(sampleCoffees);

    const found = await service.findById(999);
    expect(found).toBeUndefined();

    const updated = await service.update(999, { name: 'Unknown' });
    expect(updated).toBeUndefined();
  });

  it('(จ) remove id ที่มีอยู่ได้ true และเมื่อลบซ้ำอีกครั้งได้ false', async () => {
    const service = new CoffeeService(sampleCoffees);

    const firstDelete = await service.remove(1);
    expect(firstDelete).toBe(true);
    expect(await service.findById(1)).toBeUndefined();

    const secondDelete = await service.remove(1);
    expect(secondDelete).toBe(false);
  });
});