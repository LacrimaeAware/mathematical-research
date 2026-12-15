// The endpoints 10 and 01 always remain. The low bit keeps 00 and the
// high bit keeps 11. Reversal swaps which first flip uses each intermediate.
const id = name => document.getElementById(name);
const board = id('board');
let mask = 1;
let reverse = false;

function routeIcon(bits, flag, y) {
  const kept = bits & flag;
  const colour = kept ? '#00796f' : '#bd5639';
  return `<path d="M14 47 L77 ${y} 140 47" stroke="${colour}" stroke-width="2.6" ${kept?'':'stroke-dasharray="4 5"'} fill="none"/>
    <circle cx="77" cy="${y}" r="6" fill="${kept ? colour : '#fff'}" stroke="${colour}" stroke-width="2"/>`;
}
const options = [0,1,2,3].map(bits => {
  const button = document.createElement('button');
  button.type = 'button';
  button.innerHTML = `<svg viewBox="0 0 154 94" aria-hidden="true">
    ${routeIcon(bits,1,15)}${routeIcon(bits,2,79)}
    <circle cx="14" cy="47" r="6" fill="#112c3b"/><circle cx="140" cy="47" r="6" fill="#112c3b"/>
    </svg><b>${['Neither','Only <code>00</code>','Only <code>11</code>','Both'][bits]}</b>
    <small>${['No route','One route','One route','Two routes'][bits]}</small>`;
  button.addEventListener('click',() => {
    mask = bits;
    draw();
    const box = id('verdict').getBoundingClientRect();
    if (box.top < 0 || box.bottom > innerHeight) board.scrollIntoView({block:'center'});
  });
  id('options').append(button);
  return button;
});

// A single pulse crosses each retained path, stopping at excluded nodes.
// Only changes from user input or the initial page load retrigger it.
function tracePaths() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const path of board.querySelectorAll('.edge')) {
    const second = path.classList.contains('second');
    if (second && path.closest('.off')) continue;
    const pulse = document.createElementNS('http://www.w3.org/2000/svg','circle');
    pulse.setAttribute('r','6');
    pulse.setAttribute('fill',path.closest('.off') ? '#ffac87' : '#fff');
    const from = path.getPointAtLength(0);
    const to = path.getPointAtLength(path.getTotalLength());
    path.parentElement.append(pulse);
    const animation = pulse.animate([
      { transform:`translate(${from.x}px,${from.y}px)` },
      { transform:`translate(${to.x}px,${to.y}px)` }
    ], {duration:520,delay:second ? 625 : 65,easing:'ease-in-out'});
    animation.onfinish = () => pulse.remove();
  }
}

function draw() {
  board.querySelectorAll('.diagram svg circle').forEach(pulse => pulse.remove());
  const start = reverse ? '01' : '10';
  const end = reverse ? '10' : '01';
  id('a').textContent = id('s0').textContent = start;
  id('b').textContent = id('s1').textContent = end;
  ['zero','ones'].forEach((name,i) => {
    const kept = Boolean(mask & (i+1));
    const button = id(name);
    button.setAttribute('aria-pressed',String(kept));
    button.querySelector('small').textContent = kept ? 'Kept' : 'Excluded';
    id(i===0?'upper':'lower').classList.toggle('off',!kept);
    id('name'+i).textContent = (Boolean(i)===reverse ? 'Left' : 'Right') + ' first';
  });
  const order = id(mask===1?'name0':'name1').textContent;
  id('verdict').textContent = mask===3 ? 'Both orders work' : mask===0 ? 'Both paths stop' : order + ' only';
  const via = mask===3 ? '00 or 11' : mask===1 ? '00' : '11';
  id('trace').textContent = mask===0 ? `No route to ${end}` : `${start} → ${via} → ${end}`;
  const states = mask===3 ? 4 : mask===0 ? 2 : 3;
  id('total').textContent = `${states} states · Rank ${states===3?2:0}`;
  options.forEach((button,i) => button.setAttribute('aria-pressed',String(i===mask)));
  tracePaths();
}

id('zero').onclick = () => { mask ^= 1; draw(); };
id('ones').onclick = () => { mask ^= 2; draw(); };
id('reverse').onclick = () => { reverse = !reverse; draw(); };
id('reset').onclick = () => { mask = 1; reverse = false; draw(); };
board.hidden = id('cases').hidden = document.querySelector('a[href="#cases"]').hidden = false;
draw();
