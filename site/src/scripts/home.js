(function () {
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Ramos do topo. A palavra da esquerda troca rápido e sozinha.
  // O cartão da direita conta a história de um ramo por vez: alguém pesquisa, o vagalume acha o site da cliente
  // (endereço próprio e atalhos para as páginas, o que só site tem) e chega uma mensagem citando o site.
  // As abas embaixo deixam a pessoa escolher o ramo. Nomes, endereços e mensagens são de exemplo.

  var palavra = document.getElementById('nicho-palavra');
  var termo = document.getElementById('busca-termo');
  var titulo = document.getElementById('busca-titulo');
  var abas = document.getElementById('abas');
  var rs = document.getElementById('rs');
  var i = 0, giro = null, ic = 0, escolhido = false;
  nichos.forEach(function (n, k) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = n.aba;
    b.setAttribute('aria-selected', k === 0 ? 'true' : 'false');
    b.addEventListener('click', function () { clearInterval(giro); giro = null; escolhido = true; mostra(k); roda(k); });
    abas.appendChild(b);
  });
  function mostra(k) {
    i = k;
    var n = nichos[k];
    palavra.classList.add('sai');
    setTimeout(function () {
      palavra.textContent = n.p; termo.textContent = n.q; titulo.textContent = n.rival;
      palavra.classList.remove('sai');
    }, reduz ? 0 : 180);
  }

  rs.innerHTML = '<div class="rs-barra"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><span><span class="rs-q"></span><i class="rs-cursor"></i></span></div>' +
    '<div class="rs-lista">' +
      '<div class="rs-res rs-dela"><div class="rs-fonte"><i class="rs-ini"></i><div><b class="rs-marca"></b><small class="rs-url"></small></div></div><div class="rs-titulo rs-tit"></div><div class="rs-texto rs-txt"></div><div class="rs-atalhos"></div></div>' +
      '<div class="rs-res outro rs-ig"><div class="rs-fonte"><i>@</i><div><b>Instagram</b><small></small></div></div><div class="rs-titulo"></div></div>' +
      '<div class="rs-res outro rs-lt"><div class="rs-fonte"><i>L</i><div><b>Linktree</b><small></small></div></div><div class="rs-titulo"></div></div>' +
    '</div>' +
    '<svg class="rs-voo" viewBox="-70 -34 140 140" aria-hidden="true"><use href="#vagalume-claro"/></svg>' +
    '<div class="rs-msg"><header><i></i><div><b class="rs-de"></b><small>online</small></div><span>WhatsApp · agora</span></header><p><span class="rs-m"></span> <small>19:02 ✓✓</small></p></div>';
  function q(sel) { return rs.querySelector(sel); }
  var rsQ = q('.rs-q'), rsLista = q('.rs-lista'), rsDela = q('.rs-dela'), rsVoo = q('.rs-voo'), rsMsg = q('.rs-msg');
  var outros = [q('.rs-ig'), q('.rs-lt')];
  var passos = [], voando = null;
  function depois(ms, fn) { passos.push(setTimeout(fn, ms)); }
  function limpa() {
    passos.forEach(clearTimeout); passos = []; voando = null;
    [].forEach.call(rs.querySelectorAll('.rs-rastro'), function (e) { e.remove(); });
  }
  function rel(el) { var r = el.getBoundingClientRect(), t = rs.getBoundingClientRect(); return { x: r.left - t.left, y: r.top - t.top, w: r.width, h: r.height }; }
  function poe(x, y, ang) { rsVoo.style.transform = 'translate(' + (x - 26).toFixed(1) + 'px,' + (y - 26).toFixed(1) + 'px) rotate(' + ang.toFixed(0) + 'deg)'; }
  function voa(de, para, dur, fim) {
    var t0 = null, ult = -1, eu = {}; voando = eu;
    rsVoo.style.opacity = 1; rsVoo.style.setProperty('--bate', '.14s');
    function quadro(agora) {
      if (voando !== eu) return;
      if (t0 === null) t0 = agora;
      var t = Math.min(1, (agora - t0) / dur), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      var cx = (de.x + para.x) / 2 + 70, cy = (de.y + para.y) / 2 - 10;
      var x = (1 - e) * (1 - e) * de.x + 2 * (1 - e) * e * cx + e * e * para.x;
      var y = (1 - e) * (1 - e) * de.y + 2 * (1 - e) * e * cy + e * e * para.y;
      poe(x, y, 150 - 120 * e);
      var marca = Math.floor(t * 8);
      if (marca !== ult && t < .95) {
        ult = marca;
        var p = document.createElement('i'); p.className = 'rs-rastro'; p.style.left = x + 'px'; p.style.top = (y + 6) + 'px';
        p.addEventListener('animationend', function () { p.remove(); }); rs.appendChild(p);
      }
      if (t < 1) requestAnimationFrame(quadro); else { rsVoo.style.setProperty('--bate', '.9s'); if (fim) fim(); }
    }
    requestAnimationFrame(quadro);
  }
  function preenche(n) {
    rs.style.setProperty('--a', n.a);
    q('.rs-ini').textContent = n.ini;
    q('.rs-marca').textContent = n.marca;
    q('.rs-url').textContent = n.site + ' › ' + n.cam;
    q('.rs-tit').textContent = n.tit;
    q('.rs-txt').textContent = n.txt;
    q('.rs-atalhos').innerHTML = n.lk.map(function (l) { return '<div><b>' + l[0] + '</b><span>' + l[1] + '</span></div>'; }).join('');
    outros[0].querySelector('small').textContent = 'instagram.com › ' + n.ig[0];
    outros[0].querySelector('.rs-titulo').textContent = n.ig[1];
    outros[1].querySelector('small').textContent = 'linktr.ee › ' + n.lt[0];
    outros[1].querySelector('.rs-titulo').textContent = n.lt[1];
    q('.rs-de').textContent = n.de;
    q('.rs-m').textContent = n.msg;
    rs.setAttribute('aria-label', 'Exemplo: alguém pesquisa "' + n.q + '", acha o site ' + n.site + ' e manda mensagem no WhatsApp dizendo que viu no site');
  }
  function final() {
    rsLista.classList.add('mostra'); rsDela.classList.add('dela');
    outros.forEach(function (o) { o.classList.add('apagado'); });
    var d = rel(rsDela); rsVoo.style.opacity = 1; rsVoo.style.setProperty('--bate', '.9s'); poe(d.x + d.w - 26, d.y + 8, 30);
    rsMsg.classList.add('mostra');
  }
  function roda(k) {
    limpa(); ic = k;
    [].forEach.call(abas.children, function (b, j) { b.setAttribute('aria-selected', j === k ? 'true' : 'false'); });
    var n = nichos[k];
    preenche(n);
    rsLista.classList.remove('mostra'); rsDela.classList.remove('dela'); rsMsg.classList.remove('mostra');
    outros.forEach(function (o) { o.classList.remove('apagado'); });
    rsVoo.style.opacity = 0;
    if (reduz) { rsQ.textContent = n.q; final(); return; }
    rsQ.textContent = '';
    for (var c = 1; c <= n.q.length; c++) (function (c) { depois(300 + c * 50, function () { rsQ.textContent = n.q.slice(0, c); }); })(c);
    var fimDigita = 300 + n.q.length * 50;
    depois(fimDigita + 300, function () { rsLista.classList.add('mostra'); });
    depois(fimDigita + 900, function () {
      var d = rel(rsDela), b = rel(q('.rs-barra'));
      voa({ x: b.x + 34, y: b.y + b.h / 2 }, { x: d.x + d.w - 26, y: d.y + 8 }, 1200, function () {
        rsDela.classList.add('dela');
        outros.forEach(function (o) { o.classList.add('apagado'); });
        depois(700, function () { rsMsg.classList.add('mostra'); });
        depois(5200, function () { roda(escolhido ? ic : (ic + 1) % nichos.length); });
      });
    });
  }
  roda(0);
  if (!reduz) giro = setInterval(function () { mostra((i + 1) % nichos.length); }, 1800);
  window.addEventListener('resize', function () { if (rsDela.classList.contains('dela')) { var d = rel(rsDela); poe(d.x + d.w - 26, d.y + 8, 30); } });

  // Comparação: aberta no computador, recolhida no celular (encurta a página)
  if (window.matchMedia('(min-width: 861px)').matches) document.getElementById('comparar').open = true;

  // Calculadora
  var campo = document.getElementById('valor-consulta');
  var n = document.getElementById('calc-n');
  var frase = document.getElementById('calc-frase');
  var calcZap = document.getElementById('calc-zap');
  function calcula() {
    var v = parseFloat(String(campo.value).replace(',', '.'));
    if (!v || v <= 0) {
      n.textContent = '?'; frase.textContent = 'Digite o valor de um atendimento.';
      calcZap.href = zapBase + encodeURIComponent('Oi, vi o site da Selari e quero o meu. Meu Instagram é @');
      return;
    }
    var q = Math.ceil(597 / v);
    n.textContent = q;
    frase.textContent = q === 1 ? 'atendimento paga o seu site inteiro.' : 'atendimentos pagam o seu site inteiro.';
    // Botão no momento de maior vontade: repete o número da pessoa
    calcZap.href = zapBase + encodeURIComponent('Oi, vi no site da Selari que ' + q + (q === 1 ? ' atendimento paga' : ' atendimentos pagam') + ' o site. Quero o meu. Meu Instagram é @');
  }
  campo.addEventListener('input', function () { calcula(); [].forEach.call(document.querySelectorAll('.atalhos button'), function (b) { b.classList.remove('ativo'); }); });
  [].forEach.call(document.querySelectorAll('.atalhos button'), function (b) {
    b.addEventListener('click', function () {
      campo.value = b.getAttribute('data-v'); calcula();
      [].forEach.call(document.querySelectorAll('.atalhos button'), function (o) { o.classList.toggle('ativo', o === b); });
    });
  });
  calcula();

  // No celular quem acende o horário é o vagalume; no computador, a seção ao entrar na tela
  var voo = document.getElementById('voo');
  function vooAtivo() { return !reduz && getComputedStyle(voo).display !== 'none'; }

  // Seções acendem ao entrar na tela (o conteúdo já é visível; só o horário acende)
  var secoes = document.querySelectorAll('main section');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting && !vooAtivo()) e.target.classList.add('lit'); });
    }, { rootMargin: '0px 0px -35% 0px' });
    secoes.forEach(function (s) { io.observe(s); });
  } else {
    secoes.forEach(function (s) { s.classList.add('lit'); });
  }

  // Rastro do vagalume (computador): desce pela lateral com o vagalume na ponta.
  // Perto do fim faz uma curva longa até a ponta de baixo do S e, ao chegar lá, sobe desenhando o S do logo.
  var main = document.getElementById('noite');
  var svg = document.getElementById('rastro-svg');
  var lugar = document.getElementById('s-lugar');
  var NS = 'http://www.w3.org/2000/svg';
  var K = 1.5; // escala do S em relação ao logo (400x400)
  var cabX = 0, cabY = 0, cabAng = 180, introRodando = false;
  var mA, mB, cab, lenA = 0, lenB = 0, caudaY = 0, sProg = 0, sAlvo = 0, sAnim = false;
  function el(n, at) { var e = document.createElementNS(NS, n); for (var k in at) e.setAttribute(k, at[k]); return e; }
  function desenha() {
    var h = main.offsetHeight, w = 64;
    if (!h || getComputedStyle(svg.parentNode).display === 'none') { lenA = 0; return; }
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    var sr = svg.getBoundingClientRect(), lr = lugar.getBoundingClientRect();
    // origem do S: centrado no espaço reservado, com a base do S perto da base do espaço
    var ox = lr.left - sr.left + lr.width / 2 - 179 * K;
    var oy = lr.top - sr.top + lr.height - 354 * K - 6;
    function P(x, y) { return (ox + x * K).toFixed(1) + ' ' + (oy + y * K).toFixed(1); }
    var cx = 126 * K + ox, cy = 328 * K + oy; // ponta de baixo do S, onde o rastro entra
    caudaY = cy;
    // lateral até 340px acima da ponta do S
    var fimLat = cy - 340;
    function lx(y) { return 32 + 20 * Math.sin(y / 260); }
    var d = 'M 32 40', y0 = 40;
    for (var y = 40; y <= fimLat; y += 20) { d += ' L ' + lx(y).toFixed(1) + ' ' + y; y0 = y; }
    var dLat = d; // só a lateral, para saber onde a curva começa
    // curva longa e aberta: sai descendo na direção da lateral e chega na ponta do S já na direção em que o S continua
    var x0 = lx(y0), inc = (20 / 260) * Math.cos(y0 / 260);
    var dir = [42 / 49.4, 26 / 49.4];
    d += ' C ' + (x0 + inc * 220).toFixed(1) + ' ' + (y0 + 220).toFixed(1) + ' ' +
         (cx - dir[0] * 300).toFixed(1) + ' ' + (cy - dir[1] * 300).toFixed(1) + ' ' + cx.toFixed(1) + ' ' + cy.toFixed(1);
    // o S do logo percorrido de baixo para cima
    var dS = 'M ' + P(126, 328) + ' C ' + P(168, 354) + ' ' + P(252, 346) + ' ' + P(252, 302) +
             ' C ' + P(252, 248) + ' ' + P(136, 274) + ' ' + P(122, 232) + ' C ' + P(106, 184) + ' ' + P(166, 162) + ' ' + P(220, 180);
    svg.innerHTML = '';
    var defs = el('defs', {});
    var k1 = el('mask', { id: 'rastro-mascara', maskUnits: 'userSpaceOnUse', x: -200, y: -200, width: 4000, height: h + 400 });
    mA = el('path', { d: d, fill: 'none', stroke: '#fff', 'stroke-width': 16 });
    k1.appendChild(mA);
    var k2 = el('mask', { id: 's-mascara', maskUnits: 'userSpaceOnUse', x: -200, y: -200, width: 4000, height: h + 400 });
    mB = el('path', { d: dS, fill: 'none', stroke: '#fff', 'stroke-width': 24 });
    k2.appendChild(mB);
    defs.appendChild(k1); defs.appendChild(k2); svg.appendChild(defs);
    // Bolinhas uma a uma: na lateral são pequenas; na curva crescem aos poucos até chegar no tamanho das do S,
    // e o espaço entre elas acompanha. Nenhuma fica em cima da emenda entre a curva e o S (era onde aparecia cortada).
    var lenTudo = mA.getTotalLength();
    var medidor = el('path', { d: dLat }); defs.appendChild(medidor);
    var lenLat = medidor.getTotalLength(); defs.removeChild(medidor);
    var base = el('g', { fill: '#1E2540' }), acesa = el('g', { fill: '#FFE45C', mask: 'url(#rastro-mascara)' });
    var pos = 11;
    while (pos < lenTudo - 13) {
      var t = suave((pos - lenLat) / Math.max(1, lenTudo - lenLat));
      var raio = 3 + 2.5 * t, pt = mA.getPointAtLength(pos);
      base.appendChild(el('circle', { cx: pt.x.toFixed(1), cy: pt.y.toFixed(1), r: (raio - .5).toFixed(2) }));
      acesa.appendChild(el('circle', { cx: pt.x.toFixed(1), cy: pt.y.toFixed(1), r: raio.toFixed(2) }));
      pos += 22 + 5 * t;
    }
    svg.appendChild(base); svg.appendChild(acesa);
    var noS = el('g', { fill: '#FFE45C', mask: 'url(#s-mascara)' }), lenS = mB.getTotalLength();
    for (var q = 13.5; q < lenS; q += 27) { var ps = mB.getPointAtLength(q); noS.appendChild(el('circle', { cx: ps.x.toFixed(1), cy: ps.y.toFixed(1), r: 5.5 })); }
    svg.appendChild(noS);
    cab = el('g', {});
    cab.appendChild(el('use', { href: '#vagalume-voo', x: -28, y: -28, width: 56, height: 56 }));
    cab.style.opacity = introRodando ? 0 : 1;
    svg.appendChild(cab);
    lenA = mA.getTotalLength(); lenB = mB.getTotalLength();
    mA.setAttribute('stroke-dasharray', lenA + ' ' + lenA);
    mB.setAttribute('stroke-dasharray', lenB + ' ' + lenB);
    atualiza();
  }
  function angulo(pth, L, len) {
    var a = pth.getPointAtLength(Math.max(0, L - 3)), b = pth.getPointAtLength(Math.min(len, L + 3));
    return Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI + 90;
  }
  function mistura(a, b, t) { return a + ((((b - a) % 360) + 540) % 360 - 180) * t; }
  function suave(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  function atualiza() {
    if (!lenA) return;
    var r = main.getBoundingClientRect();
    var ancora = window.innerHeight * 0.6 - r.top; // ponto da página que está a 60% da altura da tela
    // na lateral e na curva o vagalume acompanha a rolagem pela altura
    var L = lenA;
    if (ancora < caudaY) {
      var lo = 0, hi = lenA;
      for (var i = 0; i < 22; i++) { var m = (lo + hi) / 2; if (mA.getPointAtLength(m).y < ancora) lo = m; else hi = m; }
      L = Math.max(lenA * 0.004, lo);
    }
    mA.setAttribute('stroke-dashoffset', lenA - L);
    // o S anda sozinho (cerca de 1,4s) quando o vagalume chega na ponta dele, e desfaz se a pessoa subir
    sAlvo = ancora >= caudaY ? 1 : 0;
    if (sProg !== sAlvo && !sAnim) { sAnim = true; requestAnimationFrame(anima); }
    mB.setAttribute('stroke-dashoffset', lenB * (1 - suave(sProg)));
    var x, y, a, esc = 1;
    if (sProg > 0) {
      var e = suave(sProg), LB = lenB * e, pt = mB.getPointAtLength(LB);
      var fim = suave((sProg - 0.86) / 0.14);
      a = mistura(angulo(mB, LB, lenB), 55, fim);         // termina na pose do logo
      x = pt.x + 12 * K * fim; y = pt.y - 32 * K * fim;   // e no lugar do vagalume do logo
      esc = 1 + 0.45 * e;
    } else {
      var p = mA.getPointAtLength(L);
      x = p.x; y = p.y; a = angulo(mA, L, lenA);
    }
    cab.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + a.toFixed(1) + ') scale(' + esc.toFixed(3) + ')');
    cab.style.setProperty('--bate', sProg >= 1 ? '.9s' : '.14s');
    cabX = x; cabY = y; cabAng = a;
  }
  function anima() {
    var passo = 1 / 84;
    if (reduz) sProg = sAlvo;
    else sProg = sAlvo > sProg ? Math.min(sAlvo, sProg + passo) : Math.max(sAlvo, sProg - passo * 1.6);
    atualiza();
    if (sProg !== sAlvo) requestAnimationFrame(anima); else sAnim = false;
  }
  var pedido = false;
  window.addEventListener('scroll', function () {
    if (pedido) return; pedido = true;
    requestAnimationFrame(function () { pedido = false; atualiza(); });
  }, { passive: true });
  window.addEventListener('resize', desenha);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(desenha); else desenha();
  window.addEventListener('load', desenha);

  // Vagalume do celular: segue um ponto a 60% da tela, pousa ao lado do título de cada seção e deixa pontinhos que se apagam
  var horas = [].slice.call(document.querySelectorAll('main section')).map(function (s) { return s.querySelector('h1, h2'); }).filter(Boolean);
  var vx = null, vy = 0, ang = 180, ultimo = { x: 0, y: 0 }, voando = false;
  function pousos() {
    var mr = main.getBoundingClientRect();
    return horas.map(function (h) {
      var r = h.getBoundingClientRect();
      return { x: Math.max(12, r.left - mr.left - 16), y: r.top - mr.top + 18, s: h.closest('section') };
    });
  }
  function solta(x, y) {
    var b = document.createElement('span');
    b.className = 'brilho';
    b.style.left = x + 'px'; b.style.top = y + 'px';
    b.addEventListener('animationend', function () { b.remove(); });
    main.appendChild(b);
  }
  function passo() {
    if (!vooAtivo()) { voando = false; return; }
    var mr = main.getBoundingClientRect();
    var a = window.innerHeight * 0.6 - mr.top;
    var ps = pousos(), ult = ps[ps.length - 1];
    var faixa = ps[0].x;
    var t = { x: faixa + 4 * Math.sin(a / 70), y: a };
    if (a <= ps[0].y || window.scrollY < 40) t = ps[0];
    else if (a >= ult.y) t = ult;
    ps.forEach(function (p) {
      if (Math.abs(a - p.y) < 64) t = p;
      if (a > p.y + 64) p.s.classList.add('lit');
    });
    if (vx === null) { vx = t.x; vy = t.y; }
    var dx = (t.x - vx) * 0.12, dy = (t.y - vy) * 0.12;
    vx += dx; vy += dy;
    var vel = Math.sqrt(dx * dx + dy * dy);
    var pousado = t.s && Math.abs(t.x - vx) < 8 && Math.abs(t.y - vy) < 8;
    var quer = pousado ? 45 : (vel > 0.4 ? Math.atan2(dy, dx) * 180 / Math.PI + 90 : ang);
    ang += (((quer - ang) % 360 + 540) % 360 - 180) * (pousado ? 0.1 : 0.14);
    voo.style.transform = 'translate(' + vx.toFixed(1) + 'px,' + vy.toFixed(1) + 'px) rotate(' + ang.toFixed(1) + 'deg)';
    voo.style.setProperty('--bate', pousado ? '.9s' : '.14s');
    ps.forEach(function (p) {
      if (Math.abs(vx - p.x) < 6 && Math.abs(vy - p.y) < 6) p.s.classList.add('lit');
    });
    if (Math.abs(vx - ultimo.x) + Math.abs(vy - ultimo.y) > 28) { solta(vx, vy); ultimo = { x: vx, y: vy }; }
    if (vel > 0.05 || Math.abs((((quer - ang) % 360) + 540) % 360 - 180) > 1) requestAnimationFrame(passo); else voando = false;
  }
  function acorda() { if (!voando && vooAtivo()) { voando = true; requestAnimationFrame(passo); } }
  window.addEventListener('scroll', acorda, { passive: true });
  window.addEventListener('resize', acorda);
  window.addEventListener('load', acorda);
  acorda();

  // Botão flutuante de WhatsApp (celular): aparece quando o botão do topo sai da tela e some no final
  var flut = document.getElementById('zap-flutuante');
  var topoVisivel = true, finalVisivel = false;
  var topoFixo = document.getElementById('topo');
  function atualizaFlut() {
    flut.classList.toggle('mostra', !topoVisivel && !finalVisivel);
    // No computador, o topo fixo troca o menu pela frase de segurança depois que os botões do hero saem da tela
    topoFixo.classList.toggle('rolou', !topoVisivel);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { topoVisivel = es[0].isIntersecting; atualizaFlut(); }).observe(document.querySelector('.hero .acoes'));
    new IntersectionObserver(function (es) { finalVisivel = es[0].isIntersecting; atualizaFlut(); }).observe(document.querySelector('.final'));
  }
})();
