import { NextResponse } from 'next/server';
import { isStaticExport } from '@/lib/runtime';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Liveness probe.
 *
 * This endpoint must stay independent of Kroki: Docker and Kubernetes use it
 * to decide whether the web process is alive, not whether a remote renderer is
 * reachable. Use `/api/readyz` for the dependency check.
 */
export async function GET() {
  return NextResponse.json(
    {
      status: 'ok',
      timestamp: new Date().toISOString(),
      version: process.env.npm_package_version || '1.0.0',
      mode: isStaticExport ? 'static' : 'full',
    },
    { status: 200 },
  );
}
