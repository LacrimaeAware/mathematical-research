import {diagram} from './diagrams.mjs';
// Shared page structure. Navigation is static, including section links in notes.
const repo = 'https://github.com/LacrimaeAware/mathematical-research';
const mark = '<svg viewBox="0 0 38 34" aria-hidden="true" fill="#59dbc8"><circle cx="19" cy="5" r="4"/><circle cx="12" cy="17" r="4"/><circle cx="26" cy="17" r="4"/><circle cx="5" cy="29" r="4"/><circle cx="19" cy="29" r="4" fill="#ffa46d"/><circle cx="33" cy="29" r="4"/></svg>';

export function mast(note = false) {
  const base = note ? '../' : '';
  return `<header class="mast"><div class="frame">
    <a class="identity" href="${base}index.html">${mark}<span>Mathematical investigations</span></a>
    <nav aria-label="Main">
      <a href="${base}index.html#research">Index</a>
      <a href="${base}notes/methods.html">Methods</a>
      <a href="${repo}">GitHub <span aria-hidden="true">↗</span></a>
    </nav>
  </div></header>`;
}

export function footer(note = false, slug = '') {
  const base = note ? '../' : '';
  return `<footer class="frame"><a href="https://github.com/LacrimaeAware">LacrimaeAware</a>
${slug==='methods' ? '' : `<a href="${base}notes/methods.html#ai-assistance">AI assistance</a>`}
    <a href="${repo}/blob/main/scripts/check_examples.py">Python checks ↗</a></footer>`;
}

// Static first frame, coloured by remainder mod 3. All 27 rows are exact integers.
function triangle() {
  const rows = [];
  for (let n = 0; n < 27; n++) {
    let value = 1;
    let row = '';
    for (let k = 0; k <= n; k++) {
      const x = 260 + (2*k - n)*9.5;
      row += `<circle cx="${x}" cy="${n*14.5+11}" r="6.45" data-value="${value}" data-r="${value % 3}"${k===7?' class="seventh"':''}/>`;
      value = value * (n - k) / (k + 1);
    }
    rows.push(`<g style="--row:${n}">${row}</g>`);
  }
  return `<figure class="triangle" id="pascal">
    <figcaption>
      <div class="moduli" role="group" aria-label="Divisor" hidden><span>Modulo</span>
      ${[2,3,5,9].map(n=>`<button type="button" data-mod="${n}" aria-pressed="${n===3}">${n}</button>`).join('')}</div>
    </figcaption>
    <svg class="pascal-plot" viewBox="0 0 520 400" role="img" aria-labelledby="triangle-name triangle-desc">
      <title id="triangle-name">Remainders in the first 27 rows of Pascal’s triangle</title>
      <desc id="triangle-desc">Each dot represents an entry reduced modulo 3. Column 7 contains all three possible remainders.</desc>
      ${rows.join('\n')}
    </svg>
    <div class="legend" aria-label="Remainder key"><span>Remainder</span>
      ${Array.from({length:9},(_,k)=>`<span data-r="${k}"${k>2?' hidden':''}>${k}</span>`).join('')}
    </div>
    <div class="column-readout"><button type="button" id="column" aria-pressed="false" hidden>Trace column 7</button>
      <output id="residues">Column 7 shows 3 of 3</output>
    </div>
  </figure>`;
}

// The original result illustrations and scope labels stay available in the directory.
export function topicRow(card, slug, i) {
  const heading = card.match(/<h3>([\s\S]*?)<\/h3>/)?.[1];
  const tags = card.match(/<ul class="research-tags"[\s\S]*?<\/ul>/)?.[0];
  const preview = card.slice(card.indexOf('</ul>')+5,card.indexOf('</article>'));
  if (!heading || !tags || !preview.includes(`notes/${slug}.html`)) throw Error('Incomplete entry: '+slug);
  const body = preview.replace(/<div class="card-bottom">.*?<\/div>/,'');
  const attributes = slug==='binomial-residues' ? ' id="pascal"' : '';
  return `${card.slice(0,card.indexOf('>'))}${attributes}>
    <span class="counter">${String(i+1).padStart(2,'0')}</span>
    <h3><a href="notes/${slug}.html">${heading}</a></h3>
    ${tags}
    <details><summary>Preview<span class="sr-only"> for ${heading}</span></summary>
    <div class="preview">${body}</div></details>
  </article>`;
}

function sectionLinks(html) {
  const links = [];
  const updated = html.replace(/<h2(?: id="([^"]+)")?>(.*?)<\/h2>/g, (all, anchor, title) => {
    const id = anchor || title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-+$/,'');
    if (!id || links.some(link => link.id === id)) throw Error('Invalid section: '+title);
    links.push({id,title});
    return `<h2 id="${id}">${title}</h2>`;
  });
  const nav = `<details class="contents" open><summary>In this note</summary><nav aria-label="In this note">
    ${links.map(({id,title}) => `<a href="#${id}">${title}</a>`).join('\n')}
    <a class="to-top" href="#content">Back to top ↑</a></nav></details>`;
  return `<div class="reading">${nav}<article class="prose">${updated}</article></div>`;
}

export function notePage({slug, title, body, demo, tags}) {
  const pascal = slug==='binomial-residues';
  const operator = slug==='operator-order';
  const raw = body.replace(/^<h1>.*?<\/h1>\s*/, '');
  let lead, note;
  if (operator) {
    if (!raw.includes('<!-- operator-demo -->')) throw Error('Missing operator slot');
    lead = demo;
    note = sectionLinks('<h2 id="proof">Why three corners?</h2>\n' + raw.replace('<!-- operator-demo -->',''));
  } else {
    const first = raw.match(/^<p>[\s\S]*?<\/p>/)?.[0] || '';
    const drawing = pascal ? triangle() : diagram(slug);
    lead = demo ? demo.replace('<!-- title -->',title)
                      .replace('<!-- tags -->',tags)
                      .replace('<!-- intro -->',first.replace('<p>','<p class="intro">'))
                : `<header class="note-lead${drawing?' illustrated':''}${pascal?' binomial':''}"><div class="argument"><h1>${title}</h1>${tags}${first}</div>${drawing}</header>`;
    note = sectionLinks(raw.slice(first.length));
  }
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · Mathematical investigations</title>
<link rel="stylesheet" href="../style.css">
<link rel="stylesheet" href="../vendor/katex.min.css">
<script src="../proof-tags.js" defer></script>
${pascal ? '<script src="../pascal.js" defer></script>' : ''}
${demo ? (operator ? '' : '<link rel="stylesheet" href="../experiments.css">\n') + `<script src="../${slug}.js" defer></script>` : ''}
</head><body>
<a class="skip" href="#content">Skip to the study</a>
${mast(true)}
<main class="frame note" id="content">${lead}
${note}</main>
${footer(true, slug)}
</body></html>\n`;
}
