// Each circle holds the original binomial coefficient, so changing the divisor
// never accumulates rounding errors. Column 7 starts in row 7.
const chart = document.querySelector('#pascal');
const plot = chart.querySelector('.pascal-plot');
const modulusButtons = chart.querySelector('.moduli');
const column = chart.querySelector('#column');

function render(modulus) {
  const seen = new Set();
  for (const dot of plot.querySelectorAll('circle')) {
    const r = Number(dot.dataset.value) % modulus;
    dot.dataset.r = r;
    if (dot.classList.contains('seventh')) seen.add(r);
  }
  const residues = [...seen].sort((a,b) => a-b).join(', ');
  const text = `Column 7 contains ${residues} in the first 27 rows.`;
  plot.querySelector('desc').textContent = `Each dot gives the remainder modulo ${modulus}. ${text}`;
  for (const item of chart.querySelectorAll('.legend [data-r]')) {
    item.hidden = Number(item.dataset.r) >= modulus;
    item.classList.toggle('absent', !seen.has(Number(item.dataset.r)));
  }
  for (const button of modulusButtons.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(Number(button.dataset.mod) === modulus));
  }
  chart.querySelector('#residues').textContent = `Column 7 shows ${seen.size} of ${modulus}`;
  column.title = text;
}

modulusButtons.addEventListener('click', event => {
  const button = event.target.closest('[data-mod]');
  if (button) render(Number(button.dataset.mod));
});
column.addEventListener('click', () => {
  const tracing = chart.classList.toggle('tracing');
  column.setAttribute('aria-pressed',String(tracing));
  column.textContent = tracing ? 'Show all columns' : 'Trace column 7';
});
render(3);
modulusButtons.hidden = column.hidden = false;
