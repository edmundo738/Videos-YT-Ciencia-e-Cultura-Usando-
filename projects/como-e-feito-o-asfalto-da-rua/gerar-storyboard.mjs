// Storyboard (36 cenas) alinhado às frases.json da narração.
// Rode: node projects/como-e-feito-o-asfalto-da-rua/gerar-storyboard.mjs
import fs from 'node:fs';
const S = [];
const add = (inicio, fim, c) => S.push({ inicio, fim, ...c });
const DUR = 123.2;

const casas = () => [
  { id: 'casaL', asset: 'casa_simples', pos: [-13, 0, -4], giro: 90 },
  { id: 'casaL2', asset: 'casa_colonial', pos: [-13.5, 0, 14], giro: 90 },
  { id: 'casaR', asset: 'sobrado', pos: [13, 0, 6], giro: -90 },
  { id: 'casaR2', asset: 'casa_simples', variante: 'azul', pos: [13, 0, -10], giro: -90 },
  { id: 'arv1', asset: 'arvore_redonda', pos: [8.2, 0.2, -2], params: { seed: 2 } },
  { id: 'arv2', asset: 'arvore_redonda', pos: [-8, 0.2, 8], params: { seed: 5 } },
  { id: 'poste', asset: 'poste_luz', pos: [6.1, 0.2, -7] },
];
const rua = (len = 70, p = {}) => ({ id: 'rua', asset: 'rua_reta', pos: [0, 0, 0], params: { length: len, ...p } });
const talk = (de, ate, extra = {}) => ({ clip: 'talk', de, ate, fala: true, camada: 1, mascara: ['head', 'face', 'armL'], ...extra });
const cam0 = (em) => [{ em, alvo: 'camera' }];
const fl = (material, origem, destino, extra = {}) => ({ material, origem, ...(destino ? { destino } : {}), ...extra });
const CIDADE = { fundo: 'cidade' };
const CAMPO = { fundo: 'campo' };
const TERRA = { fundo: 'campo', chao: 'terra' };
const IND = { fundo: 'industrial', chao: 'concreto' };
const CHUVA = { fundo: 'cidade', clima: 'chuva' };

// ---------------------------------------------------------------- gancho
add(0, 5.1, { // 1  a rua não é só asfalto
  ambiente: CIDADE,
  objetos: [rua(), ...casas(),
    { id: 'carro', asset: 'carro_sedan', variante: 'taxi', pos: [-1.7, 0.06, -26], giro: 0, movimentos: [{ de: 0, ate: 5.1, para: [-1.7, 24] }] }],
  personagens: [{ id: 'guia', preset: 'construtor', pos: [4.9, 0.2, 9], giro: 0, viraPara: cam0(0),
    acoes: [{ clip: 'point', de: 1.2, ate: 4.4, params: { dir: 'down' } }, talk(0, 5.1)] }],
  fluxos: [fl('poeira', { ancora: 'carro', desloca: [0, 0.2, -3] }, null, { taxa: 12 })],
  camera: { tipo: 'travelling', de: { pos: [7.6, 0.75, 19], olha: [0.6, 1.5, 7] }, para: { pos: [6.2, 0.65, 15.6], olha: [0.4, 1.45, 7] }, fov: 48 },
  textos: [{ texto: 'A RUA NÃO É SÓ ASFALTO', de: 0.2, ate: 5.0, estilo: 'titulo' }],
});
add(5.1, 7.8, { // 2  camadas / 4 cm
  transicao: 'flash', ambiente: CIDADE,
  objetos: [rua(), ...casas(), { id: 'corte', asset: 'rua_camadas', pos: [3.2, 0, 4], etapa: [[5.1, 0.15], [7.8, 1]] }],
  personagens: [{ id: 'guia', preset: 'construtor', pos: [-2.6, 0.2, 6], giro: 0, viraPara: cam0(5.1),
    acoes: [{ clip: 'point', de: 5.4, ate: 7.8, params: { dir: 'forward' } }, talk(5.1, 7.8)] }],
  camera: { tipo: 'enquadrar', alvo: 'corte', plano: 'close', angulo: 22, elevacao: 12, aproxima: 0.95 },
  elementos: [{ tipo: 'etiqueta', texto: 'capa: 4 cm', pos: [0.3, 0.28], de: 6.2, ate: 7.7 }],
});
add(7.8, 11.9, { // 3  você vai construir uma rua
  transicao: 'flash', ambiente: CIDADE,
  objetos: [rua(), ...casas(),
    { id: 'cam', asset: 'caminhao_cacamba', variante: 'amarelo', pos: [1.7, 0.06, -30], giro: 0, movimentos: [{ de: 7.8, ate: 11.9, para: [1.7, 16] }] },
    { id: 'cone1', asset: 'cone', pos: [4.6, 0.06, 4], aparece: 8.4 }, { id: 'cone2', asset: 'cone', pos: [-4.6, 0.06, 2], aparece: 8.8 }],
  personagens: [{ id: 'serv', preset: 'servente', pos: [-2.2, 0.06, 13.0], giro: 0, viraPara: cam0(7.8),
    movimentos: [{ de: 9.0, ate: 10.4, para: [-1.4, 11.0], clip: 'carry' }], acoes: [talk(7.8, 9.0, { expressao: 'happy' })] }],
  fluxos: [fl('poeira', { ancora: 'cam', desloca: [0, 0.3, -3.6] }, null, { taxa: 14 })],
  camera: { tipo: 'fixa', pos: [-3.4, 1.5, 17.0], olha: [0.4, 0.9, 4.0], fov: 46 },
});
// ---------------------------------------------------------------- camada 1: subleito
add(11.9, 13.5, { // 4  primeiro, o chão
  transicao: 'flash', ambiente: TERRA,
  objetos: [{ id: 'chao', asset: 'chao', variante: 'terra', pos: [0, 0, 0], params: { size: 26 } },
    { id: 'pedra1', asset: 'forma', params: { tipo: 'caixa', tamanho: [0.7, 0.35, 0.6], cor: '#8f7a5f' }, pos: [-1.6, 0.16, 2.2] },
    { id: 'pedra2', asset: 'forma', params: { tipo: 'esfera', tamanho: [0.5, 0.4, 0.5], cor: '#a08b6f' }, pos: [1.5, 0.2, 2.6] },
    { id: 'monte', asset: 'monte', variante: 'pequeno', pos: [0.2, 0, 4.6], escala: 0.7, etapa: [[11.9, 0.1], [13.5, 1]] }],
  fluxos: [fl('terra', [0.2, 1.2, 4.6], [0.2, 0.3, 4.6], { taxa: 26, de: 12.2, ate: 13.4 })],
  camera: { tipo: 'fixa', pos: [0.4, 0.5, 8.0], olha: [0.2, 0.3, 4.2], fov: 46 },
});
add(13.5, 16.6, { // 5  escavadeira tira a terra mole
  transicao: 'flash', ambiente: TERRA,
  objetos: [{ id: 'esc', asset: 'escavadeira', pos: [1.6, 0, 1], giro: 0, params: { ciclo: 4.2, fase: -13.5 } },
    { id: 'monte', asset: 'monte', variante: 'terra', pos: [-4.2, 0, 1.4], etapa: [[13.5, 0.05], [16.6, 1]] },
    { id: 'barr', asset: 'barreira', pos: [0, 0, 9], params: { length: 4 } }],
  personagens: [{ id: 'serv', preset: 'servente', pos: [-5.4, 0, 5.2], giro: 0, viraPara: [{ em: 13.5, alvo: 'esc' }], acoes: [{ clip: 'dig', de: 13.5, ate: 16.6 }] }],
  fluxos: [fl('terra', { ancora: 'esc', desloca: [1.6, 0.7, 0.6] }, { ancora: 'monte', desloca: [0, 1.0, 0] }, { taxa: 40, de: 13.8, ate: 16.4 }),
    fl('poeira', [-4.2, 1.2, 1.4], null, { taxa: 10 })],
  camera: { tipo: 'enquadrar', alvo: 'esc', plano: 'geral', angulo: 40, elevacao: 14, deriva: -16 },
});
add(16.6, 21.6, { // 6  rolo pesado, devagar
  transicao: 'flash', ambiente: TERRA,
  objetos: [{ id: 'rolo', asset: 'rolo_compressor', pos: [0, 0, 12], giro: 180, movimentos: [{ de: 16.6, ate: 21.6, para: [0, -4] }] },
    { id: 'cone1', asset: 'cone', pos: [4.2, 0, 3] }, { id: 'cone2', asset: 'cone', pos: [-4.2, 0, -1] }],
  personagens: [{ id: 'serv', preset: 'servente', pos: [-4.6, 0, 6], giro: 0, viraPara: [{ em: 16.6, alvo: 'rolo' }],
    acoes: [{ clip: 'point', de: 17, ate: 21.6, params: { dir: 'forward' } }] }],
  fluxos: [fl('poeira', { ancora: 'rolo', desloca: [0, 0.3, 1.8] }, null, { taxa: 16, vento: [0.8, 0] })],
  camera: { tipo: 'fixa', pos: [7.5, 2.6, 6], olha: 'rolo', fov: 42 },
});
add(21.6, 26.6, { // 7  subleito
  transicao: 'flash', ambiente: CAMPO,
  objetos: [{ id: 'corte', asset: 'rua_camadas', pos: [0, 0, 0], etapa: [[21.6, 0], [24.4, 0.22]] }],
  personagens: [{ id: 'eng', preset: 'engenheira', pos: [-5.2, 0, 4], giro: 0, viraPara: cam0(21.6),
    acoes: [{ clip: 'point', de: 22, ate: 26.6, params: { dir: 'forward' } }, talk(21.6, 26.6)] }],
  fluxos: [fl('terra', [0, 5.5, 0], [0, 0.7, 0], { taxa: 34, de: 22, ate: 24.2, espalha: 2.6 })],
  camera: { tipo: 'enquadrar', alvo: 'corte', plano: 'close', angulo: 30, elevacao: 14, aproxima: 0.95 },
  elementos: [{ tipo: 'etiqueta', texto: 'subleito', pos: [0.27, 0.28], de: 23.0, ate: 26.4 }],
});
add(26.6, 29.6, { // 8  se ficar fofa, a rua afunda
  transicao: 'flash', ambiente: { fundo: 'campo', chao: 'terra', clima: 'chuva' },
  objetos: [{ id: 'chao', asset: 'chao', variante: 'terra', pos: [0, 0, 0], params: { size: 24 } },
    { id: 'carro', asset: 'carro_sedan', variante: 'branco', pos: [0, 0, 3], giro: 0, anim: { oscila: { eixo: 'y', amp: 0.09, freq: 2.2 } } },
    { id: 'cone1', asset: 'cone', pos: [3.4, 0, 5] }],
  personagens: [{ id: 'guia', preset: 'construtor', pos: [-3.2, 0, 5.6], giro: 0, viraPara: cam0(26.6),
    acoes: [{ clip: 'surprised', de: 26.9, ate: 29.6 }] }],
  fluxos: [fl('agua', [0, 8, 4], [0, 0, 4], { taxa: 90, espalha: 6, dispersao: 5, vida: 0.7, tamanho: 0.09 })],
  camera: { tipo: 'enquadrar', alvo: 'carro', plano: 'medio', angulo: 30, elevacao: 10, aproxima: 0.9 },
  elementos: [{ tipo: 'icone', icone: 'x', pos: [0.72, 0.42], tamanho: 0.2, de: 27.6, ate: 29.4 }],
  efeitos: [{ tipo: 'pretoebranco', de: 26.9, ate: 29.5, zoom: 1.1 }],
});
add(29.6, 33.5, { // 9  terra vira lama
  transicao: 'flash', ambiente: { fundo: 'campo', chao: 'terra', clima: 'chuva' },
  objetos: [{ id: 'chao', asset: 'chao', variante: 'terra', pos: [0, 0, 0], params: { size: 24 } },
    { id: 'carro', asset: 'carro_sedan', variante: 'branco', pos: [-1, 0.02, 2], giro: 0, anim: { oscila: { eixo: 'y', amp: 0.05, freq: 3 } } }],
  personagens: [{ id: 'guia', preset: 'construtor', pos: [3.4, 0, 5.2], giro: 0, viraPara: cam0(29.6), acoes: [{ clip: 'shrug', de: 29.8, ate: 33.5 }] }],
  fluxos: [fl('agua', [0, 8, 3], [0, 0.05, 3], { taxa: 80, espalha: 6, dispersao: 5, tamanho: 0.09 }),
    fl('bolha', [0, 0.15, 2.4], null, { taxa: 18, de: 30, ate: 33.4 })],
  camera: { tipo: 'fixa', pos: [3.2, 0.6, 6], olha: [0, 0.25, 2], fov: 44 },
});
// ---------------------------------------------------------------- camada 2: sub-base
add(33.5, 37.2, { // 10  pedra britada
  transicao: 'flash', ambiente: TERRA,
  objetos: [{ id: 'cam', asset: 'caminhao_cacamba', variante: 'azul', pos: [2.6, 0, 3.2], giro: 180, etapa: [[33.5, 0], [35.6, 1]] },
    { id: 'monte', asset: 'monte', variante: 'pequeno', params: { material: 'brita', raio: 1.7 }, pos: [0.2, 0, 8.6], etapa: [[33.9, 0.05], [37.2, 1]] }],
  personagens: [{ id: 'servP', preset: 'servente', pos: [-3.0, 0, 5.4], giro: 0, viraPara: [{ em: 33.5, alvo: 'monte' }], acoes: [{ clip: 'dig', de: 33.5, ate: 37.2 }] }],
  fluxos: [fl('brita', { ancora: 'cam', desloca: [0, 1.8, -4.6] }, { ancora: 'monte', desloca: [0, 0.8, 0] }, { taxa: 55, de: 34.2, ate: 36.6, espalha: 1.0 }),
    fl('poeira', [0.2, 1.0, 8.6], null, { taxa: 12 })],
  camera: { tipo: 'fixa', pos: [4.2, 2.2, 13.0], olha: [1.2, 1.0, 5.4], fov: 48 },
});
add(37.2, 40.6, { // 11  sub-base
  transicao: 'flash', ambiente: CAMPO,
  objetos: [{ id: 'corte', asset: 'rua_camadas', pos: [1.2, 0, 5], etapa: [[37.2, 0.22], [39.8, 0.42]] },
    { id: 'rolo', asset: 'rolo_compressor', pos: [-9.5, 0, -2], giro: 90, movimentos: [{ de: 37.6, ate: 40.6, para: [-6.5, 1.6] }] }],
  personagens: [{ id: 'eng', preset: 'engenheira', pos: [-3.6, 0, 7.2], giro: 0, viraPara: cam0(37.2),
    acoes: [{ clip: 'point', de: 37.6, ate: 40.6, params: { dir: 'forward' } }, talk(37.2, 40.6)] }],
  fluxos: [fl('brita', [1.2, 5.5, 5], [1.2, 1.0, 5], { taxa: 40, de: 37.4, ate: 39.2, espalha: 2.4 })],
  camera: { tipo: 'enquadrar', alvo: 'corte', plano: 'medio', angulo: 18, elevacao: 16, aproxima: 0.92 },
  elementos: [{ tipo: 'etiqueta', texto: 'sub-base', pos: [0.3, 0.28], de: 38.4, ate: 40.4 }],
});
// ---------------------------------------------------------------- camada 3: base
add(40.6, 43.9, { // 12  a base
  transicao: 'flash', ambiente: TERRA,
  objetos: [{ id: 'monte', asset: 'monte', params: { material: 'pedra', raio: 1.9 }, pos: [0.4, 0, 4.4], escala: 1.25, etapa: [[40.6, 0.1], [43.4, 1]] },
    { id: 'cone1', asset: 'cone', pos: [4.2, 0, 4] }, { id: 'cone2', asset: 'cone', pos: [-4.2, 0, 4] }],
  personagens: [{ id: 'serv', preset: 'servente', pos: [3.6, 0, 4.6], giro: 0, viraPara: [{ em: 40.6, alvo: 'monte' }], acoes: [{ clip: 'dig', de: 40.8, ate: 43.9 }] }],
  fluxos: [fl('pedra', [0.4, 5.5, 4.4], [0.4, 1.1, 4.4], { taxa: 46, de: 40.9, ate: 43.2, espalha: 2.4 })],
  camera: { tipo: 'fixa', pos: [3.0, 1.6, 9.6], olha: [0.2, 0.7, 4.6], fov: 46 },
});
add(43.9, 46.4, { // 13  espalha o peso
  transicao: 'flash', ambiente: CAMPO,
  objetos: [{ id: 'corte', asset: 'rua_camadas', pos: [0, 0, 5.6], etapa: [[43.9, 0.42], [46.4, 0.62]] },
    { id: 'carro', asset: 'carro_sedan', variante: 'branco', pos: [0, 1.6, -3], giro: 0, movimentos: [{ de: 43.9, ate: 46.4, para: [0, 3] }], anim: { oscila: { eixo: 'y', amp: 0.015, freq: 3 } } }],
  personagens: [{ id: 'eng', preset: 'engenheira', pos: [-5.6, 0, 4.4], giro: 0, viraPara: cam0(43.9), acoes: [{ clip: 'point', de: 44.2, ate: 46.4, params: { dir: 'forward' } }] }],
  fluxos: [fl('pedra', [0, 5.5, 0], [0, 1.4, 0], { taxa: 34, de: 44.0, ate: 45.4, espalha: 2.4 })],
  camera: { tipo: 'fixa', pos: [4.0, 2.4, 11.0], olha: [0, 0.9, 5.6], fov: 44 },
  elementos: [{ tipo: 'seta', direcao: 'vertical', pos: [0.5, 0.56], tamanho: 0.2, pulsa: true, de: 44.6, ate: 46.2 }],
});
// ---------------------------------------------------------------- problema + imprimação
add(46.4, 48.4, { // 14  só que aparece um problema
  transicao: 'flash', ambiente: CAMPO,
  objetos: [{ id: 'corte', asset: 'rua_camadas', pos: [-1.0, 0, 5.0], etapa: [[46.4, 0.62], [48.4, 0.62]] }],
  personagens: [{ id: 'eng', preset: 'engenheira', pos: [2.4, 0, 6.6], giro: 0, viraPara: cam0(46.4), acoes: [{ clip: 'shrug', de: 46.6, ate: 48.4 }] }],
  fluxos: [fl('poeira', [-1.4, 0.4, 2.4], null, { taxa: 14, vento: [1.2, 0] })],
  camera: { tipo: 'enquadrar', alvo: 'eng', plano: 'medio', angulo: 10, elevacao: 8, aproxima: 0.9 },
  elementos: [{ tipo: 'icone', icone: 'interrogacao', ancora: 'eng', alturaRel: 1.32, dx: 0.2, de: 46.7, ate: 48.2, tamanho: 0.16, pulsa: true }],
});
add(48.4, 52.4, { // 15  não gruda na pedra seca
  transicao: 'flash', ambiente: CAMPO,
  objetos: [{ id: 'corte', asset: 'rua_camadas', pos: [2.2, 0, 5.6], etapa: [[48.4, 0.62], [52.4, 0.62]] }],
  personagens: [{ id: 'guia', preset: 'construtor', pos: [-3.4, 0, 7.4], giro: 0, viraPara: cam0(48.4), acoes: [{ clip: 'surprised', de: 48.9, ate: 52.4 }] }],
  fluxos: [fl('asfalto', [2.2, 4.6, 5.6], [3.1, 1.35, 5.6], { taxa: 36, de: 48.8, ate: 51.6, vida: 0.7, tamanho: 0.16 })],
  camera: { tipo: 'fixa', pos: [-1.6, 2.0, 12.4], olha: [0.4, 1.0, 6.0], fov: 48 },
  elementos: [{ tipo: 'icone', icone: 'x', ancora: 'corte', alturaRel: 1.15, dx: 0.2, de: 50.2, ate: 52.2, tamanho: 0.2 }],
  efeitos: [{ tipo: 'pretoebranco', de: 50.0, ate: 52.2, zoom: 1.06 }],
});
add(52.4, 55.9, { // 16  espargidor
  transicao: 'flash', ambiente: CIDADE,
  objetos: [{ id: 'esp', asset: 'espargidor', pos: [0, 0, -16], giro: 0, movimentos: [{ de: 52.4, ate: 55.9, para: [0, 8] }] },
    { id: 'cone1', asset: 'cone', pos: [4.6, 0, 2] }, { id: 'cone2', asset: 'cone', pos: [-4.6, 0, -4] }],
  personagens: [{ id: 'serv', preset: 'servente', pos: [4.8, 0.06, 6], giro: 0, viraPara: [{ em: 52.4, alvo: 'esp' }], acoes: [{ clip: 'point', de: 52.8, ate: 55.9, params: { dir: 'forward' } }] }],
  fluxos: [fl('asfalto', { ancora: 'esp', desloca: [0, 0.6, -5.1] }, { ancora: 'esp', desloca: [0, 0.02, -6.8] }, { taxa: 70, dispersao: 1.3, espalha: 1.2 })],
  rastros: [{ seguir: 'esp', largura: 3.0, altura: 0.03, cor: '#15161a', recuo: 6.4, brilho: true }],
  camera: { tipo: 'enquadrar', alvo: 'esp', plano: 'medio', angulo: 135, elevacao: 14, aproxima: 0.8 },
});
add(55.9, 57.9, { // 17  é a cola
  transicao: 'flash', ambiente: CIDADE,
  objetos: [{ id: 'rua', asset: 'rua_reta', pos: [0, 0, 0], params: { length: 50 } },
    { id: 'faixa', asset: 'chao', variante: 'asfalto', pos: [0, 0.04, 4], params: { size: 8, type: 'asfalto' }, escala: [1, 1, 2.6] },
    { id: 'carro', asset: 'carro_sedan', variante: 'verde', pos: [1.7, 0.06, -12], giro: 0, movimentos: [{ de: 55.9, ate: 57.4, para: [1.7, 2] }, { de: 57.5, ate: 57.9, para: [1.7, 2.4] }] },
    { id: 'cone1', asset: 'cone', pos: [-4.4, 0.06, 8] }],
  personagens: [{ id: 'guia', preset: 'construtor', pos: [4.9, 0.2, 10], giro: 0, viraPara: cam0(55.9), acoes: [talk(55.9, 57.9)] }],
  fluxos: [fl('vapor', [0, 0.2, 2], null, { taxa: 8, de: 57.2, ate: 57.9 })],
  camera: { tipo: 'fixa', pos: [3.4, 0.9, 9], olha: [0, 0.2, 1], fov: 44 },
});
// ---------------------------------------------------------------- usina
add(57.9, 60.2, { // 18  o asfalto nem nasce na rua
  transicao: 'flash', ambiente: CIDADE,
  objetos: [rua(), ...casas()],
  personagens: [{ id: 'guia', preset: 'construtor', pos: [0.6, 0.06, 8], giro: 0, viraPara: cam0(57.9), acoes: [{ clip: 'shrug', de: 58.2, ate: 60.2 }, talk(57.9, 60.2)] }],
  camera: { tipo: 'enquadrar', alvo: 'guia', plano: 'medio', angulo: 0, elevacao: 8, aproxima: 1.18 },
});
add(60.2, 62.6, { // 19  feito numa usina
  transicao: 'flash', ambiente: IND,
  objetos: [{ id: 'usina', asset: 'fabrica_processo', pos: [0, 0, 0] },
    { id: 'cam', asset: 'caminhao_cacamba', pos: [9.5, 0, 15], giro: 0, movimentos: [{ de: 60.2, ate: 62.2, para: [9.5, 4.2] }] }],
  personagens: [{ id: 'eng', preset: 'engenheira', pos: [4, 0, 10], giro: 0, viraPara: cam0(60.2), acoes: [{ clip: 'point', de: 60.6, ate: 62.6, params: { dir: 'forwardUp' } }, talk(60.2, 62.6)] }],
  camera: { tipo: 'enquadrar', alvo: 'usina', plano: 'medio', angulo: 24, elevacao: 12, deriva: -14 },
});
add(62.6, 68.0, { // 20  mais de 150 graus
  transicao: 'flash', ambiente: IND,
  objetos: [{ id: 'usina', asset: 'fabrica_processo', pos: [0, 0, 0] }],
  fluxos: [fl('vapor', [9.6, 8.8, -3.2], null, { taxa: 14 }), fl('fogo', [8.4, 5.2, -3.2], null, { taxa: 10, de: 62.8, ate: 68 })],
  camera: { tipo: 'travelling', de: { pos: [14.5, 8.0, 9.5], olha: [8, 7.5, -2.5] }, para: { pos: [11.5, 9.0, 4.0], olha: [8, 9.0, -2.5] }, fov: 44 },
  elementos: [{ tipo: 'etiqueta', texto: 'mais de 150 °C', pos: [0.5, 0.32], de: 63.6, ate: 67.8 }],
});
add(68.0, 70.6, { // 21  o dado que quase ninguém sabe
  transicao: 'flash', ambiente: IND,
  objetos: [{ id: 'usina', asset: 'fabrica_processo', pos: [0, 0, 0] }],
  personagens: [{ id: 'eng', preset: 'engenheira', pos: [4.4, 0, 9], giro: 0, viraPara: cam0(68.0), acoes: [talk(68.0, 70.6, { expressao: 'happy' })] }],
  fluxos: [fl('vapor', [9.6, 8.8, -3.2], null, { taxa: 10 })],
  camera: { tipo: 'enquadrar', alvo: 'eng', plano: 'close', angulo: 12, elevacao: 6, aproxima: 0.95 },
  elementos: [{ tipo: 'icone', icone: 'lampada', ancora: 'eng', alturaRel: 1.42, dx: 0.26, tamanho: 0.18, pulsa: true, de: 68.4, ate: 70.4 }],
});
add(70.6, 74.4, { // 22  cinco por cento de ligante
  transicao: 'flash', ambiente: IND,
  objetos: [{ id: 'mist', asset: 'misturador', pos: [0.6, 0, 4.6], params: { raio: 1.5, velocidade: 110 } },
    { id: 'monte', asset: 'monte', variante: 'pequeno', params: { material: 'brita', raio: 1.0 }, pos: [-3.2, 0, 5.0], etapa: [[70.6, 0.2], [72.6, 0.9]] }],
  personagens: [{ id: 'serv', preset: 'servente', pos: [-2.0, 0, 7.8], giro: 0, viraPara: [{ em: 70.6, alvo: 'mist' }], acoes: [{ clip: 'carry', de: 71.2, ate: 73.8 }] }],
  fluxos: [fl('brita', [-3.2, 1.0, 5.0], [0.6, 1.6, 4.6], { taxa: 34, de: 71, ate: 73.2 }),
    fl('asfalto', [3.6, 2.6, 4.6], [1.2, 1.5, 4.6], { taxa: 14, de: 71.4, ate: 73.4, tamanho: 0.1 })],
  camera: { tipo: 'fixa', pos: [1.4, 4.6, 8.6], olha: [0.3, 0.6, 5.0], fov: 48 },
  textos: [{ texto: '5% DE LIGANTE', de: 71.0, ate: 74.2, estilo: 'destaque' }],
});
add(74.4, 76.6, { // 23  esfria rápido
  transicao: 'flash', ambiente: IND,
  objetos: [{ id: 'mist', asset: 'misturador', pos: [0, 0, 0], params: { raio: 1.5, velocidade: 60 } },
    { id: 'monte', asset: 'monte', variante: 'pequeno', params: { material: 'asfalto', raio: 1.1 }, pos: [3.6, 0, 2], etapa: [[74.4, 1], [76.4, 0.85]] }],
  fluxos: [fl('vapor', [0, 1.4, 0], null, { taxa: 26, dispersao: 1.4 }), fl('vapor', [3.6, 0.8, 2], null, { taxa: 16 })],
  camera: { tipo: 'fixa', pos: [4.4, 2.0, 6], olha: [0.6, 1.2, 0.4], fov: 42 },
});
add(76.6, 81.0, { // 24  caminhão com lona
  transicao: 'flash', ambiente: CIDADE,
  objetos: [rua(), ...casas(),
    { id: 'cam', asset: 'caminhao_cacamba', variante: 'amarelo', pos: [1.7, 0.06, -26], giro: 0, movimentos: [{ de: 76.6, ate: 81.0, para: [1.7, 18] }] }],
  fluxos: [fl('vapor', { ancora: 'cam', desloca: [0, 2.3, -2.4] }, null, { taxa: 16 })],
  camera: { tipo: 'fixa', pos: [8.6, 1.9, 8], olha: 'cam', fov: 42 },
});
// ---------------------------------------------------------------- pavimentação
add(81.0, 84.4, { // 25  vibroacabadora
  transicao: 'flash', ambiente: CIDADE,
  objetos: [{ id: 'pav', asset: 'vibroacabadora', pos: [0, 0, -18], giro: 0, movimentos: [{ de: 81.0, ate: 84.4, para: [0, -8] }] },
    { id: 'cone1', asset: 'cone', pos: [4.4, 0, 2] }, { id: 'cone2', asset: 'cone', pos: [-4.4, 0, -2] }],
  personagens: [{ id: 'serv', preset: 'servente', pos: [5.2, 0, 4], giro: 0, viraPara: [{ em: 81.0, alvo: 'pav' }], acoes: [{ clip: 'point', de: 81.4, ate: 84.4, params: { dir: 'forward' } }] }],
  fluxos: [fl('poeira', { ancora: 'pav', desloca: [0, 0.2, -3] }, null, { taxa: 10 })],
  camera: { tipo: 'enquadrar', alvo: 'pav', plano: 'medio', angulo: 55, elevacao: 14 },
});
add(84.4, 88.6, { // 26  faixa lisa crescendo
  transicao: 'flash', ambiente: CIDADE,
  objetos: [{ id: 'pav', asset: 'vibroacabadora', pos: [0, 0, -10], giro: 0, movimentos: [{ de: 84.4, ate: 88.6, para: [0, 3] }] },
    { id: 'cam', asset: 'caminhao_cacamba', pos: [0, 0, -1.6], giro: 0, movimentos: [{ de: 84.4, ate: 88.6, para: [0, 11.4] }] }],
  rastros: [{ seguir: 'pav', largura: 3.3, altura: 0.07, cor: '#1f1f23', recuo: 2.6 }],
  fluxos: [fl('asfalto', { ancora: 'cam', desloca: [0, 1.8, -5.2] }, { ancora: 'pav', desloca: [0, 1.4, 2.4] }, { taxa: 40, espalha: 0.8 }),
    fl('vapor', { ancora: 'pav', desloca: [0, 0.2, -3.6] }, null, { taxa: 18, dispersao: 1.2 })],
  camera: { tipo: 'enquadrar', alvo: 'pav', plano: 'medio', angulo: 145, elevacao: 18, deriva: -18 },
});
add(88.6, 90.2, { // 27  ainda está fofa
  transicao: 'flash', ambiente: CIDADE,
  objetos: [{ id: 'asf', asset: 'rua_reta', pos: [0, 0, -3], params: { length: 16, sidewalk: 0 } },
    { id: 'pav', asset: 'vibroacabadora', pos: [0, 0, 5], giro: 0, movimentos: [{ de: 88.6, ate: 90.2, para: [0, 7] }] },
    { id: 'rolo', asset: 'rolo_compressor', pos: [0, 0.06, 12], giro: 180, movimentos: [{ de: 88.6, ate: 90.2, para: [0, 6] }] }],
  fluxos: [fl('vapor', { ancora: 'pav', desloca: [0, 0.2, -3.6] }, null, { taxa: 16 })],
  camera: { tipo: 'enquadrar', alvo: 'pav', plano: 'medio', angulo: 70, elevacao: 10 },
});
add(90.2, 94.1, { // 28  rolos compactadores
  transicao: 'flash', ambiente: CIDADE,
  objetos: [{ id: 'asf', asset: 'rua_reta', pos: [0, 0, 0], params: { length: 28, sidewalk: 0 } },
    { id: 'rolo1', asset: 'rolo_compressor', pos: [1.6, 0.06, -10], giro: 0, movimentos: [{ de: 90.2, ate: 92.1, para: [1.6, 9] }, { de: 92.1, ate: 94.1, para: [1.6, -7] }] },
    { id: 'rolo2', asset: 'rolo_compressor', variante: 'laranja', pos: [-1.6, 0.06, 9], giro: 180, movimentos: [{ de: 90.2, ate: 92.1, para: [-1.6, -9] }, { de: 92.1, ate: 94.1, para: [-1.6, 7] }] }],
  fluxos: [fl('vapor', { ancora: 'rolo1', desloca: [0, 0.3, 0] }, null, { taxa: 14 }), fl('vapor', { ancora: 'rolo2', desloca: [0, 0.3, 0] }, null, { taxa: 14 })],
  camera: { tipo: 'fixa', pos: [7.5, 3.6, 5.5], olha: [0, 0.5, 0], fov: 52 },
});
add(94.1, 97.8, { // 29  ganha dureza
  transicao: 'flash', ambiente: CIDADE,
  objetos: [{ id: 'asf', asset: 'rua_reta', pos: [0, 0, 0], params: { length: 28, sidewalk: 0 } },
    { id: 'rolo1', asset: 'rolo_compressor', pos: [0, 0.06, -9], giro: 180, movimentos: [{ de: 94.1, ate: 97.8, para: [0, 2] }] }],
  personagens: [{ id: 'eng', preset: 'engenheira', pos: [4.4, 0.06, 4.6], giro: 0, viraPara: [{ em: 94.1, alvo: 'rolo1' }], acoes: [{ clip: 'point', de: 94.4, ate: 97.8, params: { dir: 'forward' } }] }],
  fluxos: [fl('vapor', { ancora: 'rolo1', desloca: [0, 0.3, 0] }, null, { taxa: 12 }), fl('poeira', { ancora: 'rolo1', desloca: [0, 0.1, 1.6] }, null, { taxa: 8 })],
  camera: { tipo: 'enquadrar', alvo: 'rolo1', plano: 'medio', angulo: 35, elevacao: 9, aproxima: 0.85 },
  elementos: [{ tipo: 'icone', icone: 'v', ancora: 'rolo1', alturaRel: 1.1, dx: 0.22, de: 95.4, ate: 97.6, tamanho: 0.2 }],
});
add(97.8, 102.3, { // 30  controle: 95%
  transicao: 'flash', ambiente: CIDADE,
  objetos: [{ id: 'asf', asset: 'rua_reta', pos: [0, 0, 0], params: { length: 24, sidewalk: 0 } },
    { id: 'rolo1', asset: 'rolo_compressor', pos: [1.4, 0.06, -4], giro: 0, movimentos: [{ de: 97.8, ate: 102.3, para: [1.4, -12] }] },
    { id: 'cone1', asset: 'cone', pos: [-3.6, 0.06, 4] }, { id: 'cone2', asset: 'cone', pos: [3.6, 0.06, -2] }],
  personagens: [{ id: 'eng', preset: 'engenheira', pos: [-1.4, 0.06, 9], giro: 0, viraPara: cam0(97.8), acoes: [{ clip: 'read_clipboard', de: 98.2, ate: 102.3 }, talk(97.8, 102.3, { camada: 2, mascara: ['head', 'face'] })] }],
  fluxos: [fl('vapor', { ancora: 'rolo1', desloca: [0, 0.3, 0] }, null, { taxa: 10 })],
  camera: { tipo: 'enquadrar', alvo: 'eng', plano: 'medio', angulo: 20, elevacao: 14, aproxima: 0.92 },
  elementos: [{ tipo: 'etiqueta', texto: '95% de compactação', pos: [0.26, 0.28], de: 98.6, ate: 102.1 }],
});
// ---------------------------------------------------------------- drenagem
add(102.3, 105.4, { // 31  um detalhe que quase ninguém repara
  transicao: 'flash', ambiente: CIDADE,
  objetos: [rua(), ...casas(), { id: 'carro', asset: 'carro_sedan', variante: 'azul', pos: [-1.7, 0.06, -24], giro: 0, movimentos: [{ de: 102.3, ate: 105.4, para: [-1.7, 10] }] }],
  personagens: [{ id: 'guia', preset: 'construtor', pos: [4.9, 0.2, 8], giro: 0, viraPara: cam0(102.3), acoes: [{ clip: 'point', de: 102.7, ate: 105.4, params: { dir: 'down' } }, talk(102.3, 105.4)] }],
  camera: { tipo: 'fixa', pos: [2.0, 1.1, 12.5], olha: [0, 0.8, -4], fov: 50 },
});
add(105.4, 108.1, { // 32  mais alta no meio
  transicao: 'flash', ambiente: CIDADE,
  objetos: [rua(), ...casas(), { id: 'carro', asset: 'carro_sedan', variante: 'branco', pos: [1.7, 0.06, -18], giro: 0, movimentos: [{ de: 105.4, ate: 108.1, para: [1.7, 4] }] }],
  personagens: [{ id: 'guia', preset: 'construtor', pos: [4.9, 0.2, 9], giro: 0, viraPara: cam0(105.4), acoes: [{ clip: 'point', de: 105.6, ate: 108.1, params: { dir: 'side' } }, talk(105.4, 108.1)] }],
  camera: { tipo: 'travelling', de: { pos: [0.4, 1.0, 22], olha: [0, 0.8, -16] }, para: { pos: [0.4, 0.7, 12], olha: [0, 0.6, -16] }, fov: 48 },
  elementos: [{ tipo: 'seta', direcao: 'cima', pos: [0.5, 0.6], tamanho: 0.2, pulsa: true, de: 106.0, ate: 108.0 }],
});
add(108.1, 112.1, { // 33  chuva vai para o bueiro
  transicao: 'flash', ambiente: CHUVA,
  objetos: [rua(), ...casas(),
    { id: 'bu1', asset: 'bueiro', pos: [3.0, 0.06, 4], giro: 90 }, { id: 'bu2', asset: 'bueiro', pos: [-3.0, 0.06, 4], giro: 90 },
    { id: 'carro', asset: 'carro_sedan', variante: 'taxi', pos: [1.7, 0.06, -20], giro: 0, movimentos: [{ de: 108.1, ate: 112.1, para: [1.7, 10] }] }],
  fluxos: [fl('agua', [0, 0.5, 2], [-3.1, 0.1, 4], { taxa: 40, arco: 0.2, tamanho: 0.1, espalha: 0.5 }),
    fl('agua', [0, 0.5, 2], [3.1, 0.1, 4], { taxa: 40, arco: 0.2, tamanho: 0.1, espalha: 0.5 }),
    fl('agua', [0, 7, 5], [0, 0, 5], { taxa: 70, espalha: 7, dispersao: 6, tamanho: 0.08 })],
  camera: { tipo: 'fixa', pos: [0, 1.4, 11], olha: [0, 0.4, 2], fov: 50 },
  elementos: [{ tipo: 'seta', direcao: 'horizontal', pos: [0.5, 0.64], tamanho: 0.56, de: 108.6, ate: 111.9 }],
});
// ---------------------------------------------------------------- fecho
add(112.1, 116.1, { // 34  casca de um sanduíche
  transicao: 'flash', ambiente: CAMPO,
  objetos: [{ id: 'corte', asset: 'rua_camadas', pos: [1.0, 0, 5.2], anim: { gira: 6 } },
    { id: 'carro', asset: 'carro_sedan', variante: 'azul', pos: [1.0, 1.85, 2.7], giro: 0, movimentos: [{ de: 112.1, ate: 116.1, para: [1.0, 8.2] }] }],
  personagens: [{ id: 'eng', preset: 'engenheira', pos: [-3.4, 0, 7.6], giro: 0, viraPara: cam0(112.1), acoes: [{ clip: 'point', de: 112.4, ate: 116.1, params: { dir: 'forward' } }, talk(112.1, 116.1)] }],
  camera: { tipo: 'enquadrar', alvo: 'corte', plano: 'medio', angulo: 24, elevacao: 18, aproxima: 0.88, deriva: 26 },
});
add(116.1, 120.7, { // 35  pergunta final
  transicao: 'flash', ambiente: CIDADE,
  objetos: [rua(), ...casas(), { id: 'carro', asset: 'carro_sedan', variante: 'branco', pos: [-1.7, 0.06, -22], giro: 0, movimentos: [{ de: 116.1, ate: 120.7, para: [-1.7, 16] }] }],
  personagens: [{ id: 'guia', preset: 'construtor', pos: [0.5, 0.06, 9], giro: 0, viraPara: cam0(116.1), acoes: [{ clip: 'talk', de: 116.1, ate: 120.7, fala: true, expressao: 'happy' }] }],
  camera: { tipo: 'enquadrar', alvo: 'guia', plano: 'medio', angulo: 0, elevacao: 6, aproxima: 0.9 },
  textos: [{ texto: 'CURTIU? COMENTA!', de: 116.4, ate: 120.7, estilo: 'pergunta' }],
});
add(120.7, 123.2, { // 36  comenta aqui embaixo
  ambiente: CIDADE,
  objetos: [rua(), ...casas(), { id: 'carro', asset: 'carro_sedan', variante: 'taxi', pos: [1.7, 0.06, -24], giro: 0, movimentos: [{ de: 120.7, ate: 123.2, para: [1.7, 12] }] }],
  personagens: [
    { id: 'guia', preset: 'construtor', pos: [0.2, 0.06, 8], giro: 0, viraPara: cam0(120.7), acoes: [{ clip: 'cheer', de: 121.0, ate: 123.2, expressao: 'laugh' }] },
    { id: 'cri', preset: 'crianca', pos: [2.6, 0.06, 7.4], giro: 0, viraPara: cam0(120.7), acoes: [{ clip: 'wave', de: 121.2, ate: 123.2, expressao: 'happy' }] }],
  camera: { tipo: 'enquadrar', alvo: 'guia', plano: 'medio', angulo: 8, elevacao: 8, aproxima: 0.92 },
  textos: [{ texto: 'SÓ ASFALTO OU COM CAMADAS?', de: 120.8, ate: 123.1, estilo: 'pergunta' }],
});

const sb = {
  versao: 1, titulo: 'Como é feito o asfalto da rua',
  formato: { largura: 1080, altura: 1920, fps: 24 }, duracao: DUR,
  audio: 'narracao.wav', palavras: 'palavras.json',
  legendas: { ativo: true, palavrasPorBloco: 3, posicaoY: 0.7 },
  ambiente: { horario: 'dia', fundo: 'cidade', chao: 'concreto' },
  qualidade: 'basica',
  cenas: S,
};
fs.writeFileSync(new URL('./storyboard.json', import.meta.url), JSON.stringify(sb, null, 2) + '\n');
console.log(S.length, 'cenas,', DUR, 's');
