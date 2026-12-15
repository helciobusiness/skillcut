export type RenderEngineId =
  | 'threejs'
  | 'babylonjs'
  | 'playcanvas'
  | 'aframe'
  | 'cesiumjs'
  | 'ogl'
  | 'react-three-fiber';

export interface RenderEngineInfo {
  id: RenderEngineId;
  name: string;
  strengths: string[];
  bestForStyles: string[];
  combinesWellWith: RenderEngineId[];
}

export const RENDER_ENGINES: Record<RenderEngineId, RenderEngineInfo> = {
  threejs: {
    id: 'threejs',
    name: 'Three.js',
    strengths: [
      'Ecossistema gigante e flexível',
      'Excelente controlo programático de câmara, luz e geometria procedural',
      'Fácil de renderizar frame a frame em headless browser',
    ],
    bestForStyles: [
      'Palito 2D em cenário 3D',
      'Blocos / Voxel / Low-poly',
      'Documentário 3D genérico',
      '3D realista com PBR + HDRI',
      'Esboço de câmara para fluxo híbrido IA',
    ],
    combinesWellWith: ['cesiumjs', 'ogl', 'react-three-fiber'],
  },
  babylonjs: {
    id: 'babylonjs',
    name: 'Babylon.js',
    strengths: [
      'PBR avançado, iluminação global e sombras prontas out-of-the-box',
      'Física integrada (Havok) e sistema robusto de partículas',
      'Ótimo para simulações físicas e cenas 3D realistas complexas',
    ],
    bestForStyles: [
      '3D realista com física real',
      'Simulações mecânicas, fluidos e destruição',
      'Cenas cinematográficas com iluminação complexa',
    ],
    combinesWellWith: ['cesiumjs'],
  },
  playcanvas: {
    id: 'playcanvas',
    name: 'PlayCanvas',
    strengths: [
      'Engine WebGL/WebGPU focada em alta performance e carregamento leve',
      'Ótimo suporte a lightmaps, materiais PBR e animações de jogo',
    ],
    bestForStyles: [
      'Animações estilo jogo 3D',
      'Cenas leves com muitos objetos e iluminação baked',
    ],
    combinesWellWith: ['threejs'],
  },
  aframe: {
    id: 'aframe',
    name: 'A-Frame',
    strengths: [
      'Declarativo em HTML com arquitetura Entity-Component-System (ECS)',
      'Baseado em Three.js, permite prototipagem ultrarrápida de cenas estruturadas',
    ],
    bestForStyles: [
      'Protótipos rápidos de cenários 3D',
      'Cenas expositivas e educativas modulares',
      'Experiências 360° e tours espaciais',
    ],
    combinesWellWith: ['threejs'],
  },
  cesiumjs: {
    id: 'cesiumjs',
    name: 'CesiumJS',
    strengths: [
      'Globo 3D geoespacial real com terreno, satélite e edifícios 3D (3D Tiles)',
      'Voos de câmara cinematográficos sobre mapas reais e trajetórias GPS',
    ],
    bestForStyles: [
      'Documentário geopolítico / histórico com mapas 3D',
      'Rotas aéreas, expedições e visualização geográfica',
      'Comparação de cidades e monumentos em escala real',
    ],
    combinesWellWith: ['threejs', 'babylonjs', 'react-three-fiber'],
  },
  ogl: {
    id: 'ogl',
    name: 'OGL',
    strengths: [
      'Biblioteca WebGL minimalista ultraleve sem overhead',
      'Controlo direto sobre GLSL shaders e pós-processamento customizado',
    ],
    bestForStyles: [
      'Motion graphics estilizados e abstratos',
      'Pixel art / shaders retrô / efeitos visuais puros',
      'Transições e fundos generativos de altíssima performance',
    ],
    combinesWellWith: ['threejs', 'react-three-fiber'],
  },
  'react-three-fiber': {
    id: 'react-three-fiber',
    name: 'React Three Fiber (R3F)',
    strengths: [
      'Three.js declarativo em React com @react-three/drei e postprocessing',
      'Fácil integração com HTML/CSS overlays (legendas, cartões, gráficos)',
      'Ponte natural para Remotion e evolução futura para Web App',
    ],
    bestForStyles: [
      'Documentário moderno com cartões flutuantes e tipografia',
      'Infográficos 3D animados e explainers',
      'Cenas reutilizáveis baseadas em componentes',
    ],
    combinesWellWith: ['threejs', 'cesiumjs', 'ogl'],
  },
};

export const VALID_ENGINE_IDS = Object.keys(RENDER_ENGINES) as RenderEngineId[];

export function isValidEngine(id: string): id is RenderEngineId {
  return VALID_ENGINE_IDS.includes(id as RenderEngineId);
}
