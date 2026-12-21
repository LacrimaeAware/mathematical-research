import {examples} from './diagrams.mjs';
import {mast, footer, topicRow, notePage} from './layout.mjs';
import {readFile, writeFile, mkdir, cp, rm} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {marked} from 'marked';
import katex from 'katex';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = path.join(root, 'dist');
if(path.dirname(out) !== path.resolve(root) || path.basename(out) !== 'dist') throw new Error('Unexpected output directory');
const math = (text, displayMode) => katex.renderToString(text.trim(), {displayMode, throwOnError:true, strict:'error'});
const registryTool = process.env.RESEARCH_REGISTRY_TOOL;
if (registryTool) {
  if (!existsSync(registryTool)) throw new Error('Configured research register exporter was not found');
  execFileSync('python', [registryTool, '--export-public', path.join(root, 'site/research.json')], {stdio:'inherit'});
} else {
  console.log('Building from site/research.json.');
}
const research = JSON.parse(await readFile(path.join(root, 'site/research.json'), 'utf8'));
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
for (const [slug, entry] of Object.entries(research.entries)) {
  for (const [field, labels] of [['subjects', research.subjects], ['proof', research.proofStatuses]]) {
    if (!Array.isArray(entry[field]) || !entry[field].length || entry[field].some(key => !Object.hasOwn(labels, key))) {
      throw new Error(`Invalid ${field} classification for ${slug}`);
    }
  }
}
const renderTags = (entry, slug) => `<ul class="research-tags" aria-label="Subjects and proof status">${entry.subjects.map(key => `<li>${escapeHtml(research.subjects[key])}</li>`).join('')}${entry.proof.map(key => `<li class="proof-tag"><button type="button" data-proof-help aria-expanded="false" aria-describedby="scope-${slug}-${key}">${escapeHtml(research.proofStatuses[key])} <span aria-hidden="true">ⓘ</span></button><span class="scope-tooltip" id="scope-${slug}-${key}" role="tooltip" hidden>${escapeHtml(entry.scope)}</span></li>`).join('')}</ul>`;
const filterRow = (key, title, labels, field) => {
  const available = new Set(Object.values(research.entries).flatMap(entry => entry[field]));
  const choices = [['all', 'All'], ...Object.entries(labels).filter(([value]) => available.has(value))];
  const descriptions = key === 'proof' ? research.proofDescriptions : {};
  return `<div class="filter-row" role="group" aria-labelledby="${key}-filter-label" data-filter-group="${key}"><span id="${key}-filter-label" class="filter-label">${title}</span><div class="filter-options">${choices.map(([value, label]) => `<button type="button" data-value="${value}" aria-pressed="${value === 'all'}" aria-controls="research-list"${descriptions[value] ? ` title="${escapeHtml(descriptions[value])}"` : ''}>${escapeHtml(label)}</button>`).join('')}</div></div>`;
};
const filters = `<div class="research-filters" data-research-filters hidden>${filterRow('subject', 'Subject', research.subjects, 'subjects')}</div>`;
marked.use({extensions:[
  {name:'displayMath',level:'block',start:src=>src.indexOf('$$'),tokenizer(src){const m=/^\$\$\s*\n?([\s\S]+?)\n?\$\$(?:\n|$)/.exec(src);if(m)return{type:'displayMath',raw:m[0],text:m[1]};},renderer:token=>math(token.text,true)},
  {name:'inlineMath',level:'inline',start:src=>src.indexOf('$'),tokenizer(src){const m=/^\$([^$\n]+)\$/.exec(src);if(m)return{type:'inlineMath',raw:m[0],text:m[1]};},renderer:token=>math(token.text,false)}
]});
// Clear generated output before writing the current pages and downloads.
await rm(out,{recursive:true,force:true});
await mkdir(path.join(out,'notes'),{recursive:true});
let index=await readFile(path.join(root,'site/index.html'),'utf8');
const found = new Set();
index=index.replace(/<article\b[^>]*data-research="([^"]+)"[^>]*>[\s\S]*?<\/h3>/g, (card, slug) => {
  const entry = research.entries[slug];
  if (!entry || found.has(slug)) throw new Error(`Missing or duplicate research entry: ${slug}`);
  found.add(slug);
  return card.replace('>', ` data-subject="${entry.subjects.join(' ')}">`) + renderTags(entry, slug);
});
if(found.size !== Object.keys(research.entries).length) throw new Error('Research metadata and cards do not match');
// Use the register's order for both the homepage and research index.
const cards = new Map([...index.matchAll(/<article\b[^>]*data-research="([^"]+)"[^>]*>[\s\S]*?<\/article>/g)].map(match => [match[1], match[0]]));
const orderedCards = Object.keys(research.entries).map((slug, i) => topicRow(cards.get(slug),slug,i)).join('\n');
index=index.replace(/(<section class="research-grid"[^>]*>)[\s\S]*?(<\/section>)/, `$1\n${orderedCards}\n$2`);
index=index.replace('<!-- mast -->',mast())
  .replace('<!-- footer -->',footer())
  .replace('<!-- worked-examples -->',examples())
  .replace('<!-- research-filters -->',filters)
  .replace('<!-- research-count -->',`${found.size} research topics`)
  .replace(/data-math="([^"]*)"><\/(strong|span)>/g,(_,tex,tag)=>`>${math(tex,false)}</${tag}>`);
await writeFile(path.join(out,'index.html'),index);
await cp(path.join(root,'site/style.css'),path.join(out,'style.css'));
await cp(path.join(root,'site/pascal.js'),path.join(out,'pascal.js'));
await cp(path.join(root,'site/filters.js'),path.join(out,'filters.js'));
await cp(path.join(root,'site/proof-tags.js'),path.join(out,'proof-tags.js'));
await mkdir(path.join(out,'workflow'),{recursive:true});
for (const file of ['README.md']) {
  await cp(path.join(root,'site/workflow',file),path.join(out,'workflow',file));
}
await mkdir(path.join(out,'vendor'),{recursive:true});
await cp(path.join(root,'node_modules/katex/dist/katex.min.css'),path.join(out,'vendor/katex.min.css'));
await cp(path.join(root,'node_modules/katex/dist/fonts'),path.join(out,'vendor/fonts'),{recursive:true});
await cp(path.join(root,'node_modules/katex/LICENSE'),path.join(out,'vendor/KATEX-LICENSE.txt'));
await cp(path.join(root,'site/operator-order.js'),path.join(out,'operator-order.js'));
await cp(path.join(root,'scripts/check_examples.py'),path.join(out,'check_examples.py'));
const demos = new Map([['operator-order', 'operator-demo'], ['operator-rank', 'operator-rank'], ['hidden-stages', 'hidden-stages']]);
await cp(path.join(root,'site/experiments.css'),path.join(out,'experiments.css'));
for (const slug of ['operator-rank','hidden-stages']) {
  await cp(path.join(root,'site',slug+'.js'),path.join(out,slug+'.js'));
}
const supportingPages = ['methods','research-workflow','limits-of-evidence','noisy-boundary-recovery','operator-order','operator-rank','factorial-products'];
for(const slug of [...Object.keys(research.entries),...supportingPages]){
  let source=(await readFile(path.join(root,'site/summaries',`${slug}.md`),'utf8')).replace(/\r\n?/g,'\n');
  source=source.replace(/<!-- proof-scope:([\w-]+) -->[\s\S]*?<!-- \/proof-scope -->/g, (_, key) => `<!-- proof-scope:${key} -->\n${research.entries[key].scope}\n<!-- /proof-scope -->`);
  await writeFile(path.join(root,'site/summaries',`${slug}.md`),source);
  const title=source.split('\n')[0].replace(/^# /,'').trim();
  let body=marked.parse(source).replace(/<table>/g,'<div class="table-scroll" tabindex="0" role="region" aria-label="Scrollable data table"><table>').replace(/<\/table>/g,'</table></div>');
  body=body.replaceAll('href="../../scripts/check_examples.py"','href="../check_examples.py"');
  const tags = research.entries[slug] ? renderTags(research.entries[slug],slug) : '';
  body=body.replace(/href="([\w-]+)\.md(?=["#])/g, (match, target) => Object.hasOwn(research.entries,target) || supportingPages.includes(target) ? `href="${target}.html` : match);
  const demo=demos.has(slug) ? await readFile(path.join(root,'site',demos.get(slug)+'.html'),'utf8') : '';
  await writeFile(path.join(out,'notes',`${slug}.html`),notePage({
    slug, title: escapeHtml(title), body, demo, tags
  }));
}
const rows=await Promise.all(Object.entries(research.entries).map(async ([slug,entry])=>{
    const title=(await readFile(path.join(root,'site/summaries',`${slug}.md`),'utf8')).split('\n')[0].replace(/^# /,'').trim();
    return `| [${title}](https://lacrimaeaware.github.io/mathematical-research/notes/${slug}.html) | ${entry.brief} | ${entry.proof.map(key=>research.proofStatuses[key]).join(' · ')} |`;
}));
await writeFile(path.join(root,'RESEARCH.md'), `# Research index\n\n[Browse the visual portfolio](https://lacrimaeaware.github.io/mathematical-research/) · [Repository overview](README.md)\n\nWorked examples · [Operator composition and rank](https://lacrimaeaware.github.io/mathematical-research/notes/operator-rank.html) · [Bit flips and order](https://lacrimaeaware.github.io/mathematical-research/notes/operator-order.html) · [Waiting times](https://lacrimaeaware.github.io/mathematical-research/notes/hidden-stages.html) · [Factorial products](https://lacrimaeaware.github.io/mathematical-research/notes/factorial-products.html)\n\n| Research | Result or question | Proof status |\n|---|---|---|\n${rows.join('\n')}\n\n[Methods and AI assistance](https://lacrimaeaware.github.io/mathematical-research/notes/methods.html)\n`);
await writeFile(path.join(out,'.nojekyll'),'');
console.log(`Built the overview and ${Object.keys(research.entries).length + supportingPages.length} notes in dist/.`);

