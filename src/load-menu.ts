
import { readFile } from 'node:fs/promises';
import type { Coffee } from './coffee.ts';

const TYPES = ['hot', 'iced', 'frappe'];

export function isCoffee(value: unknown): value is Coffee {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const v = value as Record<string, unknown>;

  return (
    typeof v.id === 'number' &&
    typeof v.name === 'string' &&
    typeof v.price === 'number' &&
    typeof v.type === 'string' &&
    TYPES.includes(v.type) &&
    typeof v.available === 'boolean'
  );
}

export async function loadMenu(path: string): Promise<Coffee[]> {
  const raw = await readFile(path, 'utf-8');
  const data: unknown = JSON.parse(raw);

  if (!Array.isArray(data)) {
    throw new Error('menu file must contain an array');
  }

  const validCoffees: Coffee[] = [];

  for (const item of data) {
    if (isCoffee(item)) {
      validCoffees.push(item);
    } else {
      console.warn('[คำเตือน] รูปแบบข้อมูลไม่ถูกต้อง (ข้ามรายการ):', item);
    }
  }

  return validCoffees;
}
