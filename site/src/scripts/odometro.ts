// Contador que gira: o número começa em 0 e cada algarismo rola como um contador de bomba de gasolina
// até parar no valor. Marcação: <b class="odo" data-valor="129">129</b>.
// O HTML já sai com o número escrito (é o que o Google e o leitor de tela leem); só com JS ele vira as fitas que giram.
// Com "reduzir movimento", o número fica parado.

const parado = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const VOLTAS = 2; // quantas voltas inteiras (0 a 9) cada algarismo dá antes de parar (a fita do CSS tem 3 voltas)

// Põe uma fita de algarismos (0 a 9, três vezes) por cima de cada algarismo, parada no 0.
// O algarismo de verdade continua no lugar, transparente: ele segura a largura certa
// (o título não muda de tamanho) e é o texto que o Google e o leitor de tela leem.
// A fita é desenhada pelo CSS (::before), então não vira texto na página.
export function prepara(el: HTMLElement) {
  if (parado || el.dataset.odo) return;
  el.dataset.odo = 'pronto';
  el.querySelectorAll<HTMLElement>('.odo-col').forEach((c) => c.remove());
  const valor = el.dataset.valor || el.textContent || '';
  el.textContent = '';
  [...valor].forEach((ch) => {
    // o que não é algarismo (R$, ponto, espaço) entra como texto simples, sem girar
    if (!/\d/.test(ch)) { el.appendChild(document.createTextNode(ch)); return; }
    const col = document.createElement('span');
    col.className = 'odo-col';
    col.textContent = ch;
    // janela do tamanho exato da linha do algarismo; dentro dela, a fita que rola
    const jan = document.createElement('span');
    jan.className = 'odo-jan';
    jan.setAttribute('aria-hidden', 'true');
    jan.innerHTML = '<span class="odo-fita"></span>';
    col.appendChild(jan);
    el.appendChild(col);
  });
}

// Faz girar até o valor. A coluna da direita gira por mais tempo, como num contador de verdade.
export function gira(el: HTMLElement) {
  if (el.dataset.odo !== 'pronto') return;
  el.dataset.odo = 'girou';
  const valor = el.dataset.valor || '';
  const cols = [...el.querySelectorAll<HTMLElement>('.odo-fita')];
  const digitos = [...valor].filter((c) => /\d/.test(c));
  let maior = 0;
  cols.forEach((f, i) => {
    const alvo = VOLTAS * 10 + Number(digitos[i]);
    // Cada algarismo da fita ocupa uma linha. A conta é feita em "em" (proporcional à fonte), e não em pixels,
    // para o número continuar no lugar se a tela mudar de tamanho depois do giro (a fonte do título muda com a tela).
    const cs = getComputedStyle(f);
    const linha = parseFloat(cs.lineHeight) / parseFloat(cs.fontSize) || 1;
    const dura = 1.1 + i * 0.35;
    maior = Math.max(maior, dura);
    f.style.transitionDuration = dura.toFixed(2) + 's';
    requestAnimationFrame(() => { f.style.transform = `translate(-50%, ${(-alvo * linha).toFixed(4)}em)`; });
  });
  // Acabou o giro: troca a fita pelo número de verdade (ver .odo[data-odo="fim"] no CSS).
  // Por tempo, e não por "transitionend", porque o celular às vezes não avisa o fim da animação.
  window.clearTimeout(Number(el.dataset.odoTimer));
  el.dataset.odoTimer = String(window.setTimeout(() => { if (el.dataset.odo === 'girou') el.dataset.odo = 'fim'; }, maior * 1000 + 150));
}

// Volta para o 0 sem animação, para poder girar de novo (o leque dos planos zera quando fecha).
export function zera(el: HTMLElement) {
  if (el.dataset.odo !== 'girou' && el.dataset.odo !== 'fim') return;
  window.clearTimeout(Number(el.dataset.odoTimer));
  el.dataset.odo = 'pronto';
  el.querySelectorAll<HTMLElement>('.odo-fita').forEach((f) => {
    f.style.transition = 'none';
    f.style.transform = 'translate(-50%, 0)';
    void f.offsetHeight; // aplica já, antes de devolver a animação
    f.style.transition = '';
  });
}

// Números com data-odo-auto giram sozinhos quando aparecem na tela (uma vez).
const autos = [...document.querySelectorAll<HTMLElement>('.odo[data-odo-auto]')];
if (autos.length && !parado && 'IntersectionObserver' in window) {
  autos.forEach(prepara);
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) { gira(e.target as HTMLElement); io.unobserve(e.target); } });
  }, { threshold: 0.6 });
  autos.forEach((el) => io.observe(el));
}
