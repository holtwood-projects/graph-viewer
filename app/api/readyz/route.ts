import { NextResponse } from 'next/server';
import { isStaticExport } from '@/lib/runtime';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const KROKI_CHECK_TIMEOUT_MS = 3000;

type KrokiCheck = {
  status: 'ok' | 'error';
  latency?: number;
  error?: string;
};

async function checkKroki(): Promise<KrokiCheck> {
  const krokiBaseUrl = process.env.KROKI_BASE_URL || 'https://kroki.io';
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), KROKI_CHECK_TIMEOUT_MS);
  const start = Date.now();

  try {
    const response = await fetch(`${krokiBaseUrl}/graphviz/svg`, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain',
      },
      body: 'digraph G { A -> B }',
      signal: controller.signal,
    });

    if (!response.ok) {
      return { status: 'error', error: `HTTP ${response.status}` };
    }

    return { status: 'ok', latency: Date.now() - start };
  } catch (error: unknown) {
    return {
      status: 'error',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Readiness probe for the full-service deployment.
 *
 * Returns 503 when the configured Kroki renderer cannot be reached. Local-only
 * deployments should keep using `/api/healthz`.
 */
export async function GET() {
  if (isStaticExport) {
    return NextResponse.json(
      {
        status: 'ok',
        timestamp: new Date().toISOString(),
        mode: 'static',
        checks: { kroki: { status: 'skipped' } },
      },
      { status: 200 },
    );
  }

  const kroki = await checkKroki();
  const ready = kroki.status === 'ok';

  return NextResponse.json(
    {
      status: ready ? 'ok' : 'degraded',
      timestamp: new Date().toISOString(),
      version: process.env.npm_package_version || '1.0.0',
      checks: { kroki },
    },
    { status: ready ? 200 : 503 },
  );
}
