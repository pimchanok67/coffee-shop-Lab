export type CoffeeType = 'hot' | 'iced' | 'frappe';

export interface Coffee {
  id: number;
  name: string;
  price: number;
  type: CoffeeType;
  description: string;
  available: boolean;
}

export type NewCoffee = Omit<Coffee, 'id'>;

export interface CoffeeRepository {
  findAll(): Promise<Coffee[]>;
  findById(id: number): Promise<Coffee | undefined>;
  create(data: NewCoffee): Promise<Coffee>;
  update(id: number, data: Partial<NewCoffee>): Promise<Coffee | undefined>;
  remove(id: number): Promise<boolean>;
}

export class CoffeeService implements CoffeeRepository {
  private coffees: Coffee[];
  private nextId: number;

  constructor(initialCoffees: NewCoffee[] = []) {
    this.nextId = 1;
    this.coffees = initialCoffees.map((item) => ({
      ...item,
      id: this.nextId++,
    }));
  }

  async findAll(): Promise<Coffee[]> {
    return [...this.coffees];
  }

  async findById(id: number): Promise<Coffee | undefined> {
    return this.coffees.find((item) => item.id === id);
  }

  async create(data: NewCoffee): Promise<Coffee> {
    const newCoffee: Coffee = {
      id: this.nextId++,
      name: data.name,
      price: data.price,
      type: data.type,
      description: data.description,
      available: data.available,
    };
    this.coffees.push(newCoffee);
    return newCoffee;
  }

  async update(id: number, data: Partial<NewCoffee>): Promise<Coffee | undefined> {
    const coffee = this.coffees.find((item) => item.id === id);
    if (!coffee) {
      return undefined;
    }

    if (data.name !== undefined) coffee.name = data.name;
    if (data.price !== undefined) coffee.price = data.price;
    if (data.type !== undefined) coffee.type = data.type;
    if (data.description !== undefined) coffee.description = data.description;
    if (data.available !== undefined) coffee.available = data.available;

    return coffee;
  }

  async remove(id: number): Promise<boolean> {
    const index = this.coffees.findIndex((item) => item.id === id);
    if (index === -1) {
      return false;
    }

    this.coffees.splice(index, 1);
    return true;
  }
}