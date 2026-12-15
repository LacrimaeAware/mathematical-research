// Build the diagrams as small, static SVGs so each argument still has a
// visual example when scripts, animation or external resources are disabled.
const teal = '#007568', ink = '#10394a', amber = '#b94a1c', light = '#c2deda';
const onDark = '#75f4c2', contrast = '#ffac87';
const series = (n, f) => Array.from({length:n}, (_,i)=>f(i)).join('');
const xy = n => +n.toFixed(2);
const dot = (x,y,r,fill,extra='') => '<circle cx="'+xy(x)+'" cy="'+xy(y)+'" r="'+r+'" fill="'+fill+'" '+extra+'/>';
const path = (d,stroke=ink,width=2,fill='none',extra='') =>
  '<path d="'+d+'" stroke="'+stroke+'" stroke-width="'+width+'" fill="'+fill+'" stroke-linejoin="round" stroke-linecap="round" '+extra+'/>';
const txt = (x,y,value,fill=ink,size=16) => '<text x="'+xy(x)+'" y="'+xy(y)+'" fill="'+fill+'" text-anchor="middle" font-size="'+size+'">'+value+'</text>';
const curve = (n,fn) => Array.from({length:n+1},(_,i)=>(i?'L':'M')+fn(i/n).map(xy).join(' ')).join('');
const tracer = 'pathLength="1" class="trace"';
const ring = (k,n,r,center=165) => [center + r*Math.sin(k*2*Math.PI/n),98-r*Math.cos(k*2*Math.PI/n)];

function routes() {
  const node=(x,y,id,color) => dot(x,y,21,color)+txt(x,y+6,id,ink,17);
  return path('M40 97L165 165L290 97',contrast,2.5,'none','stroke-dasharray="5 7"')+
    path('M40 97L165 29L290 97',onDark,3.5,'none',tracer)+
    node(40,97,'10','white')+node(165,29,'00',onDark)+node(290,97,'01','white')+
    dot(165,165,21,ink,'stroke="'+contrast+'" stroke-dasharray="4 3" stroke-width="2"')+
    txt(165,171,'11',contrast,17)+path('M134 142l-9 9m0 -9l9 9',contrast,3);
}

function marks() {
  return series(5,row=>series(7,col=>{
    const x=51+38*col, y=24+37*row;
    if (row!==col) return dot(x,y,2.9,'#6f919b');
    if (row<2) return dot(x,y,13,onDark)+txt(x,y+5,row,ink,15);
    return dot(x,y,12,ink,'stroke="'+contrast+'" stroke-width="2"')+txt(x,y+5,row,contrast,15);
  }));
}

function waiting() {
  // Each stage rate is increased by one. At t=ln(2), the completion
  // probabilities are 3/4 and 11/16, as in the full study.
  const cdf=(t,mixture)=>1-Math.exp(-2*t)*(mixture?1.5-.5*Math.exp(-t):1);
  const chart=(t,m)=>[24+t*141,173-151*cdf(t,m)];
  const point=m=>chart(Math.log(2),m);
  return path('M24 22V173H306M24 97.5H306M24 22H306','#547989',1)+
    path('M'+xy(point(false)[0])+' 22V173','#bad5de',1,'none','stroke-dasharray="3 5"')+
    [false,true].map((m,i)=>{
      const color=i?contrast:onDark;
      return path(curve(70,t=>chart(2*t,m)),color,3,'none',tracer)+dot(...point(m),4.4,color)+
        txt(i?173:79,i?87:43,i?'68.75%':'75%',color);
    }).join('');
}

function factorial() {
  const p=23, fact=n=>{
    let product=1;
    for(let i=1;i<=n;i++) if((p-1)%i && (p+1)%i) product=product*i%p;
    return product;
  };
  let graph=path('M26 51H304M26 151H304','#638592',1);
  return graph+series(5,i=>{
    const a=11-i,b=11+i,x=41+62*i,r=fact(a)*fact(b)%p;
    const color=r===1||r===p-1?onDark:contrast;
    const y=151-100*r/(p-1);
    return path('M'+x+' 151V'+y,color,3,'none',tracer)+dot(x,y,6,color)+txt(x,y-13,r,color,17)+txt(x,177,a+'+'+b,'white',14);
  });
}

export function examples() {
  const studies=[
    ['operator-order','When does the order of two flips matter?',routes(),'Removing 11 blocks the lower route.'],
    ['operator-rank','Can a short interval have high rank?',marks(),'A rank-two approximation keeps two of five marks.'],
    ['hidden-stages','What can a second observation reveal?',waiting(),'Speeding up each stage separates the two completion curves.'],
    ['factorial-products','When does a factorial congruence break?',factorial(),'After deleting factors, the split 7 + 15 breaks the pattern modulo 23.']
  ];
  const rows=studies.map(([id,title,svg,caption])=>
    '<a href="notes/'+id+'.html"><span class="sample-name">'+title+'</span>'+
    '<span class="sample-art" aria-hidden="true"><svg viewBox="0 0 330 196">'+svg+'</svg><span>'+caption+'</span></span></a>');
  return '<section id="workflow" class="home-lead"><h1>Worked <em>examples</em></h1><nav class="examples" aria-label="Worked examples">'+rows.join('\n')+'</nav></section>';
}

// Illustrations for the notes use the same calculation as the text or a
// deliberately small instance with its inputs identified in the caption.
function wheel(n,select) {
  return series(n,i=>{
    const [x,y]=ring(i,n,77);
    const next=ring((i+1)%n,n,77);
    return path('M'+xy(x)+' '+xy(y)+'L'+next.map(xy).join(' '),light,2);
  })+series(n,i=>{
    const [x,y]=ring(i,n,77);
    return dot(x,y,15,select(i)?teal:'#e1eeec')+txt(x,y+5,i,select(i)?'white':ink,15);
  });
}

function sieve() {
  return series(30,i=>{
    const survives=[2,3,5].every(p=>i%p&&(i+2)%p);
    const x=33+(i%10)*29,y=45+52*Math.floor(i/10);
    return dot(x,y,13,survives?teal:'#e5eeef')+txt(x,y+5,i,survives?'white':ink,14);
  });
}

function membership() {
  return series(4,k=>{
    const n=k+1, y=33+42*k;
    const reached=new Set();
    for(let a=0;a<=n;a++) for(let b=0;a+b<=n;b++) reached.add(a+4*b);
    return txt(28,y+5,'k = '+n)+series(4*n+1,i=>dot(65+15*i,y,5.6,reached.has(i)?teal:'#d7e2e6'));
  });
}

function overlap() {
  return series(2,j=>series(100,i=>{
    const x=18+162*j+(i%10)*14,y=22+14*Math.floor(i/10);
    const a=i<10, b=j?(i>=10&&i<20):(i%10===0);
    return dot(x,y,5.7,a&&b?ink:a?teal:b?'#dd723d':'#cddadd');
  })+txt(81+j*162,181,j?'No overlap':'One in common'));
}

function packing() {
  const N=5940;
  const rows=[[N],[66,75,81,88],[55,75,81,81,88,88]];
  return rows.map((row,j)=>{
    if(row.reduce((a,b)=>a*b,1)!==N**(j+1))throw Error('Unexpected product');
    const y=44+53*j;
    return txt(27,y+6,['N','N²','N³'][j],ink,19)+(j===0?
      txt(166,y+5,'No pair of factors ≤ 88',amber):
      row.map((n,i)=>dot(65+44*i,y,18,teal)+txt(65+44*i,y+5,n,'white')).join(''));
  }).join('');
}

function triangleProduct() {
  const triples=[[2,5,6],[3,4,5]];
  return triples.map((set,j)=>{
    const y=52+94*j;
    return set.map((n,i)=>dot(38+i*72,y,20,j?teal:ink)+txt(38+i*72,y+6,n,'white',17)+
      txt(74+i*72,y+6,i<2?'×':'=',ink,22)).join('')+txt(262,y+10,set.reduce((a,b)=>a*b,1),amber,30);
  }).join('');
}

function primes() {
  const numbers=[3,5,7,11,13,17,19,23],at=p=>25+(p-3)*14;
  return path('M25 106H305',light,2)+numbers.map((p,i)=>{
    const q=numbers[i+1];
    return dot(at(p),106,5.5,ink)+txt(at(p),131,p)+(!q?'':path('M'+at(p)+' 92H'+at(q),teal,2)+
      txt((at(p)+at(q))/2,79,q-p,q-p===2?teal:amber,17));
  }).join('');
}

function gaussian() {
  const y=x=>167-135*Math.exp(-x*x/2);
  const x=t=>165+48*t;
  return path('M13 167H317',light)+[-1,1].map(s=>{
    const a=s*1.32477,b=s;
    const p=curve(21,t=>[x(a+t*(b-a)),y(a+t*(b-a))]);
    return path(p+'V167H'+xy(x(a))+'Z','none',0,'#f5ceae')+
      path('M'+x(b)+' 167V'+xy(y(b)),teal,2)+txt(x(b),188,s)+
      path('M'+xy(x(a))+' 167V'+xy(y(a)),amber,2,'none','stroke-dasharray="3 4"');
  }).join('')+path(curve(90,t=>[x(6*t-3),y(6*t-3)]),ink,2.7,'none',tracer);
}

function wedge() {
  const x=165+82*Math.cos(Math.PI/6),y=98-82*Math.sin(Math.PI/6);
  return dot(165,98,82,'#e4f1ee')+
    [0,180].map(a=>'<g transform="rotate('+a+' 165 98)">'+path('M165 98H247A82 82 0 0 0 '+xy(x)+' '+y+'Z','none',0,'#f0ab7f')+'</g>').join('')+
    path('M63 98H267M76 149.39L254 46.61',ink,2)+txt(222,88,'α',ink,18);
}

function classNoise() {
  return path('M52 17H278V179H52Z','none',0,'#e3f4ef')+path('M52 17H165V98H52ZM165 98H278V179H165Z','none',0,'#fae2d2')+
    path('M165 17V179M52 98H278',ink,1.5)+series(48,i=>{
      const col=i%8,row=Math.floor(i/8),flip=[6,16,21,39].includes(i);
      const agrees=(col<4)===(row<3);
      return dot(67+28*col,30+27*row,6.5,agrees!==flip?amber:teal,flip?'stroke="#142e3d" stroke-width="2"':'');
    });
}

function slices() {
  return series(3,k=>{
    const x=22+91*k,y=72-k*22;
    return path('M'+x+' '+y+'h102v102h-102Z',ink,1.5,'white')+
      series(16,i=>dot(x+15+i%4*24,y+15+24*Math.floor(i/4),6.5,(i+k*2)%5===0?amber:i%3===k?teal:light));
  });
}

const pictures={
  'convolution-stability':[()=>wheel(12,i=>i%2===0),'Adding two even hours always lands on another even hour.'],
  'finite-symmetry':[()=>wheel(7,i=>[0,2,4,6].includes(i)),'Four selected vertices. The edge from 6 to 0 joins two of them.'],
  'prime-patterns':[sieve,'Only 11, 17 and 29 survive the sieve modulo 30.'],
  'multiplication-tables':[membership,'Reachable exponents of 2 for products of 1, 2 and 16. Gray marks the gaps.'],
  'limits-of-evidence':[overlap,'Each event still covers ten of the hundred points.'],
  'factor-packing':[packing,'The square and cube of 5,940 fit the factor limit.'],
  'factorial-products':[factorial,'The reduced products for five consecutive splits of 22.'],
  'distinct-products':[triangleProduct,'Two different triples can give the same product.'],
  'recurring-prime-gaps':[primes,'Distances between consecutive primes, from 3 through 23.'],
  'geometry-recovery':[gaussian,'The shaded regions show where the two predictions differ.'],
  'matching-stability':[wedge,'The shaded wedges are where the two tests disagree.'],
  'noisy-boundary-recovery':[classNoise,'Each outlined point has a flipped label in this example.'],
  'arithmetic-tensors':[slices,'Fixing one index at a time turns a three-index array into a stack of matrices.']
};
export function diagram(slug) {
  const entry=pictures[slug];
  if (!entry) return '';
  const [paint,caption]=entry;
  return '<figure class="study-drawing'+(slug==='factorial-products'?' dark-drawing':'')+'"><svg viewBox="0 0 330 196" aria-hidden="true">'+paint()+'</svg><figcaption>'+caption+'</figcaption></figure>';
}
