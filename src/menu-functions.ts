
import type { Coffee, CoffeeType } from './coffee.ts';

// แสดงเมนูที่พร้อมขาย
export function listAvailable(menu: Coffee[]): Coffee[] {
  return menu.filter((c) => c.available);
}

// ค้นหาด้วย ID
export function findById(menu: Coffee[], id: number): Coffee | undefined {
  return menu.find((c) => c.id === id);
}

// ค้นหาด้วยชื่อ
export function findByName(menu: Coffee[], name: string): Coffee | undefined {
  const key = name.trim().toLowerCase();
  return menu.find((c) => c.name.toLowerCase() === key);
}

// แสดงเมนูตามประเภท
export function listByType(menu: Coffee[], type: CoffeeType): Coffee[] {
  return menu.filter((c) => c.type === type);
}

// เรียงราคากาแฟ
export function sortByPrice(menu: Coffee[], ascending = true): Coffee[] {
  return [...menu].sort((a, b) =>
    ascending ? a.price - b.price : b.price - a.price
  );
}

// จัดรูปแบบข้อมูลกาแฟ
export function formatCoffee(c: Coffee): string {
  const status = c.available ? 'available' : 'sold out';
  return `#${c.id} ${c.name} (${c.type}) - ${c.price} THB [${status}]`;
}

// ค้นหาตามช่วงราคา
export function listByPriceRange(
  menu: Coffee[],
  min: number,
  max: number
): Coffee[] {
  return menu.filter((c) => c.price >= min && c.price <= max);
}

// นับจำนวนกาแฟแต่ละประเภท
export function countByType(menu: Coffee[]): Record<CoffeeType, number> {
  const result: Record<CoffeeType, number> = {
    hot: 0,
    iced: 0,
    frappe: 0
  };

  for (const coffee of menu) {
    result[coffee.type] += 1;
  }

  return result;
}

// คำนวณยอดสั่งซื้อ
export function calculateOrder(menu: Coffee[], ids: number[]): number {
  let total = 0;

  for (const id of ids) {
    const coffee = findById(menu, id);

    if (!coffee) {
      throw new Error(`ไม่มีเมนู id ${id}`);
    }

    if (!coffee.available) {
      throw new Error(`${coffee.name} หมดชั่วคราว`);
    }

    total += coffee.price;
  }

  return total;
}

// เพิ่มเมนูกาแฟ
export function addCoffee(menu: Coffee[], item: Coffee): void {
  if (findById(menu, item.id)) {
    throw new Error(`id ${item.id} ซ้ำ`);
  }

  menu.push({ ...item });
}

// ลบเมนูกาแฟ
export function removeCoffee(menu: Coffee[], id: number): boolean {
  const index = menu.findIndex((coffee) => coffee.id === id);

  if (index < 0) {
    return false;
  }

  menu.splice(index, 1);
  return true;
}

// คำนวณราคาเฉลี่ย
export function averagePrice(menu: Coffee[]): number {
  return menu.length === 0
    ? 0
    : menu.reduce((sum, coffee) => sum + coffee.price, 0) / menu.length;
}
