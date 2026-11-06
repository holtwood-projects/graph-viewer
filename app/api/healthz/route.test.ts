import { describe, expect, it } from 'vitest';
import { GET } from '@/app/api/healthz/route';

describe('GET /api/healthz', () => {
  it('returns a fast liveness payload without contacting Kroki', async () => {
    const response = await GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({
      status: 'ok',
      version: expect.any(String),
      mode: expect.any(String),
      timestamp: expect.any(String),
    });
  });

  it('returns a valid ISO timestamp', async () => {
    const response = await GET();
    const data = await response.json();
    const timestamp = new Date(data.timestamp);

    expect(Number.isNaN(timestamp.getTime())).toBe(false);
  });
});
