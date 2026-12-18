
import type { Coffee, CoffeeType } from './coffee.ts';

import {
  addCoffee,
  averagePrice,
  calculateOrder,
  findById,
  listAvailable,
  listByType,
  removeCoffee,
} from './menu-functions.ts';

export class CoffeeMenu {
  #items: Coffee[];

  constructor(items: Coffee[]) {
    // คัดลอกข้อมูลเพื่อไม่ให้กระทบ initialMenu
    this.#items = items.map((coffee) => ({ ...coffee }));
  }

  add(item: Coffee): void {
    addCoffee(this.#items, item);
  }

  remove(id: number): boolean {
    return removeCoffee(this.#items, id);
  }

  getAll(): Coffee[] {
    return this.#items.map((coffee) => ({ ...coffee }));
  }

  getAvailable(): Coffee[] {
    return listAvailable(this.#items);
  }

  getByType(type: CoffeeType): Coffee[] {
    return listByType(this.#items, type);
  }

  findById(id: number): Coffee | undefined {
    const coffee = findById(this.#items, id);
    return coffee ? { ...coffee } : undefined;
  }

  order(ids: number[]): number {
    return calculateOrder(this.#items, ids);
  }

  getAveragePrice(): number {
    return averagePrice(this.#items);
  }

  get size(): number {
    return this.#items.length;
  }
}
