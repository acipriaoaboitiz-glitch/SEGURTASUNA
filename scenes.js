// One small scene per concept, showing how it works. 400 x 250 units.
// Coral is the threat, teal is what is safe or legitimate.
{
  const panel = (x, y, w, h, c = 'sc-panel') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>`;
  const text = (x, y, value, c = '', anchor = 'start') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${anchor}">${value}</text>`;
  const bar = (x, y, w, c = 'sc-bar') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="6" rx="3"/>`;
  const path = (d, c) => `<path class="${c}" d="${d}"/>`;
  const step = (i, content, c = 'sc-step') => `<g class="${c}" style="--s:${i}">${content}</g>`;
  const cross = (x, y, r = 5) => path(`M${x - r} ${y - r}l${2 * r} ${2 * r}M${x + r} ${y - r}l${-2 * r} ${2 * r}`, 'sc-bad');
  const tick = (x, y) => path(`M${x - 6} ${y}l4 5 8-10`, 'sc-good');
  const browser = (x, y, w, h, address, c = 'sc-dim') => panel(x, y, w, h) + path(`M${x} ${y + 28}h${w}`, 'sc-edge')
    + [0, 1, 2].map(i => `<circle class="sc-bar" cx="${x + 15 + i * 11}" cy="${y + 14}" r="3"/>`).join('') + text(x + 54, y + 18.5, address, c);
  const device = (x, y, c = 'sc-panel') => `<rect class="${c}" x="${x - 17}" y="${y - 13}" width="34" height="22" rx="3"/>` + path(`M${x - 8} ${y + 14}h16`, c === 'sc-panel' ? 'sc-edge' : 'sc-bad');
  const person = (x, y, c) => `<g class="${c}"><circle cx="${x}" cy="${y - 9}" r="7"/><path d="M${x - 13} ${y + 14}c0-19 26-19 26 0"/></g>`;
  const lock = (x, y, c) => `<g class="${c}"><rect x="${x - 11}" y="${y - 3}" width="22" height="17" rx="3"/><path d="M${x - 6} ${y - 3}v-5a6 6 0 0 1 12 0v5"/></g>`;

  const scenes = {
    phisinga: browser(70, 28, 260, 194, 'Posta')
      + text(90, 80, 'Zure bankua', 'sc-strong') + text(90, 98, 'abisua@zure-banku4.example', 'sc-red')
      + path('M90 103h154', 'sc-bad sc-pulse')
      + text(90, 132, 'Zure kontua blokeatuko da.') + text(90, 150, 'Sartu zure pasahitza orain.')
      + '<rect class="sc-fill-bad" x="90" y="170" width="112" height="32" rx="4"/>' + text(146, 191, 'Sartu hemen', 'sc-on', 'middle')
      + '<path class="sc-cursor" d="M182 186l0 22 6-5 5 10 5-2-5-10 8-1z"/>',

    'biren-erasoa': panel(90, 22, 220, 206) + text(110, 50, 'Pasahitza asmatzen', 'sc-strong') + path('M90 64h220', 'sc-edge')
      + ['123456', 'qwerty', 'pasahitza', 'futbola1'].map((word, i) => step(i, text(110, 90 + i * 28, word, 'sc-mono') + cross(284, 86 + i * 28))).join('')
      + step(4, '<rect class="sc-soft-bad" x="98" y="184" width="204" height="32" rx="4"/>' + text(110, 205, 'ane2010', 'sc-mono sc-strong') + text(290, 205, 'SARTU DA', 'sc-red', 'end')),

    troiarra: panel(44, 62, 124, 126) + path('M92 92h22l10 10v32h-32z', 'sc-good') + text(106, 158, 'jokoa.exe', 'sc-strong', 'middle') + text(106, 175, 'Itxura ona', 'sc-green', 'middle')
      + path('M182 125h36m-9-7 9 7-9 7', 'sc-line')
      + '<rect class="sc-dash" x="232" y="62" width="124" height="126" rx="6"/>'
      + '<g class="sc-pulse"><circle class="sc-soft-bad" cx="294" cy="112" r="31"/><circle class="sc-fill-bad" cx="294" cy="112" r="15"/></g>'
      + path('M288 106l12 12m0-12-12 12', 'sc-cut') + text(294, 166, 'Barruan: malwarea', 'sc-red', 'middle'),

    backdoorsak: panel(128, 50, 144, 112) + text(200, 78, 'Sistema', 'sc-strong', 'middle')
      + person(48, 104, 'sc-line') + path('M72 102h40', 'sc-line') + lock(128, 104, 'sc-good sc-solid') + text(40, 148, 'Ate nagusia', 'sc-green')
      + path('M48 168v46h286v-108h-46', 'sc-bad sc-flow') + '<rect class="sc-fill-bad" x="264" y="88" width="16" height="36" rx="2"/>'
      + text(200, 205, 'Atzeko atea: kontrolik gabe', 'sc-red', 'middle') + '<circle class="sc-fill-bad sc-ride" r="5" style="offset-path:path(\'M48 168V214H334V106H288\')"/>',

    spywarea: panel(34, 56, 140, 126) + text(50, 82, 'Zure pantaila', 'sc-dim') + '<rect class="sc-field" x="50" y="104" width="108" height="30" rx="4"/>'
      + [...'kaixo12'].map((letter, i) => step(i * .6, text(60 + i * 12, 124, letter, 'sc-mono sc-strong'))).join('')
      + path('M174 119h52', 'sc-bad sc-flow')
      + '<rect class="sc-soft-bad sc-rim" x="226" y="56" width="140" height="126" rx="6"/>' + text(242, 82, 'Espioia', 'sc-red')
      + [...'kaixo12'].map((letter, i) => step(i * .6 + .4, text(252 + i * 12, 124, letter, 'sc-mono sc-red'))).join('')
      + path('M274 158q22-20 44 0-22 20-44 0z', 'sc-bad') + '<circle class="sc-fill-bad" cx="296" cy="158" r="5"/>',

    stealerrak: browser(30, 40, 214, 170, 'Gordetako pasahitzak')
      + ['Posta', 'Bankua', 'Sareak'].map((name, i) => text(48, 100 + i * 38, name) + text(120, 101 + i * 38, '••••••••', 'sc-dim')
        + path(`M196 ${96 + i * 38}C260 ${96 + i * 38} 270 125 312 125`, 'sc-bad sc-flow')).join('')
      + '<circle class="sc-soft-bad sc-rim" cx="338" cy="125" r="27"/>' + person(338, 124, 'sc-bad') + text(338, 174, 'Lapurra', 'sc-red', 'middle'),

    koobface: panel(30, 40, 196, 168) + person(56, 68, 'sc-line') + text(80, 72, 'Lagun bat', 'sc-strong') + text(48, 106, 'Ikusi bideo hau!')
      + '<rect class="sc-field" x="48" y="118" width="160" height="72" rx="4"/><circle class="sc-fill-bad sc-pulse" cx="128" cy="154" r="19"/><path class="sc-on" d="M122 144l16 10-16 10z"/>'
      + [66, 125, 184].map((y, i) => path(`M208 154C260 154 260 ${y} 310 ${y}`, 'sc-bad sc-flow') + step(i + 1, person(334, y, 'sc-bad'))).join(''),

    botnet: '<circle class="sc-soft-bad sc-rim" cx="52" cy="118" r="25"/>' + person(52, 117, 'sc-bad') + text(52, 166, 'Erasotzailea', 'sc-red', 'middle')
      + [40, 82, 124, 166, 208].map(y => path(`M78 118C120 118 130 ${y} 162 ${y}`, 'sc-bad sc-thin') + path(`M200 ${y}C244 ${y} 250 120 302 120`, 'sc-bad sc-flow') + device(181, y, 'sc-soft-bad sc-rim')).join('')
      + panel(302, 88, 70, 64) + path('M302 108h70M302 130h70', 'sc-edge') + '<g class="sc-fill-bad sc-pulse"><circle cx="314" cy="98" r="3"/><circle cx="314" cy="119" r="3"/><circle cx="314" cy="141" r="3"/></g>' + text(337, 174, 'Webgunea', '', 'middle'),

    'indar-gordineko-erasoa': panel(66, 34, 268, 182) + text(200, 64, 'Konbinazio guztiak probatzen', 'sc-strong', 'middle')
      + [0, 1, 2, 3].map(i => `<svg x="${90 + i * 57}" y="84" width="49" height="66" viewBox="0 0 49 66"><rect class="sc-field" x=".5" y=".5" width="48" height="65" rx="4"/><g class="sc-reel" style="--d:${[9, 4.2, 1.8, .9][i]}s">${[...'01234567890'].map((n, j) => `<text class="sc-digit" x="24.5" y="${44 + j * 60}" text-anchor="middle">${n}</text>`).join('')}</g></svg>`).join('')
      + '<rect class="sc-bar" x="90" y="176" width="220" height="6" rx="3"/><rect class="sc-fill-bad sc-grow" x="90" y="176" width="220" height="6" rx="3"/>' + text(200, 203, '0000 - 9999', 'sc-dim', 'middle'),

    mamuak: browser(70, 22, 260, 124, 'Webgune arrunta') + bar(90, 68, 130) + bar(90, 84, 180) + bar(90, 100, 150) + text(90, 130, 'Bisita bat nahikoa da', 'sc-dim')
      + path('M280 104v76', 'sc-bad sc-flow') + '<circle class="sc-fill-bad sc-pulse" cx="280" cy="100" r="7"/>'
      + '<rect class="sc-soft-bad sc-rim" x="70" y="180" width="260" height="46" rx="6"/>' + text(88, 199, 'Deskarga ezkutua', 'sc-red') + '<rect class="sc-bar" x="88" y="209" width="224" height="6" rx="3"/><rect class="sc-fill-bad sc-grow" x="88" y="209" width="224" height="6" rx="3"/>',

    harrak: path('M60 70h280M60 125h280M60 180h280M60 70v110M130 70v110M200 70v110M270 70v110M340 70v110', 'sc-edge')
      + [70, 125, 180].map((y, row) => [60, 130, 200, 270, 340].map((x, column) => device(x, y) + step((Math.abs(row - 1) + column) * .75, `<rect class="sc-opaque" x="${x - 17}" y="${y - 13}" width="34" height="22" rx="3"/>` + device(x, y, 'sc-soft-bad sc-rim') + cross(x, y - 2, 4))).join('')).join('')
      + text(200, 226, 'Ordenagailu batetik sare osora', 'sc-red', 'middle'),

    notpetya: browser(70, 22, 260, 206, 'Fitxategiak')
      + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const x = 112 + (i % 4) * 59, y = 92 + Math.floor(i / 4) * 58; return path(`M${x - 13} ${y - 17}h18l8 8v26h-26z`, 'sc-line') + step(((i * 5) % 8) * .65, `<rect class="sc-opaque" x="${x - 16}" y="${y - 20}" width="32" height="40"/>` + path(`M${x - 13} ${y - 17}h18l8 8v10l-9 4 4 5-8 3-13-1z`, 'sc-bad') + path(`M${x - 13} ${y + 12}l9-1 5 6h-14z`, 'sc-bad')); }).join('')
      + text(200, 209, 'Datuak suntsituta', 'sc-red', 'middle'),

    stuxnet: panel(40, 26, 320, 92) + text(58, 50, 'Pantailan: dena ondo', 'sc-green') + path('M58 86q10-16 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0', 'sc-good sc-trace')
      + '<rect class="sc-soft-bad sc-rim" x="40" y="132" width="320" height="92" rx="6"/>' + text(58, 156, 'Benetan: makina hondatzen', 'sc-red') + path('M58 192h22l7-16 9 32 9-38 10 44 8-30 9 18 8-34 9 42 10-36 9 24 8-30 10 40 8-26 9 18 9-34 8 38 10-30 9 20 8-22 10 28 8-18 14 2h10', 'sc-bad sc-trace'),

    cookieak: browser(54, 26, 292, 198, 'Online-denda') + bar(74, 74, 120) + bar(74, 90, 90)
      + '<rect class="sc-field" x="230" y="66" width="98" height="64" rx="4"/>' + text(242, 84, 'Cookieak', 'sc-green') + step(1, text(242, 102, 'hizkuntza: eu', 'sc-small')) + step(2, text(242, 119, 'saskia: 2', 'sc-small'))
      + '<rect class="sc-field" x="68" y="146" width="264" height="64" rx="4"/>' + text(82, 168, 'Cookieak onartzen dituzu?', 'sc-strong')
      + '<rect class="sc-fill-good" x="82" y="178" width="70" height="24" rx="3"/>' + text(117, 194, 'Onartu', 'sc-on', 'middle') + '<rect class="sc-edge" x="160" y="178" width="70" height="24" rx="3"/>' + text(195, 194, 'Ukatu', '', 'middle'),

    'datu-pertsonalak': panel(60, 42, 280, 166) + '<rect class="sc-field" x="80" y="64" width="78" height="92" rx="4"/>' + '<g transform="translate(119 118) scale(2)">' + person(0, 0, 'sc-good') + '</g>'
      + ['Izena', 'NANa', 'Helbidea', 'Posta'].map((name, i) => step(i, text(178, 76 + i * 34, name, 'sc-green') + bar(178, 84 + i * 34, [120, 84, 136, 104][i], 'sc-bar sc-light'))).join('') + text(119, 186, 'Pertsona bat', 'sc-dim', 'middle'),

    'datu-ihesa': '<g class="sc-cylinder"><path d="M50 66v112c0 22 104 22 104 0V66"/><ellipse cx="102" cy="66" rx="52" ry="16"/><path d="M50 103c0 22 104 22 104 0M50 140c0 22 104 22 104 0"/></g>' + text(102, 222, 'Datu-basea', 'sc-green', 'middle')
      + ['Izenak', 'Helbideak', 'Pasahitzak'].map((name, i) => path(`M154 122C190 122 190 ${70 + i * 54} 228 ${70 + i * 54}`, 'sc-bad sc-flow') + step(i + .5, `<rect class="sc-soft-bad sc-rim" x="228" y="${52 + i * 54}" width="126" height="36" rx="4"/>` + text(244, 75 + i * 54, name, 'sc-red'))).join(''),

    konfidentzialtasuna: person(58, 76, 'sc-good') + text(58, 112, 'Baimenduta', 'sc-green', 'middle') + path('M86 74h150', 'sc-good sc-flow')
      + person(58, 168, 'sc-bad') + text(58, 204, 'Baimenik gabe', 'sc-red', 'middle') + path('M86 166h62', 'sc-bad sc-flow') + path('M166 138v56', 'sc-bad sc-wall') + cross(190, 166, 7)
      + panel(238, 40, 116, 168) + lock(296, 78, 'sc-good sc-solid') + bar(258, 116, 76) + bar(258, 134, 58) + bar(258, 152, 70) + text(296, 188, 'Isilpekoa', '', 'middle'),

    erabilgarritasuna: panel(46, 36, 308, 178) + '<circle class="sc-fill-good sc-pulse" cx="72" cy="66" r="6"/>' + text(88, 71, 'Zerbitzua martxan', 'sc-strong') + text(334, 71, '24/7', 'sc-green', 'end') + path('M46 92h308', 'sc-edge')
      + Array.from({ length: 27 }, (_, i) => `<rect class="${i === 17 ? 'sc-fill-bad' : 'sc-fill-good'}" x="${66 + i * 10}" y="112" width="6" height="46" rx="2"/>`).join('') + text(66, 188, 'Beti eskura, behar denean', 'sc-dim')
  };

  document.querySelectorAll('svg[data-scene]').forEach(svg => {
    svg.setAttribute('viewBox', '0 0 400 250');
    svg.innerHTML = scenes[svg.dataset.scene] || '';
  });

  // Scenes only move while they are on screen.
  const watch = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('is-playing', entry.isIntersecting)));
  document.querySelectorAll('svg[data-scene]').forEach(svg => watch.observe(svg));
}
