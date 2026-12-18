import { describe, it, expect } from 'vitest';
import { app } from '../app.ts';

describe('Coffee Shop API', () => {
  it('GET /api/coffees ควรคืนค่า 200 และเป็น array ของเมนู', async () => {
    const res = await app.request('/api/coffees');
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThanOrEqual(3);
  });

  it('POST /api/coffees ข้อมูลครบควรได้ 201 และสามารถนำ id ไป GET ได้ 200', async () => {
    const payload = {
      name: 'Mocha Frappe',
      price: 75,
      type: 'frappe',
    };

    const postRes = await app.request('/api/coffees', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    expect(postRes.status).toBe(201);
    const created = await postRes.json();
    expect(created.name).toBe('Mocha Frappe');
    expect(created.description).toBe('');
    expect(created.available).toBe(true);
    expect(typeof created.id).toBe('number');

    // นำ id ที่ได้ไป GET ต่อ
    const getRes = await app.request(`/api/coffees/${created.id}`);
    expect(getRes.status).toBe(200);
    const fetched = await getRes.json();
    expect(fetched.id).toBe(created.id);
    expect(fetched.name).toBe('Mocha Frappe');
  });

  it('POST /api/coffees ข้อมูลไม่ครบควรได้ 400 พร้อมข้อความ error', async () => {
    const res = await app.request('/api/coffees', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Missing Price and Type' }),
    });

    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data).toHaveProperty('error');
  });

  it('PATCH /api/coffees/:id สามารถเปลี่ยน available เป็น false ได้', async () => {
    const res = await app.request('/api/coffees/1', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ available: false }),
    });

    expect(res.status).toBe(200);
    const updated = await res.json();
    expect(updated.available).toBe(false);
  });

  it('DELETE /api/coffees/:id ที่ไม่มีอยู่จริงควรได้ 404', async () => {
    const res = await app.request('/api/coffees/9999', {
      method: 'DELETE',
    });

    expect(res.status).toBe(404);
    const data = await res.json();
    expect(data).toHaveProperty('error');
  });
});