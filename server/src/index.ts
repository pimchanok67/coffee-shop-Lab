import { serve } from '@hono/node-server';
import { app } from './app.ts';

const port = Number(process.env.PORT) || 8081;

serve(
  {
    fetch: app.fetch,
    port,
  },
  (info) => {
    console.log(`Coffee Shop API server is running on http://localhost:${info.port}`);
  }
);