// Blog figures are drawn here and written into the posts as inline SVG: an SVG loaded
// through <img> can't use the site's webfonts. Run `npm run figures` after editing.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const INK = '#000', PAPER = '#ECECE7', COBALT = '#1E3BD8', SUN = '#FFC400', MINT = '#5FC9A6', MUTED = 'rgba(0,0,0,.55)', DISABLED = '#D3D3CC';


const plate = (id, w, h, label, body) => [
  `<svg class="fig-plate" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace">`,
  `<defs><pattern id="${id}-grid" width="50" height="${h}" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="${h}" stroke="rgba(0,0,0,.08)"/></pattern>`,
  `<pattern id="${id}-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="${INK}" stroke-width="1.5"/></pattern>`,
  `<marker id="${id}-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="${INK}"/></marker></defs>`,
  `<rect width="${w}" height="${h}" fill="url(#${id}-grid)"/>`,
  body.replaceAll('ARROW', `url(#${id}-arrow)`).replaceAll('HATCH', `url(#${id}-hatch)`),
  `</svg>`,
].join('');

const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const text = (x, y, s, { size = 16, fill = INK, anchor = 'middle', weight = 400 } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`;

const box = (x, y, w, h, { fill = 'none', stroke = 2.5 } = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${INK}" stroke-width="${stroke}"/>`;

const cell = (x, y, w, h, label, { fill = 'none', color = INK, size = 18, weight = 400 } = {}) =>
  box(x, y, w, h, { fill }) + text(x + w / 2, y + h / 2 + size * 0.35, label, { size, fill: color, weight });

const textWidth = (s, size) => s.length * size * 0.6;

const tag = (x, y, label, { size = 13, fill = SUN } = {}) => {
  const w = textWidth(label, size) + 18;
  return `<rect x="${x - w / 2}" y="${y - 12}" width="${w}" height="24" fill="${fill}"/>` + text(x, y + size * 0.35, label, { size, weight: 600 });
};

const arrow = (d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="2.5" marker-end="ARROW"/>`;

const bar = (x, y, w, h = 12, fill = DISABLED) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;


const pencil = (cx, cy) =>
  `<g transform="translate(${cx},${cy}) rotate(-45)"><rect x="-14" y="-5" width="22" height="10" fill="${INK}"/><path d="M9,-5L17,0L9,5z" fill="${INK}"/></g>`;
const check = (cx, cy) =>
  `<polyline points="${cx - 12},${cy} ${cx - 3},${cy + 9} ${cx + 13},${cy - 10}" fill="none" stroke="${INK}" stroke-width="3.5"/>`;
const spinner = (cx, cy) =>
  `<circle cx="${cx}" cy="${cy}" r="12" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="4 5"/>`;

const inputRow = (y, label, enabled, icon, { current = false } = {}) =>
  cell(40, y, 130, 64, label, current ? { fill: COBALT, color: PAPER } : {}) +
  box(200, y, 290, 64, { fill: enabled ? '#fff' : DISABLED, stroke: 2 }) + icon(535, y + 32);

const bitSquares = (x, y, values) =>
  values.map((on, i) => `<rect x="${x + i * 28}" y="${y}" width="18" height="18" fill="${on ? INK : 'none'}" stroke="${INK}" stroke-width="2"/>`).join('');

const COMBOS = [
  [[0, 0, 0], 'initial'], [[1, 0, 0], 'editing'], [[0, 1, 0], 'saving'], [[0, 0, 1], 'error'],
  [[1, 1, 0], null], [[1, 0, 1], null], [[0, 1, 1], null], [[1, 1, 1], null],
];

const comboGrid = (showStates) => COMBOS.map(([values, name], i) => {
  const x = 40 + (i % 4) * 133, y = 50 + Math.floor(i / 4) * 140;
  const impossible = showStates && !name;
  return box(x, y, 123, 130, { fill: impossible ? 'HATCH' : 'none' }) +
    (impossible ? `<rect x="${x + 22}" y="${y + 38}" width="79" height="34" fill="${PAPER}"/>` : '') +
    bitSquares(x + 25, y + 46, values) +
    (showStates && name ? text(x + 61.5, y + 102, name, { size: 15 }) : '');
}).join('') + text(40, 352, 'isEditing · isSaving · isError', { size: 12, fill: MUTED, anchor: 'start' });

const transitionTable = () => {
  const x0 = 60, y0 = 40, w = 120, h = 64;
  const head = (c, r, s) => text(x0 + c * w + w / 2, y0 + r * h + h / 2 + 7, s, { size: 20, weight: 600 });
  let body = `<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0 + h}" stroke="${INK}" stroke-width="1.5"/>`;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const next = (r === 1 && c === 1) ? 'B' : (r === 2 && c === 2) ? 'C' : null;
    body += `<rect x="${x0 + c * w}" y="${y0 + r * h}" width="${w}" height="${h}" fill="${next ? SUN : 'none'}" stroke="${INK}" stroke-width="2"/>`;
    if (r > 0 && c > 0) body += next ? head(c, r, next) : text(x0 + c * w + w / 2, y0 + r * h + h / 2 + 6, '·', { size: 20, fill: MUTED });
  }
  ['A', 'B', 'C'].forEach((s, i) => { body += head(i + 1, 0, s); });
  ['X', 'Y', 'Z'].forEach((s, i) => { body += head(0, i + 1, s); });
  return body;
};

const statechartConcepts = () => {
  const concepts = [['actions'], ['guards'], ['activities'], ['delayed', 'transitions'], ['compound', 'states'], ['parallel', 'states']];
  let body = cell(40, 40, 520, 90, 'statecharts', { fill: COBALT, color: PAPER, size: 26 });
  concepts.forEach((lines, i) => {
    const x = 40 + (i % 3) * 176, y = 146 + Math.floor(i / 3) * 106;
    body += box(x, y, 168, 96);
    lines.forEach((l, j) => { body += text(x + 84, y + 54 + (j - (lines.length - 1) / 2) * 22, l, { size: 16 }); });
  });
  return body;
};


const STAGE = { idle: 1, states: 2, events: 3, invoke: 4, setImage: 5, retryTimes: 6, guard: 7 };

// The service name goes on a second line because "done (fetchNewPicture)" won't fit between states at column width.
const eventTag = (x, y, [label, service], { align = 'middle', fill = SUN } = {}) => {
  const w = Math.max(textWidth(label, 12), service ? textWidth(service, 11) : 0) + 18;
  const h = service ? 38 : 24;
  const left = align === 'start' ? x : align === 'end' ? x - w : x - w / 2;
  return `<rect x="${left}" y="${y - h / 2}" width="${w}" height="${h}" fill="${fill}"/>` +
    text(left + w / 2, service ? y - 3 : y + 4, label, { size: 12, weight: 600 }) +
    (service ? text(left + w / 2, y + 13, service, { size: 11 }) : '');
};

const catsMachine = (stage) => {
  const at = (s) => stage >= STAGE[s];
  let body = box(20, 20, 560, 430, { stroke: 2 }) + text(36, 46, 'catsApp', { size: 15, anchor: 'start', weight: 600 }) +
    `<line x1="20" y1="58" x2="580" y2="58" stroke="${INK}" stroke-width="2"/>`;

  body += `<circle cx="112" cy="103" r="5" fill="${INK}"/>` + arrow('M117,103 H131');
  body += cell(135, 80, 130, 46, 'idle', { fill: COBALT, color: PAPER });
  if (!at('states')) return body;

  body += box(110, 176, 180, 80) + text(200, at('invoke') ? 208 : 222, 'loading', { size: 18 });
  if (at('invoke')) body += text(200, 234, 'invoke / fetchNewPicture', { size: 11 });
  body += cell(460, 192, 110, 46, 'success') + cell(110, 380, 180, 46, 'error') + cell(430, 380, 140, 46, 'cant_retry');
  if (!at('events')) return body;

  const done = at('invoke') ? ['done', '(fetchNewPicture)'] : ['ON_DONE'];
  const error = at('invoke') ? ['error', '(fetchNewPicture)'] : ['ON_ERROR'];
  body += arrow('M200,126 V172') + eventTag(192, 150, ['LOAD_NEW_PICTURE'], { align: 'end' });
  body += arrow('M290,215 H456') + eventTag(375, done.length > 1 ? 192 : 199, done);
  body += arrow('M515,192 V146 H250 V172') + eventTag(383, 146, ['LOAD_NEW_PICTURE']);
  body += arrow('M160,256 V376') + eventTag(160, 316, error);
  body += arrow('M240,380 V260') + eventTag(248, 320, ['RETRY'], { align: 'start' });

  const doLine = (x, y, s) => text(x, y, `do / ${s}`, { size: 11, anchor: 'start' });
  if (at('setImage')) body += doLine(298, 236, 'setCurrentImageUrl');
  if (at('retryTimes')) body += doLine(298, 251, 'resetRetryTimes');

  if (at('guard')) {
    const retryWidth = textWidth('RETRY', 12) + 18;
    const guardWidth = textWidth('canRetry', 12) + 18;
    body += eventTag(248 + retryWidth + 4, 320, ['canRetry'], { align: 'start', fill: MINT });
    body += doLine(248 + retryWidth + guardWidth + 14, 324, 'incrementRetryTimes');
    body += arrow('M290,403 H426') + eventTag(358, 385, ['RETRY']);
  } else if (at('retryTimes')) {
    body += doLine(248 + textWidth('RETRY', 12) + 28, 324, 'incrementRetryTimes');
  }
  return body;
};

const vizOverview = () => {
  let body = box(30, 30, 540, 330, { stroke: 2 });
  body += `<line x1="30" y1="62" x2="570" y2="62" stroke="${INK}" stroke-width="2"/>` + text(46, 52, 'xstate/viz', { size: 13, anchor: 'start', weight: 600 });
  body += box(50, 90, 250, 110, { stroke: 1.5 }) + text(62, 108, 'fetch', { size: 11, anchor: 'start', weight: 600 });
  body += cell(62, 140, 64, 36, 'idle', { fill: COBALT, color: PAPER, size: 12 }) + arrow('M126,158 H158') + cell(162, 140, 80, 36, 'loading', { size: 12 });
  body += box(360, 62, 210, 298, { fill: INK, stroke: 2 });
  [['const fetchMachine =', 0], ['Machine({', 0], ["id: 'fetch',", 1], ["initial: 'idle',", 1], ['states: {', 1], ['idle: {', 2], ['on: {', 3], ["FETCH: 'loading'", 4], ['}', 3], ['},', 2], ['loading: {…},', 2], ['}', 1], ['})', 0]]
    .forEach(([line, indent], i) => { body += text(376 + indent * 12, 90 + i * 17, line, { size: 11, fill: PAPER, anchor: 'start' }); });
  body += tag(520, 336, 'UPDATE', { size: 12 });
  return body;
};

const stateTab = () => {
  let body = box(30, 30, 540, 300, { stroke: 2 });
  const tabs = ['DEFINITION', 'STATE', 'EVENTS'];
  tabs.forEach((t, i) => { body += cell(30 + i * 150, 30, 150, 44, t, { size: 13, weight: 600, ...(t === 'STATE' ? { fill: COBALT, color: PAPER } : {}) }); });
  [['{', 0], ['"value": "idle",', 1], ['"context": {', 1], ['"currentImageUrl": "",', 2], ['"retryTimes": 0', 2], ['}', 1], ['}', 0]]
    .forEach(([line, indent], i) => { body += text(56 + indent * 22, 112 + i * 28, line, { size: 16, anchor: 'start' }); });
  body += `<rect x="66" y="148" width="290" height="116" fill="none" stroke="${SUN}" stroke-width="4"/>`;
  return body;
};


const axes = (yLabel, xLabel) =>
  `<line x1="70" y1="40" x2="70" y2="340" stroke="${INK}" stroke-width="2.5"/><line x1="70" y1="340" x2="570" y2="340" stroke="${INK}" stroke-width="2.5"/>` +
  text(82, 50, yLabel, { size: 12, fill: MUTED, anchor: 'start' }) + text(570, 364, xLabel, { size: 12, fill: MUTED, anchor: 'end' });

const constantBites = (labels) => {
  let body = axes(...labels);
  for (let i = 0; i < 8; i++) body += `<rect x="${78 + i * 60}" y="250" width="52" height="90" fill="${SUN}"/>`;
  return body + `<line x1="70" y1="250" x2="560" y2="250" stroke="${INK}" stroke-width="2.5"/>`;
};

const workLeft = (labels) => {
  let body = axes(...labels);
  let d = 'M70,70';
  for (let i = 0; i < 8; i++) {
    const x = 70 + i * 60, y = 70 + i * 33.75;
    body += `<rect x="${x}" y="${y}" width="60" height="${340 - y}" fill="${i % 2 ? 'none' : 'rgba(0,0,0,.04)'}"/><rect x="${x}" y="${y}" width="60" height="33.75" fill="${SUN}"/>`;
    d += ` H${x + 60} V${y + 33.75}`;
  }
  return body + `<path d="${d}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
};


const commandMenu = () => {
  let body = cell(40, 40, 110, 44, 'cmd/ctrl', { size: 15 }) + text(170, 69, '+', { size: 20 }) + cell(190, 40, 44, 44, 'p', { size: 15 });
  body += box(40, 110, 520, 54, { fill: '#fff', stroke: 2 }) + text(60, 143, '>show coverage', { size: 17, anchor: 'start' }) +
    `<line x1="216" y1="124" x2="216" y2="150" stroke="${COBALT}" stroke-width="2.5"/>`;
  body += box(40, 164, 520, 48, { fill: '#fff', stroke: 2 }) + tag(92, 188, 'Drawer', { size: 12, fill: DISABLED }) + text(146, 193, 'Show Coverage', { size: 15, anchor: 'start' });
  body += `<rect x="46" y="170" width="508" height="36" fill="none" stroke="${SUN}" stroke-width="4"/>`;
  return body;
};

const coverageTable = () => {
  const cols = [['URL', 40, 210], ['Type', 250, 60], ['Total', 310, 110], ['Unused', 420, 140]];
  let body = '';
  cols.forEach(([h, x, w]) => { body += box(x, 40, w, 40, { stroke: 2 }) + text(x + 10, 65, h, { size: 13, anchor: 'start', weight: 600 }); });
  const row = ['localhost:8000/commons.js', 'JS', '2 664 695', '1 224 473'];
  cols.forEach(([, x, w], i) => { body += box(x, 80, w, 44, { stroke: 2 }) + text(x + 10, 107, row[i], { size: 12, anchor: 'start' }); });
  body += text(40, 170, 'commons.js', { size: 13, anchor: 'start' });
  body += `<rect x="40" y="182" width="${520 * 0.54}" height="44" fill="${INK}"/><rect x="${40 + 520 * 0.54}" y="182" width="${520 * 0.46}" height="44" fill="${SUN}"/>`;
  body += text(40 + 520 * 0.54 + 12, 210, '46%', { size: 16, anchor: 'start', weight: 600 });
  return body;
};


const STATUS = {
  online: { fill: MINT, en: 'online', pt: 'online' },
  focus: { fill: COBALT, en: 'focus', pt: 'foco' },
  meeting: { fill: SUN, en: 'meeting', pt: 'reunião' },
  lunch: { fill: INK, en: 'lunch', pt: 'almoço' },
  offline: { fill: 'none', en: 'offline', pt: 'offline' },
};

const statusMark = (x, y, key, size = 18) =>
  `<rect x="${x}" y="${y}" width="${size}" height="${size}" fill="${STATUS[key].fill}" stroke="${INK}" stroke-width="2"/>`;

const statusLegend = (lang) => Object.keys(STATUS).map((key, i) => {
  const y = 40 + i * 58;
  return box(40, y, 520, 50, { stroke: 2 }) + statusMark(60, y + 16, key) + text(96, y + 31, STATUS[key][lang], { size: 17, anchor: 'start' });
}).join('');

const PEOPLE = [['Ana', 'online'], ['Bruno', 'meeting'], ['Carla', 'focus'], ['Magdiel Duarte', 'offline']];

const memberList = (lang) => {
  let body = box(40, 30, 520, 280, { stroke: 2 });
  PEOPLE.forEach(([name, key], i) => {
    const y = 50 + i * 62;
    body += statusMark(64, y + 14, key) + text(98, y + 29, name, { size: 16, anchor: 'start' }) + text(540, y + 29, STATUS[key][lang], { size: 12, fill: MUTED, anchor: 'end' });
    if (i < PEOPLE.length - 1) body += `<line x1="40" y1="${y + 56}" x2="560" y2="${y + 56}" stroke="rgba(0,0,0,.18)"/>`;
  });
  return body;
};

const conversation = (lang) => {
  let body = box(40, 30, 520, 280, { stroke: 2 });
  body += `<line x1="40" y1="84" x2="560" y2="84" stroke="${INK}" stroke-width="2"/>` + statusMark(62, 48, 'offline') +
    text(96, 63, 'Magdiel Duarte', { size: 17, anchor: 'start', weight: 600 }) + text(540, 63, STATUS.offline[lang], { size: 12, fill: MUTED, anchor: 'end' });
  body += `<rect x="190" y="120" width="350" height="78" fill="#fff" stroke="${INK}" stroke-width="2"/>` + bar(210, 140, 280) + bar(210, 164, 200);
  body += `<rect x="52" y="232" width="200" height="54" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="6 6"/>` + text(152, 265, '…', { size: 20, fill: MUTED });
  return body;
};


const FIGURES = {
  'web-development-with-state-charts-intro/image-1.jpeg': {
    draw: () => [600, 400, inputRow(64, 'initial', false, pencil) + inputRow(168, 'editing', true, check) + inputRow(272, 'saving', true, spinner)],
    en: ['The input in each of its three states: disabled with an edit icon, enabled with a save icon, and saving with a loading indicator.', 'The input component in its initial, editing and saving states.'],
    pt: ['O input em cada um dos três estados: desabilitado com o ícone de editar, habilitado com o ícone de salvar, e salvando com um indicador de carregamento.', 'O componente de input nos estados initial, editing e saving.'],
  },
  'web-development-with-state-charts-intro/image-2.jpeg': {
    draw: () => [600, 260, inputRow(130, 'initial', false, pencil, { current: true }) +
      `<rect x="509" y="136" width="52" height="52" fill="none" stroke="${SUN}" stroke-width="4"/>` + tag(535, 90, 'onClick') + arrow('M535,103 V132')],
    en: ['In the initial state, clicking the edit icon calls onClick.', 'The input in its initial state, with onClick on the edit icon.'],
    pt: ['No estado initial, clicar no ícone de editar chama o onClick.', 'O input no estado initial, com onClick no ícone de editar.'],
  },
  'web-development-with-state-charts-intro/image-3.png': {
    draw: () => [600, 360, cell(30, 130, 140, 80, 'editing', { fill: COBALT, color: PAPER, size: 20 }) + cell(230, 130, 140, 80, 'saving', { size: 20 }) +
      cell(430, 130, 140, 80, 'initial', { size: 20 }) + arrow('M170,170 H226') + arrow('M370,170 H426') + tag(198, 100, 'SAVE') + tag(398, 100, 'DONE')],
    en: ['Clicking save moves the input from editing to saving. When saveName returns, it goes back to initial.', 'The input going from editing to saving, then from saving to initial.'],
    pt: ['Clicar em salvar leva o input de editing para saving. Quando o saveName retorna, ele volta para initial.', 'O input indo de editing para saving, e depois de saving para initial.'],
  },
  'web-development-with-state-charts-intro/image-4.png': {
    draw: () => [600, 380, comboGrid(false)],
    en: ['Three booleans give eight possible combinations. A filled square is true.', 'Eight combinations of three boolean variables.'],
    pt: ['Três booleanos geram oito combinações possíveis. O quadrado preenchido é true.', 'Oito combinações de três variáveis booleanas.'],
  },
  'web-development-with-state-charts-intro/image-5.jpg': {
    draw: () => [600, 380, comboGrid(true)],
    en: ['Only four combinations are real states. The hatched four should never happen, but nothing in the code stops them.', 'Four combinations are named states; the other four are hatched as impossible states.'],
    pt: ['Só quatro combinações são estados reais. As quatro hachuradas nunca deveriam acontecer, mas nada no código impede.', 'Quatro combinações são estados nomeados; as outras quatro estão hachuradas como estados impossíveis.'],
  },
  'web-development-with-state-charts-intro/image-6.png': {
    draw: () => [600, 340, transitionTable()],
    en: ['A state transition table. Columns are the current state, rows are events, and a cell is the next state: in A, event X leads to B.', 'A state transition table with states A, B, C and events X, Y, Z.'],
    pt: ['Uma tabela de transição de estados. As colunas são o estado atual, as linhas são eventos e cada célula é o próximo estado: em A, o evento X leva para B.', 'Uma tabela de transição de estados com estados A, B, C e eventos X, Y, Z.'],
  },
  'web-development-with-state-charts-intro/image-7.png': {
    draw: () => [600, 400, statechartConcepts()],
    en: ['Statecharts add these concepts on top of finite state machines.', 'Concepts that statecharts add: actions, guards, activities, delayed transitions, compound states and parallel states.'],
    pt: ['Statecharts adicionam esses conceitos em cima de máquinas de estados finitos.', 'Conceitos que statecharts adicionam: actions, guards, activities, delayed transitions, compound states e parallel states.'],
  },

  'modeling-your-first-application-using-statecharts-and-xstate/image-1.png': {
    draw: () => [600, 390, vizOverview()],
    en: ['xstate/viz draws the machine on the left from the code on the right. Click update after editing the code.', 'xstate/viz with the fetch machine example and its code.'],
    pt: ['O xstate/viz desenha a máquina à esquerda a partir do código à direita. Clique em update depois de editar o código.', 'xstate/viz com o exemplo da fetch machine e o seu código.'],
  },
  'modeling-your-first-application-using-statecharts-and-xstate/image-2.png': {
    draw: () => [600, 470, catsMachine(STAGE.idle)],
    en: ['A new machine with a single state, idle.', 'The catsApp machine with only the idle state.'],
    pt: ['Uma máquina nova com um único estado, idle.', 'A máquina catsApp só com o estado idle.'],
  },
  'modeling-your-first-application-using-statecharts-and-xstate/image-3.png': {
    draw: () => [600, 470, catsMachine(STAGE.states)],
    en: ['All five states, with no transitions between them yet.', 'The catsApp machine with idle, loading, success, error and cant_retry.'],
    pt: ['Os cinco estados, ainda sem transições entre eles.', 'A máquina catsApp com idle, loading, success, error e cant_retry.'],
  },
  'modeling-your-first-application-using-statecharts-and-xstate/image-4.png': {
    draw: () => [600, 470, catsMachine(STAGE.events)],
    en: ['Events move the machine between states. Nothing leads to cant_retry yet.', 'The catsApp machine with its events.'],
    pt: ['Eventos levam a máquina de um estado para outro. Nada leva para cant_retry ainda.', 'A máquina catsApp com os seus eventos.'],
  },
  'modeling-your-first-application-using-statecharts-and-xstate/image-5.png': {
    draw: () => [600, 360, stateTab()],
    en: ['The State tab shows the current state and its context.', 'The State tab in xstate/viz, showing value idle and the context.'],
    pt: ['A aba State mostra o estado atual e o seu contexto.', 'A aba State no xstate/viz, mostrando o value idle e o contexto.'],
  },
  'modeling-your-first-application-using-statecharts-and-xstate/image-6.png': {
    draw: () => [600, 470, catsMachine(STAGE.invoke)],
    en: ['loading invokes fetchNewPicture. Its done and error events replace ON_DONE and ON_ERROR.', 'The catsApp machine with loading invoking fetchNewPicture.'],
    pt: ['loading invoca o fetchNewPicture. Os eventos done e error dele substituem ON_DONE e ON_ERROR.', 'A máquina catsApp com loading invocando o fetchNewPicture.'],
  },
  'modeling-your-first-application-using-statecharts-and-xstate/image-7.png': {
    draw: () => [600, 470, catsMachine(STAGE.setImage)],
    en: ['An action shows up under the event that runs it, as do / setCurrentImageUrl.', 'The catsApp machine with the setCurrentImageUrl action.'],
    pt: ['Uma action aparece embaixo do evento que a executa, como do / setCurrentImageUrl.', 'A máquina catsApp com a action setCurrentImageUrl.'],
  },
  'modeling-your-first-application-using-statecharts-and-xstate/image-8.png': {
    draw: () => [600, 470, catsMachine(STAGE.retryTimes)],
    en: ['RETRY increments retryTimes, and a successful fetch resets it.', 'The catsApp machine with the incrementRetryTimes and resetRetryTimes actions.'],
    pt: ['RETRY incrementa o retryTimes, e um fetch com sucesso zera o valor.', 'A máquina catsApp com as actions incrementRetryTimes e resetRetryTimes.'],
  },
  'modeling-your-first-application-using-statecharts-and-xstate/image-9.png': {
    draw: () => [600, 470, catsMachine(STAGE.guard)],
    en: ['RETRY has two branches: back to loading while the canRetry guard is true, otherwise to cant_retry.', 'The catsApp machine with the canRetry guard on RETRY.'],
    pt: ['RETRY tem dois caminhos: volta para loading enquanto o guard canRetry for true, senão vai para cant_retry.', 'A máquina catsApp com o guard canRetry no RETRY.'],
  },

  'continuity-applied-to-software-development-processes/graph-1.png': {
    draw: (lang) => [600, 380, constantBites(lang === 'en' ? ['work per step', 'time'] : ['trabalho por etapa', 'tempo'])],
    en: ['Each chunk of work fits the time available, so progress is a constant line: the same bite every step.', 'A constant line: the same amount of work at every step.'],
    pt: ['Cada parte do trabalho cabe no tempo disponível, então o progresso é uma linha constante: a mesma mordida a cada etapa.', 'Uma linha constante: a mesma quantidade de trabalho a cada etapa.'],
  },
  'continuity-applied-to-software-development-processes/graph-2.png': {
    draw: (lang) => [600, 380, workLeft(lang === 'en' ? ['work left', 'time'] : ['trabalho restante', 'tempo'])],
    en: ['The side effect: the work left goes down at a steady rate until it is done.', 'Work left going down one step at a time.'],
    pt: ['O efeito colateral: o trabalho restante diminui num ritmo constante até acabar.', 'O trabalho restante diminuindo uma etapa de cada vez.'],
  },

  'coverage.png': {
    draw: () => [600, 250, commandMenu()],
    en: ['In DevTools, press cmd/ctrl + p and type >show coverage.', 'The DevTools command menu with show coverage typed in.'],
    pt: ['No DevTools, aperte cmd/ctrl + p e digite >show coverage.', 'O menu de comandos do DevTools com show coverage digitado.'],
  },
  'result.png': {
    draw: () => [600, 260, coverageTable()],
    en: ['The Coverage tab after a reload: 46% of commons.js is never used (the yellow part).', 'The Coverage tab showing commons.js with 46% unused bytes.'],
    pt: ['A aba Coverage depois de recarregar: 46% do commons.js nunca é usado (a parte amarela).', 'A aba Coverage mostrando o commons.js com 46% de bytes não usados.'],
  },

  'status-1.png': {
    draw: (lang) => [600, 340, statusLegend(lang)],
    en: ['Custom statuses beyond online and offline.', 'Status options: online, focus, meeting, lunch and offline.'],
    pt: ['Status personalizados além de online e offline.', 'Opções de status: online, foco, reunião, almoço e offline.'],
  },
  'status-2.png': {
    draw: (lang) => [600, 340, memberList(lang)],
    en: ["Each person's status shows next to their name.", 'A list of people with their status next to each name.'],
    pt: ['O status de cada pessoa aparece ao lado do nome.', 'Uma lista de pessoas com o status ao lado de cada nome.'],
  },
  'status-3.png': {
    draw: (lang) => [600, 340, conversation(lang)],
    en: ['In a conversation: Magdiel Duarte is offline, so the reply will come later.', 'A conversation with Magdiel Duarte, who is offline; the message has no reply yet.'],
    pt: ['Em uma conversa: Magdiel Duarte está offline, então a resposta vai chegar depois.', 'Uma conversa com Magdiel Duarte, que está offline; a mensagem ainda não tem resposta.'],
  },
};

const REMOVED = ['web-development-with-state-charts-intro/gif-1.gif'];
const INLINE_REMOVED = /\s*<img src="\/images\/how-to-describe-your-really-good-pr\/hide-the-pain\.jpeg"[^>]*\/>/;

// A rendered figure keeps its key in data-fig, so a rerun redraws it in place.
const figureKey = (line) => {
  const data = line.match(/^<figure class="fig[^"]*" data-fig="([^"]+)"/);
  if (data) return data[1];
  const img = line.match(/\/images\/([^)"\s]+)/);
  return img && FIGURES[img[1]] ? img[1] : null;
};

/** @param {string} source  markdown of one post  @param {'en' | 'pt-br'} lang */
export function renderPost(source, lang) {
  const textLang = lang === 'en' ? 'en' : 'pt';
  const lines = source.split('\n');
  const out = [];
  let n = 0;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (REMOVED.some((p) => line.includes(`/images/${p}`))) {
      if (out.at(-1) === '' && lines[i + 1] === '') i++;
      continue;
    }
    const key = figureKey(line);
    if (!key) { out.push(line.replace(INLINE_REMOVED, '')); continue; }
    n++;
    const { draw, [textLang]: [caption, label] } = FIGURES[key];
    const [w, h, body] = draw(textLang);
    out.push(`<figure class="fig" data-fig="${key}">${plate(`fig${n}`, w, h, esc(label), body)}<figcaption><b>Fig. ${n}</b> ${esc(caption)}</figcaption></figure>`);
  }
  return out.join('\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const blogDir = fileURLToPath(new URL('../src/pages/blog/', import.meta.url));
  for (const lang of ['en', 'pt-br']) {
    for (const slug of fs.readdirSync(path.join(blogDir, lang))) {
      const file = path.join(blogDir, lang, slug, 'index.md');
      if (!fs.existsSync(file)) continue;
      const source = fs.readFileSync(file, 'utf8');
      const result = renderPost(source, lang);
      if (result === source) continue;
      fs.writeFileSync(file, result);
      console.log(`updated ${lang}/${slug}`);
    }
  }
}
