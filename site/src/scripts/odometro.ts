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
    const col = document.createElement('span');
    col.textContent = ch;
    if (/\d/.test(ch)) {
      col.className = 'odo-col';
      // janela do tamanho exato da linha do algarismo; dentro dela, a fita que rola
      const jan = document.createElement('span');
      jan.className = 'odo-jan';
      jan.setAttribute('aria-hidden', 'true');
      jan.innerHTML = '<span class="odo-fita"></span>';
      col.appendChild(jan);
    }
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
  cols.forEach((f, i) => {
    const alvo = VOLTAS * 10 + Number(digitos[i]);
    const linha = (f.parentElement as HTMLElement).offsetHeight; // cada algarismo da fita ocupa uma linha
    f.style.transitionDuration = (1.1 + i * 0.35).toFixed(2) + 's';
    requestAnimationFrame(() => { f.style.transform = `translate(-50%, ${-alvo * linha}px)`; });
  });
}

// Volta para o 0 sem animação, para poder girar de novo (o leque dos planos zera quando fecha).
export function zera(el: HTMLElement) {
  if (el.dataset.odo !== 'girou') return;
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
