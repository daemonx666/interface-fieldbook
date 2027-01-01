// One small drawing per chart type. Each shows what its catalog prompt asks for, such as a zero
// baseline, a gap for missing data, or a labeled target. Labels stay numeric to work in both languages.
const plot = (...marks) => `<span class="d-plot"><svg viewBox="0 0 120 64">${marks.flat().join('')}</svg></span>`;
const box = (x, y, width, height, kind = '') => `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="1.4" class="${kind}"/>`;
const dot = (x, y, kind = '', radius = 2.5) => `<circle cx="${x}" cy="${y}" r="${radius}" class="${kind}"/>`;
const path = (points, kind) => `<path d="M${points}" class="${kind}"/>`;
const note = (x, y, value, kind = '') => `<text x="${x}" y="${y}" class="${kind}">${value}</text>`;
const axes = path('10 2V58H116', 'd-axis');
const levels = [.12, .32, .54, .77, 1];
const cell = (x, y, width, height, level) => level in levels
  ? `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="1" fill-opacity="${levels[level]}"/>`
  : box(x, y, width, height, 'd-missing');

const stacks = [[15, 10, 7], [12, 14, 10], [20, 10, 9], [17, 15, 12]];
const trends = ['20 12 15 8 10 3', '8 12 10 15 13 18', '14 9 12 11 6 8', '18 16 11 13 7 5', '6 9 5 10 12 11', '16 17 12 14 10 9'];

export const charts = {
  line: plot(
    path('4 12H104M4 28H104M4 44H104', 'd-grid'), path('4 60H104', 'd-axis'),
    path('8 46L24 39L40 42L56 30L72 33L88 19L102 13', 'd-line'),
    path('8 54L24 51L40 47M72 45L88 40L102 42', 'd-line d-deep'),
    [[8, 46], [24, 39], [40, 42], [56, 30], [72, 33], [88, 19], [102, 13]].map(([x, y]) => dot(x, y, 'd-ring')),
    [[8, 54], [24, 51], [40, 47], [72, 45], [88, 40], [102, 42]].map(([x, y]) => box(x - 2.2, y - 2.2, 4.4, 4.4, 'd-deep d-ring')),
    note(109, 15.5, 'A'), note(109, 44.5, 'B'),
  ),
  area: plot(
    path('12 12H114M12 28H114M12 44H114', 'd-grid'),
    path('14 60V44L30 36L46 40L62 26L78 30L94 16L110 12V60Z', 'd-wash'),
    path('14 44L30 36L46 40L62 26L78 30L94 16L110 12', 'd-line'), dot(110, 12, 'd-ring', 3),
    path('12 60H114', 'd-axis'), note(3, 62.5, '0'),
  ),
  stacked: plot(
    stacks.flatMap((parts, column) => {
      let y = 60;
      const x = 10 + column * 28;
      return [...parts.map((height, part) => {
        y -= height;
        const mark = box(x, y, 16, height, ['d-deep', '', 'd-soft'][part]);
        y -= 1.2;
        return mark;
      }), note(x + 8, y - 1.5, parts.reduce((sum, part) => sum + part), 'd-middle')];
    }),
    path('4 60H116', 'd-axis'),
  ),
  diverging: plot(
    [42, 24, -15, -33, 9].map((value, row) => {
      const width = Math.abs(value), y = 1 + row * 11.5;
      return value > 0
        ? box(60, y, width, 8, '') + note(63 + width, y + 6.5, '+' + value)
        : box(60 - width, y, width, 8, 'd-deep') + note(57 - width, y + 6.5, '−' + width, 'd-end');
    }),
    path('10 60H110M10 60V63M35 60V63M85 60V63M110 60V63', 'd-grid'), path('60 0V63', 'd-axis'),
  ),
  donut: plot(
    [[52, 0, 'd-deep'], [31, 52, ''], [17, 83, 'd-soft']].map(([share, start, kind], row) =>
      `<circle cx="34" cy="32" r="23" pathLength="100" stroke-dasharray="${share - 1.4} 100" stroke-dashoffset="${-start}" transform="rotate(-90 34 32)" class="d-arc ${kind}"/>` +
      box(76, 11 + row * 17, 7, 7, kind) + note(88, 17.5 + row * 17, share + '%')),
    note(34, 35.5, '240', 'd-middle d-total'),
  ),
  scatter: plot(axes,
    [[18, 50], [24, 45], [27, 49], [33, 41], [38, 44], [41, 36], [43, 39], [45, 37], [50, 33], [54, 37], [59, 28], [61, 31], [64, 29], [69, 24], [75, 27], [81, 18], [88, 21], [95, 13], [104, 9]]
      .map(([x, y]) => dot(x, y, 'd-faint')),
    dot(92, 46, 'd-deep'), dot(92, 46, 'd-halo', 5.5),
  ),
  bubble: plot(axes,
    // Area carries the value, so the radius grows with its square root.
    [[24, 47, 5], [44, 41, 10], [68, 44, 20], [97, 28, 40]].map(([x, y, value]) => dot(x, y, 'd-faint', (1.9 * Math.sqrt(value)).toFixed(2))),
    dot(22, 13, 'd-halo', 6.01), note(31, 15.5, '10'), dot(56, 13, 'd-halo', 12.02), note(71, 15.5, '40'),
  ),
  heatmap: plot(
    ['013442', '124320', '02-431', '110234'].flatMap((row, r) => [
      note(2, 8 + r * 12, 'ABCD'[r]), ...[...row].map((level, c) => cell(12 + c * 14.4, r * 12, 13, 10.6, level)),
    ]),
    [...'123456'].map((label, c) => note(18.5 + c * 14.4, 57, label, 'd-middle')),
    [...'43210'].map((level, r) => cell(105, r * 9.3, 6, 9.3, level)), note(114, 6.5, '9'), note(114, 46, '0'),
  ),
  treemap: plot(
    box(3, 2, 44, 60, 'd-deep'), box(49.4, 2, 39.6, 39.5), box(90.2, 2, 26.8, 39.5), box(49.4, 42.7, 39.6, 19.3, 'd-soft'), box(90.2, 42.7, 26.8, 19.3, 'd-soft'),
    note(8, 11, '40', 'd-inverse'), note(54, 11, '24', 'd-inverse'), note(95, 11, '16', 'd-inverse'), note(54, 51.5, '12'), note(95, 51.5, '8'),
  ),
  sparkline: plot(
    [['38 16L46 12L54 14L62 8L70 10L78 5L86 4', 4, '128'], ['38 28L46 31L54 29M70 35L78 34L86 38', 38, '64'], ['38 57L46 52L54 55L62 51L70 54L78 49L86 50', 50, '97']]
      .map(([points, y, value], row) => box(3, 8 + row * 22, [22, 17, 25][row], 3.4, 'd-soft') + path(points, 'd-line') + dot(86, y, 'd-deep d-ring') + note(116, 12.5 + row * 22, value, 'd-end')),
    path('3 21H117M3 43H117', 'd-grid'),
  ),
  bullet: plot(
    [[72, 86], [58, 48]].map(([value, target], row) => {
      const y = 3 + row * 24;
      return [[108, .14], [86, .2], [54, .28]].map(([width, strength]) => `<rect x="6" y="${y}" width="${width}" height="15" fill-opacity="${strength}"/>`).join('') +
        box(6, y + 5, value * 1.08, 5, 'd-deep') + path(`${6 + target * 1.08} ${y + 1.5}V${y + 13.5}`, 'd-line d-target');
    }),
    path('6 49H114M6 49V52M60 49V52M114 49V52', 'd-grid'), note(6, 61, '0', 'd-middle'), note(60, 61, '50', 'd-middle'), note(113, 61, '100', 'd-middle'),
  ),
  waterfall: plot(
    [[30, 30, 'd-deep', '30'], [16, 14, '', '+14'], [8, 8, '', '+8'], [8, 12, 'd-soft', '−12'], [20, 40, 'd-deep', '40']]
      .map(([y, height, kind, label], column) => box(3 + column * 24, y, 18, height, kind) + note(12 + column * 24, y - 2, label, 'd-middle')),
    path('21 30H27M45 16H51M69 8H75M93 20H99', 'd-axis'), path('0 60H120', 'd-axis'),
  ),
  funnel: plot(
    [[94, '100'], [58, '62'], [36, '38'], [20, '21']].map(([width, value], row, steps) => {
      const y = row * 17, next = steps[row + 1]?.[0];
      return box(50 - width / 2, y, width, 12, row ? '' : 'd-deep') + note(50, y + 8.6, value, 'd-middle d-inverse') +
        (next ? path(`${50 - width / 2} ${y + 12.6}H${50 + width / 2}L${50 + next / 2} ${y + 16.4}H${50 - next / 2}Z`, 'd-wash') + note(117, y + 17.4, ['62%', '61%', '55%'][row], 'd-end') : '');
    }),
  ),
  multiples: plot(
    trends.map((trend, index) => {
      const x = 3 + index % 3 * 41, y = index < 3 ? 1 : 35;
      const points = trend.split(' ').map((value, step) => `${x + step * 6.4} ${y + 7 + Number(value)}`);
      return box(x, y, 13, 2.6, 'd-soft') + path(`${x} ${y + 7}H${x + 32}M${x} ${y + 17}H${x + 32}`, 'd-grid') +
        path(`${x} ${y + 27}H${x + 32}`, 'd-axis') + path(points.join('L'), 'd-line') + dot(...points.at(-1).split(' '), 'd-deep', 2);
    }),
  ),
  calendar: plot(
    Array.from({ length: 95 }, (_, day) => {
      const week = Math.floor(day / 7), weekday = day % 7;
      const level = [23, 24, 61].includes(day) ? '-' : weekday > 4 ? (week * 3 + weekday) % 5 && 1 : (week * 7 + weekday * 5 + week * weekday) % 5;
      return cell((4 + week * 8).toFixed(1), (4 + weekday * 8).toFixed(1), 6.6, 6.6, level);
    }),
  ),
  slope: plot(
    path('34 1V63M86 1V63', 'd-grid'),
    [[24, 52], [40, 38], [58, 26], [12, 14]].map(([from, to], row) => {
      const [start, end] = [from, to].map(value => (60 - value * .85).toFixed(1)), kind = row === 2 ? ' d-deep' : '';
      return path(`34 ${start}L86 ${end}`, 'd-line' + kind) + dot(34, start, 'd-ring' + kind) + dot(86, end, 'd-ring' + kind) +
        note(28, +start + 2.5, from, 'd-end') + note(92, +end + 2.5, to);
    }),
  ),
  target: plot(
    [20, 24, 39, 22, 43, 48].map((height, column) => {
      const x = 6 + column * 16.5, y = 60 - height, reached = height > 34;
      return box(x, y, 11, height, reached ? 'd-deep' : '') +
        (reached ? path(`${x + 5.5} ${y - 7}L${x + 8.7} ${y - 1.8}H${x + 2.3}Z`, 'd-deep') : dot(x + 5.5, y - 4.4, 'd-halo', 2.2));
    }),
    path('3 60H106', 'd-axis'), path('3 26H106', 'd-line d-casing'), path('3 26H106', 'd-line d-deep d-dashed'), note(109, 28.5, '80'),
  ),
  forecast: plot(
    path('4 60H114', 'd-axis'), path('62 2V60', 'd-grid'),
    path('62 30L76 20L90 10L108 2V29L90 30L76 31Z', 'd-wash'),
    path('6 48L20 43L34 45L48 35L62 30', 'd-line d-deep'), path('62 30L76 25L90 19L108 13', 'd-line d-deep d-dashed'),
    dot(62, 30, 'd-deep d-ring', 3), note(108, 40, '95%', 'd-end'),
  ),
};
