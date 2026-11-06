import { describe, expect, it } from 'vitest';
import { loadGraphviz, renderDiagram, RenderError } from './render';
import { ErrorCode } from '@/lib/errors';

describe('render module', () => {
  it('loads the real hpcc-js wasm Graphviz API', async () => {
    const graphviz = await loadGraphviz();
    const svg = await graphviz.layout('digraph G { A -> B }', 'svg', 'dot');

    expect(svg).toContain('<svg');
    expect(svg).toContain('A');
  });

  describe('renderDiagram', () => {
    it('throws REMOTE_DISABLED for non-local engine when remote is disabled', async () => {
      await expect(
        renderDiagram(
          { engine: 'plantuml', format: 'svg', code: 'A -> B' },
          { enableRemoteRendering: false },
        ),
      ).rejects.toMatchObject({ code: ErrorCode.REMOTE_DISABLED });
    });

    it('throws REMOTE_DISABLED for non-local format when remote is disabled', async () => {
      await expect(
        renderDiagram(
          { engine: 'mermaid', format: 'png', code: 'A -> B' },
          { enableRemoteRendering: false },
        ),
      ).rejects.toMatchObject({ code: ErrorCode.REMOTE_DISABLED });
    });

    it('returns a RenderError instance with correct name', async () => {
      try {
        await renderDiagram(
          { engine: 'plantuml', format: 'svg', code: 'A -> B' },
          { enableRemoteRendering: false },
        );
      } catch (e) {
        expect(e).toBeInstanceOf(RenderError);
        expect((e as Error).name).toBe('RenderError');
      }
    });
  });
});
