import { z } from 'zod';
import { insertHotelSchema, hotels } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  hotels: {
    list: {
      method: 'GET' as const,
      path: '/api/hotels',
      input: z.object({
        search: z.string().optional(),
        location: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof hotels.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/hotels/:id',
      responses: {
        200: z.custom<typeof hotels.$inferSelect & { prices: any[] }>(),
        404: errorSchemas.notFound,
      },
    },
    // Endpoint to trigger a "crawl" (simulation)
    crawl: {
      method: 'POST' as const,
      path: '/api/crawl',
      responses: {
        200: z.object({ message: z.string(), count: z.number() }),
      },
    }
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
