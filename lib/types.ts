/**
 * 核心类型定义
 *
 * 包含图表文档类型和相关运行时类型守卫。
 */

import {
  getSupportedFormats,
  isEngine,
  isFormat,
  isFormatSupported,
  normalizeEngine,
} from './diagramConfig';

// ============================================================================
// DiagramDoc 类型
// ============================================================================

/**
 * 工作区中的单个图表文档
 */
export type DiagramDoc = {
  id: string;
  name: string;
  engine: import('./diagramConfig').Engine;
  format: import('./diagramConfig').Format;
  code: string;
  updatedAt?: string;
};

// ============================================================================
// 工作区持久化类型
// ============================================================================

/**
 * 工作区持久化数据类型
 */
export type PersistedWorkspaceData = {
  diagrams: DiagramDoc[];
  currentId?: string;
};

// ============================================================================
// 运行时类型守卫
// ============================================================================

/**
 * 检查对象是否为有效的 DiagramDoc
 */
export function isDiagramDoc(value: unknown): value is DiagramDoc {
  if (typeof value !== 'object' || value === null) return false;
  const obj = value as Record<string, unknown>;

  return (
    typeof obj.id === 'string' &&
    obj.id.length > 0 &&
    typeof obj.name === 'string' &&
    isEngine(obj.engine) &&
    isFormat(obj.format) &&
    typeof obj.code === 'string' &&
    (typeof obj.updatedAt === 'undefined' || typeof obj.updatedAt === 'string')
  );
}

/**
 * 检查数组是否为有效的 DiagramDoc 数组
 */
export function isDiagramDocArray(value: unknown): value is DiagramDoc[] {
  return Array.isArray(value) && value.every(isDiagramDoc);
}

/**
 * 验证并清理 DiagramDoc 数组，过滤掉无效项
 */
export function sanitizeDiagramDocs(value: unknown): DiagramDoc[] {
  if (!Array.isArray(value)) return [];
  return value.filter(isDiagramDoc);
}

/**
 * 检查对象是否为有效的工作区持久化数据
 */
export function isPersistedWorkspace(value: unknown): value is PersistedWorkspaceData {
  if (typeof value !== 'object' || value === null) return false;
  const obj = value as Record<string, unknown>;

  if (!Array.isArray(obj.diagrams)) return false;
  if (!isDiagramDocArray(obj.diagrams)) return false;

  if (obj.currentId !== undefined && typeof obj.currentId !== 'string') return false;

  return true;
}

/**
 * 检测旧工作区中是否仍有已移除的 Flowchart.js 引擎。
 * 迁移只能改引擎名，无法自动把 Flowchart.js 语法转换成 Mermaid 语法。
 */
export function hasLegacyFlowchartDocuments(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) return false;
  const diagrams = (value as Record<string, unknown>).diagrams;
  if (!Array.isArray(diagrams)) return false;

  return diagrams.some((diagram) => {
    if (typeof diagram !== 'object' || diagram === null) return false;
    return (diagram as Record<string, unknown>).engine === 'flowchart';
  });
}

/**
 * 读取旧工作区时把已移除的引擎名迁移到当前引擎，避免整份数据校验失败。
 */
export function migratePersistedWorkspace(value: unknown): PersistedWorkspaceData | null {
  if (typeof value !== 'object' || value === null) return null;
  const obj = value as Record<string, unknown>;
  if (!Array.isArray(obj.diagrams)) return null;

  const diagrams = obj.diagrams.map((diagram) => {
    if (typeof diagram !== 'object' || diagram === null) return diagram;
    const doc = diagram as Record<string, unknown>;
    const engine = normalizeEngine(doc.engine);
    if (!engine) return diagram;
    const format =
      isFormat(doc.format) && isFormatSupported(engine, doc.format)
        ? doc.format
        : (getSupportedFormats(engine)[0] ?? 'svg');
    return { ...doc, engine, format };
  });

  const candidate = { ...obj, diagrams };
  return isPersistedWorkspace(candidate) ? candidate : null;
}

/**
 * 安全解析 JSON 并验证类型
 */
export function safeParseJson<T>(
  json: string,
  guard: (value: unknown) => value is T,
  fallback: T,
): T {
  try {
    const parsed = JSON.parse(json);
    return guard(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}
