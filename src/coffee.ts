export type CoffeeType = 'hot' | 'iced' | 'frappe';

export interface Coffee {
  id: number;
  name: string;
  price: number;
  type: CoffeeType;
  available: boolean;
}

export const initialMenu: Coffee[] = [
  { id: 1, name: 'Espresso', price: 50, type: 'hot', available: true },
  { id: 2, name: 'Iced Americano', price: 60, type: 'iced', available: true },
  { id: 3, name: 'Iced Latte', price: 70, type: 'iced', available: true },
  { id: 4, name: 'Caramel Frappe', price: 85, type: 'frappe', available: true },
  { id: 5, name: 'Mocha Frappe', price: 80, type: 'frappe', available: false },
];
