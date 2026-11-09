import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { NextRequest } from 'next/server';
import { POST } from './route';
import { resetRateLimitForTests } from '@/lib/server/rateLimit';

// Mock fetch for Kroki
vi.stubGlobal('fetch', vi.fn());

const validBody = JSON.stringify({
  engine: 'mermaid',
  format: 'svg',
  code: 'graph TD[A-->B]',
});

describe('Rate Limiting', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.unstubAllEnvs();
    vi.stubEnv('TRUST_PROXY', 'false');
    resetRateLimitForTests();
    // Mock successful Kroki response
    vi.mocked(fetch).mockResolvedValue(
      new Response('<svg>test</svg>', {
        status: 200,
        headers: { 'content-type': 'image/svg+xml' },
      }),
    );
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('allows requests within rate limit', async () => {
    const makeRequest = () =>
      new NextRequest('http://localhost/api/render', {
        method: 'POST',
        body: JSON.stringify({
          engine: 'mermaid',
          format: 'svg',
          code: 'graph TD[A-->B]',
        }),
        headers: { 'x-forwarded-for': '192.168.1.1' },
      });

    // Make multiple requests within limit
    for (let i = 0; i < 5; i++) {
      const response = await POST(makeRequest());
      expect(response.status).toBe(200);
    }
  });

  it('handles missing x-forwarded-for header', async () => {
    const request = new NextRequest('http://localhost/api/render', {
      method: 'POST',
      body: JSON.stringify({
        engine: 'mermaid',
        format: 'svg',
        code: 'graph TD[A-->B]',
      }),
    });

    const response = await POST(request);
    // Should still work with 'unknown' IP
    expect(response.status).toBe(200);
  });

  it('handles multiple IPs separately when TRUST_PROXY is enabled', async () => {
    vi.stubEnv('TRUST_PROXY', 'true');
    const makeRequest = (ip: string) =>
      new NextRequest('http://localhost/api/render', {
        method: 'POST',
        body: validBody,
        headers: { 'x-forwarded-for': ip },
      });

    const response1 = await POST(makeRequest('192.168.1.10'));
    const response2 = await POST(makeRequest('192.168.1.20'));

    expect(response1.status).toBe(200);
    expect(response2.status).toBe(200);
  });

  it('uses the proxy-appended rightmost X-Forwarded-For hop', async () => {
    vi.stubEnv('TRUST_PROXY', 'true');
    // 客户端可以伪造左侧任意多个值；代理追加的真实地址在最右侧。
    const request = new NextRequest('http://localhost/api/render', {
      method: 'POST',
      body: validBody,
      headers: { 'x-forwarded-for': '10.0.0.1, 192.168.1.1, 172.16.0.1' },
    });

    const response = await POST(request);
    expect(response.status).toBe(200);
  });

  it('does not let rotating X-Forwarded-For create unlimited buckets without TRUST_PROXY', async () => {
    let limited = false;
    for (let i = 0; i < 101; i++) {
      const request = new NextRequest('http://localhost/api/render', {
        method: 'POST',
        body: validBody,
        // 每个请求都换一个伪造 IP，旧实现会让每个 key 都拿到独立配额。
        headers: { 'x-forwarded-for': `10.0.${i >> 8}.${i & 255}` },
      });
      const response = await POST(request);
      if (response.status === 429) {
        limited = true;
        break;
      }
    }

    expect(limited).toBe(true);
  });
});
