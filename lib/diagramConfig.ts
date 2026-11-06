export type Engine =
  | 'mermaid'
  | 'plantuml'
  | 'graphviz'
  | 'd2'
  | 'dbml'
  | 'nomnoml'
  | 'ditaa'
  | 'blockdiag'
  | 'nwdiag'
  | 'actdiag'
  | 'seqdiag'
  | 'erd'
  | 'svgbob'
  | 'wavedrom'
  | 'vega'
  | 'vegalite';

export type Format = 'svg' | 'png' | 'pdf';

export const ENGINES: Engine[] = [
  'mermaid',
  'plantuml',
  'graphviz',
  'd2',
  'dbml',
  'nomnoml',
  'ditaa',
  'blockdiag',
  'nwdiag',
  'actdiag',
  'seqdiag',
  'erd',
  'svgbob',
  'wavedrom',
  'vega',
  'vegalite',
];
export const ENGINE_SET: Set<Engine> = new Set(ENGINES);

export const FORMATS: Format[] = ['svg', 'png', 'pdf'];
export const FORMAT_SET: Set<Format> = new Set(FORMATS);

export const ENGINE_LABELS: Record<Engine, string> = {
  mermaid: 'Mermaid',
  dbml: 'DBML (数据库建模)',
  plantuml: 'PlantUML',
  graphviz: 'Graphviz (DOT)',
  d2: 'D2',
  nomnoml: 'Nomnoml',
  ditaa: 'Ditaa',
  blockdiag: 'BlockDiag',
  nwdiag: 'NwDiag (网络图)',
  actdiag: 'ActDiag (活动图)',
  seqdiag: 'SeqDiag (时序图)',
  erd: 'ERD (实体关系图)',
  svgbob: 'SVGBob (ASCII)',
  wavedrom: 'WaveDrom (波形图)',
  vega: 'Vega',
  vegalite: 'Vega-Lite',
};

export const ENGINE_CATEGORIES: Record<string, Engine[]> = {
  常用图表: ['mermaid', 'plantuml', 'graphviz', 'd2'],
  流程图系列: ['blockdiag', 'actdiag'],
  时序与网络: ['seqdiag', 'nwdiag'],
  数据可视化: ['vega', 'vegalite', 'wavedrom'],
  'ASCII 艺术': ['ditaa', 'svgbob', 'nomnoml'],
  数据建模: ['erd', 'dbml'],
};

export const LOCAL_RENDER_ENGINES: Engine[] = ['mermaid', 'graphviz'];

export type EngineDisplayCategory = {
  name: string;
  engines: Engine[];
  description: string;
};

export const LANDING_ENGINE_CATEGORIES: EngineDisplayCategory[] = [
  {
    name: '常用图表',
    engines: ['mermaid', 'plantuml', 'graphviz', 'd2'],
    description: '最流行的图表引擎，覆盖大部分使用场景',
  },
  {
    name: '流程图系列',
    engines: ['blockdiag', 'actdiag'],
    description: '专注于流程图和活动图',
  },
  {
    name: '数据可视化',
    engines: ['vega', 'vegalite', 'wavedrom'],
    description: '数据驱动的可视化方案',
  },
  {
    name: '其他专业工具',
    engines: ['nomnoml', 'ditaa', 'svgbob', 'erd', 'dbml'],
    description: '特定领域的专业图表工具',
  },
];

export const FORMAT_LABELS: Record<Format, string> = {
  svg: 'SVG',
  png: 'PNG',
  pdf: 'PDF',
};

export type EngineConfig = {
  id: Engine;
  label: string;
  supportsLocalRender: boolean;
  krokiType: string;
  supportedFormats: Format[];
  description?: string;
  docUrl?: string;
};

export const ENGINE_CONFIGS: Record<Engine, EngineConfig> = {
  mermaid: {
    id: 'mermaid',
    label: ENGINE_LABELS.mermaid,
    supportsLocalRender: true,
    krokiType: 'mermaid',
    supportedFormats: ['svg', 'png'],
    description: '支持流程图、时序图、类图、甘特图等多种图表',
    docUrl: 'https://mermaid.js.org/',
  },
  dbml: {
    id: 'dbml',
    label: ENGINE_LABELS.dbml,
    supportsLocalRender: false,
    krokiType: 'dbml',
    supportedFormats: ['svg'],
    description: '数据库模式建模语言，可生成 ER 风格结构图',
    docUrl: 'https://dbml.dbdiagram.io/docs/',
  },
  plantuml: {
    id: 'plantuml',
    label: ENGINE_LABELS.plantuml,
    supportsLocalRender: false,
    krokiType: 'plantuml',
    supportedFormats: ['svg', 'png', 'pdf'],
    description: 'UML 图表专家，支持类图、用例图、组件图等',
    docUrl: 'https://plantuml.com/',
  },
  graphviz: {
    id: 'graphviz',
    label: ENGINE_LABELS.graphviz,
    supportsLocalRender: true,
    krokiType: 'graphviz',
    supportedFormats: ['svg', 'png', 'pdf'],
    description: '强大的图形可视化工具，使用 DOT 语言',
    docUrl: 'https://graphviz.org/',
  },
  d2: {
    id: 'd2',
    label: ENGINE_LABELS.d2,
    supportsLocalRender: false,
    krokiType: 'd2',
    supportedFormats: ['svg'],
    description: '现代声明式图表语言，简洁直观',
    docUrl: 'https://d2lang.com/',
  },
  nomnoml: {
    id: 'nomnoml',
    label: ENGINE_LABELS.nomnoml,
    supportsLocalRender: false,
    krokiType: 'nomnoml',
    supportedFormats: ['svg'],
    description: '简洁的 UML 绘图工具',
    docUrl: 'https://nomnoml.com/',
  },
  ditaa: {
    id: 'ditaa',
    label: ENGINE_LABELS.ditaa,
    supportsLocalRender: false,
    krokiType: 'ditaa',
    supportedFormats: ['svg', 'png'],
    description: '将 ASCII 艺术转换为精美图表',
  },
  blockdiag: {
    id: 'blockdiag',
    label: ENGINE_LABELS.blockdiag,
    supportsLocalRender: false,
    krokiType: 'blockdiag',
    supportedFormats: ['svg', 'png', 'pdf'],
    description: '简单的块状图生成器',
  },
  nwdiag: {
    id: 'nwdiag',
    label: ENGINE_LABELS.nwdiag,
    supportsLocalRender: false,
    krokiType: 'nwdiag',
    supportedFormats: ['svg', 'png', 'pdf'],
    description: '网络拓扑图绘制工具',
  },
  actdiag: {
    id: 'actdiag',
    label: ENGINE_LABELS.actdiag,
    supportsLocalRender: false,
    krokiType: 'actdiag',
    supportedFormats: ['svg', 'png', 'pdf'],
    description: '活动图生成器',
  },
  seqdiag: {
    id: 'seqdiag',
    label: ENGINE_LABELS.seqdiag,
    supportsLocalRender: false,
    krokiType: 'seqdiag',
    supportedFormats: ['svg', 'png', 'pdf'],
    description: '简单的时序图绘制工具',
  },
  erd: {
    id: 'erd',
    label: ENGINE_LABELS.erd,
    supportsLocalRender: false,
    krokiType: 'erd',
    supportedFormats: ['svg', 'png', 'pdf'],
    description: '实体关系图绘制工具',
  },
  svgbob: {
    id: 'svgbob',
    label: ENGINE_LABELS.svgbob,
    supportsLocalRender: false,
    krokiType: 'svgbob',
    supportedFormats: ['svg'],
    description: '将 ASCII 文本转换为 SVG 图形',
  },
  wavedrom: {
    id: 'wavedrom',
    label: ENGINE_LABELS.wavedrom,
    supportsLocalRender: false,
    krokiType: 'wavedrom',
    supportedFormats: ['svg'],
    description: '数字时序波形图生成器',
    docUrl: 'https://wavedrom.com/',
  },
  vega: {
    id: 'vega',
    label: ENGINE_LABELS.vega,
    supportsLocalRender: false,
    krokiType: 'vega',
    supportedFormats: ['svg', 'png', 'pdf'],
    description: '声明式可视化语法',
    docUrl: 'https://vega.github.io/vega/',
  },
  vegalite: {
    id: 'vegalite',
    label: ENGINE_LABELS.vegalite,
    supportsLocalRender: false,
    krokiType: 'vegalite',
    supportedFormats: ['svg', 'png', 'pdf'],
    description: '高级交互式可视化语法',
    docUrl: 'https://vega.github.io/vega-lite/',
  },
};

/** Markdown 代码块语言标签 */
export const ENGINE_LANG_MAP: Record<Engine, string> = {
  mermaid: 'mermaid',
  dbml: 'dbml',
  graphviz: 'dot',
  plantuml: 'plantuml',
  d2: 'd2',
  blockdiag: 'blockdiag',
  seqdiag: 'seqdiag',
  actdiag: 'actdiag',
  nwdiag: 'nwdiag',
  erd: 'erd',
  vega: 'json',
  vegalite: 'json',
  wavedrom: 'json',
  ditaa: 'ditaa',
  svgbob: 'svgbob',
  nomnoml: 'nomnoml',
};

/** 源代码文件扩展名 */
export const ENGINE_EXT_MAP: Record<Engine, string> = {
  mermaid: 'mmd',
  dbml: 'dbml',
  graphviz: 'dot',
  plantuml: 'puml',
  d2: 'd2',
  blockdiag: 'diag',
  seqdiag: 'diag',
  actdiag: 'diag',
  nwdiag: 'diag',
  erd: 'er',
  vega: 'vg.json',
  vegalite: 'vl.json',
  wavedrom: 'json',
  ditaa: 'ditaa',
  svgbob: 'bob',
  nomnoml: 'nomnoml',
};

/** JSON 格式引擎集合（用于语法高亮等场景） */
export const JSON_ENGINES: ReadonlySet<Engine> = new Set<Engine>(['vega', 'vegalite', 'wavedrom']);

export function isEngine(value: unknown): value is Engine {
  return typeof value === 'string' && (ENGINE_SET as Set<string>).has(value);
}

/**
 * 旧版本使用过的引擎名到当前引擎的迁移表。
 * 保留旧工作区/旧分享链接的可读性，而不是让整份数据校验失败。
 */
const LEGACY_ENGINE_ALIASES: Record<string, Engine> = {
  flowchart: 'mermaid',
};

export function normalizeEngine(value: unknown): Engine | null {
  if (typeof value !== 'string') return null;
  if (isEngine(value)) return value;
  return LEGACY_ENGINE_ALIASES[value] ?? null;
}

export function isFormat(value: unknown): value is Format {
  return typeof value === 'string' && (FORMAT_SET as Set<string>).has(value);
}

export function getKrokiType(engine: Engine): string {
  return ENGINE_CONFIGS[engine].krokiType;
}

export function canUseLocalRender(engine: Engine, format: Format): boolean {
  return ENGINE_CONFIGS[engine].supportsLocalRender && format === 'svg';
}

export function getSupportedFormats(engine: Engine): Format[] {
  return ENGINE_CONFIGS[engine].supportedFormats;
}

export function isFormatSupported(engine: Engine, format: Format): boolean {
  return ENGINE_CONFIGS[engine].supportedFormats.includes(format);
}
