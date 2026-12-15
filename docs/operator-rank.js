// Rows and columns are the two remainders. Each interval is short
// enough that its marks occupy distinct rows and distinct columns.
(() => {
  const byId = id => document.getElementById(id);
  const lab = byId('rank-lab');
  const graph = byId('matrix');
  const rank = byId('rank');
  const cases = [
    {rows:5, cols:7, start:0, count:5, initial:2},
    {rows:7, cols:11, start:13, count:6, initial:3},
    {rows:8, cols:9, start:69, count:7, initial:5},
    {rows:101, cols:103, start:10000, count:100, initial:10},
  ];
  const buttons = [...lab.querySelectorAll('[data-grid]')];
  let active;
  let marks;

  function draw() {
    const {rows,cols,count,start} = active;
    const large = count === 100;
    const pitch = 281/cols;
    const x = j => 28 + (j + .5) * pitch;
    const y = i => 14 + (281 - rows*pitch)/2 + (i + .5)*pitch;
    const label = (x,y,s) => '<text x="'+x+'" y="'+y+'">'+s+'</text>';
    const points = [];
    const lines = [];
    const tick = large ? 20 : 1;
    for (let j=0;j<cols;j+=tick) {
      lines.push(label(x(j),y(0) - pitch/2 - 12,j));
      if (large) lines.push('<path d="M'+x(j)+' '+y(0)+'V'+y(rows-1)+'"/>');
    }
    for (let i=0;i<rows;i+=tick) {
      lines.push(label(13,y(i),i));
      if (large) lines.push('<path d="M'+x(0)+' '+y(i)+'H'+x(cols-1)+'"/>');
      else for (let j=0;j<cols;j++) lines.push('<circle r="2.5" cx="'+x(j)+'" cy="'+y(i)+'"/>');
    }
    for (let k=0;k<count;k++) {
      const n = start+k;
      const i=n%rows, j=n%cols;
      const mark = large ? '<rect x="-1.25" y="-1.25" width="2.5" height="2.5"/>' :
        '<circle r="'+pitch*.39+'"/>'+label(0,0,n);
      points.push('<g class="mark" style="--t:'+(k*560/count)+'ms" transform="translate('+x(j)+' '+y(i)+')"><title>'+n+' at row '+i+', column '+j+'</title>'+mark+'</g>');
    }
    graph.setAttribute('viewBox',large?'0 -10 320 320':'0 0 320 320');
    graph.classList.toggle('large',large);
    graph.classList.toggle('simple',cols===7);
    graph.innerHTML='<g class="axis">'+lines.join('')+'</g>'+points.join('');
    marks=[...graph.querySelectorAll('.mark')];
    byId('interval').textContent='Integers '+start.toLocaleString('en-US')+'–'+(start+count-1).toLocaleString('en-US');
    byId('places').textContent=count+' distinct rows and columns';
    rank.max=count;
    rank.value=active.initial;
    byId('limit').textContent=count;
    update();
  }

  function update() {
    const r=rank.valueAsNumber;
    const {count,rows,cols,start} = active;
    const remainder=count-r;
    const percent=(remainder/count).toLocaleString('en-US',{style:'percent',maximumFractionDigits:1});
    marks.forEach((mark,k)=>mark.classList.toggle('retained',k<r));
    byId('current-rank').textContent=r;
    byId('kept').textContent=r;
    byId('lost').textContent=remainder;
    byId('error').textContent=percent;
    rank.setAttribute('aria-valuetext','Rank '+r+' of '+count);
    graph.setAttribute('aria-label','Grid of remainders modulo '+rows+' and '+cols+'. Integers '+start+' through '+(start+count-1)+' each occupy a different row and column.');
    byId('rank-result').textContent='Keeping '+r+' of '+count+' marks leaves '+percent+' relative squared error.';
  }

  function choose(button) {
    for (const b of buttons) b.setAttribute('aria-pressed',b===button);
    active=cases[Number(button.dataset.grid)];
    draw();
  }

  for (const b of buttons) b.addEventListener('click',()=>choose(b));
  rank.addEventListener('input',update);
  choose(location.hash==='#the-100-mark-experiment' || location.hash==='#rank-lab' ? buttons[3] : buttons[0]);
  lab.hidden=false;
})();
