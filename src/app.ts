
import { initialMenu } from './coffee.ts';
import type { Coffee } from './coffee.ts';

import {
  addCoffee,
  averagePrice,
  calculateOrder,
  findById,
  listAvailable,
  removeCoffee,
} from './menu-functions.ts';

import { CoffeeMenu } from './coffee-menu.ts';

function formatRow(coffee: Coffee): string {
  const id = `${coffee.id}.`.padEnd(4);
  const name = coffee.name.padEnd(12);
  const type = coffee.type.padEnd(7);
  const price = `${coffee.price} บาท`;

  return `  ${id}${name}${type}${price}${coffee.available ? '' : ' (หมด)'}`;
}

function printMenu(title: string, items: Coffee[]): void {
  console.log(title);

  for (const coffee of items) {
    console.log(formatRow(coffee));
  }
}

function printOrder(label: string, callback: () => number): void {
  try {
    console.log(`${label}: ${callback()} บาท`);
  } catch (error) {
    console.log(`${label}: ไม่สำเร็จ - ${(error as Error).message}`);
  }
}

// ส่วนที่ 1: ฟังก์ชัน
function runFunctions(): void {
  console.log('===== ส่วนที่ 1: ฟังก์ชัน =====');

  const menu = initialMenu.map((coffee) => ({ ...coffee }));

  printMenu('เมนูที่พร้อมขาย:', listAvailable(menu));

  console.log(`ค้นหา id 2: ${findById(menu, 2)?.name ?? 'ไม่พบ'}`);
  console.log(`ค้นหา id 9: ${findById(menu, 9)?.name ?? 'ไม่พบ'}`);

  printOrder('ออร์เดอร์ [1, 2, 2]', () =>
    calculateOrder(menu, [1, 2, 2])
  );

  printOrder('ออร์เดอร์ [3]', () =>
    calculateOrder(menu, [3])
  );

  printOrder('ออร์เดอร์ [9]', () =>
    calculateOrder(menu, [9])
  );

  addCoffee(menu, {
    id: 6,
    name: 'Matcha',
    price: 75,
    type: 'frappe',
    available: true
  });

  console.log('เพิ่ม Matcha: สำเร็จ');

  try {
    addCoffee(menu, {
      id: 6,
      name: 'Matcha',
      price: 75,
      type: 'frappe',
      available: true
    });

    console.log('เพิ่ม Matcha ซ้ำ: สำเร็จ');
  } catch (error) {
    console.log(
      `เพิ่ม Matcha ซ้ำ: ไม่สำเร็จ - ${(error as Error).message}`
    );
  }

  const removedFirst = removeCoffee(menu, 1);
  const removedAgain = removeCoffee(menu, 1);

  console.log(
    `ลบ id 1: ${removedFirst} | ลบ id 1 ซ้ำ: ${removedAgain}`
  );

  printMenu('เมนูทั้งหมดหลังเพิ่ม/ลบ:', menu);

  console.log(`ราคาเฉลี่ย: ${averagePrice(menu).toFixed(2)} บาท`);
}

// ส่วนที่ 2: คลาส CoffeeMenu
function runClass(): void {
  console.log('===== ส่วนที่ 2: คลาส CoffeeMenu =====');

  const menu = new CoffeeMenu(initialMenu);

  printMenu('เมนูที่พร้อมขาย:', menu.getAvailable());
  printMenu('เมนูแบบเย็น:', menu.getByType('iced'));

  console.log(`ค้นหา id 4: ${menu.findById(4)?.name ?? 'ไม่พบ'}`);
  console.log(`ค้นหา id 9: ${menu.findById(9)?.name ?? 'ไม่พบ'}`);

  printOrder('ออร์เดอร์ [2, 4, 4]', () =>
    menu.order([2, 4, 4])
  );

  printOrder('ออร์เดอร์ [3, 9]', () =>
    menu.order([3, 9])
  );

  menu.add({
    id: 6,
    name: 'Matcha',
    price: 75,
    type: 'frappe',
    available: true
  });

  console.log(`เพิ่ม Matcha: สำเร็จ มี ${menu.size} เมนู`);

  try {
    menu.add({
      id: 6,
      name: 'Matcha',
      price: 75,
      type: 'frappe',
      available: true
    });

    console.log('เพิ่ม Matcha ซ้ำ: สำเร็จ');
  } catch (error) {
    console.log(
      `เพิ่ม Matcha ซ้ำ: ไม่สำเร็จ - ${(error as Error).message}`
    );
  }

  const removedFirst = menu.remove(3);
  const removedAgain = menu.remove(3);

  console.log(
    `ลบ id 3: ${removedFirst} | ลบ id 3 ซ้ำ: ${removedAgain} | เหลือ ${menu.size} เมนู`
  );

  console.log(
    `ราคาเฉลี่ย: ${menu.getAveragePrice().toFixed(2)} บาท`
  );

  console.log(
    `initialMenu ยังมี ${initialMenu.length} เมนู (ไม่ถูกแก้ไข)`
  );
}

runFunctions();
runClass();