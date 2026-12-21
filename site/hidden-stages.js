// A is exponential. B mixes equally a faster exponential and a
// two-stage waiting time. Curves show the population CDFs.
(() => {
  const get = id => document.getElementById(id);
  const buttons = [...document.querySelectorAll('[data-boost]')];
  const slider = get('deadline');
  const best = get('optimal');
  const x = t => 54+193*t;
  const y = p => 212-196*p;
  const percent = p => (p*100).toFixed(2)+'%';
  let theta = 0;
  let time = Math.log(2);

  function prediction(t) {
    const tail = Math.exp(-(1+theta)*t);
    const gap = theta/2*tail*(1-Math.exp(-t));
    return {a:1-tail,b:1-tail-gap,gap};
  }

  function chooseTime(t) {
    time=t;
    slider.value=t;
    const {a,b,gap}=prediction(t);
    best.textContent=theta>0 && t===Math.log((theta+2)/(theta+1)) ? 'Reset to ln 2' : 'Maximize gap';
    const label=t===Math.log(2)?'ln 2':t.toFixed(3);
    get('current-deadline').textContent=label;
    slider.setAttribute('aria-valuetext',label+', A '+percent(a)+', B '+percent(b));
    get('deadline-line').setAttribute('d','M'+x(t)+' 16V212');
    for (const [k,p] of [['a',a],['b',b]]) {
      const marker=get('dot-'+k);
      marker.setAttribute('cx',x(t));
      marker.setAttribute('cy',y(p));
      get('prob-'+k).textContent=percent(p);
    }
    get('prob-gap').textContent=theta===0?'Curves match at all deadlines':'Gap of '+(100*gap).toFixed(2)+' percentage points';
  }

  function chooseRate(button) {
    theta=Number(button.dataset.boost);
    buttons.forEach(b=>b.setAttribute('aria-pressed',b===button));
    const upper=[],lower=[];
    for (let i=0;i<=200;i++) {
      const t=i/100, {a,b}=prediction(t);
      upper.push(x(t)+' '+y(a));
      lower.push(x(t)+' '+y(b));
    }
    get('curve-a').setAttribute('d','M'+upper.join('L'));
    get('curve-b').setAttribute('d','M'+lower.join('L'));
    get('difference').setAttribute('d','M'+upper.join('L')+'L'+lower.reverse().join('L')+'Z');
    get('curves').setAttribute('aria-label',theta?'A has a higher probability of finishing for each positive deadline after adding '+theta+' to each rate.':'A and B have identical completion probabilities at every deadline.');
    best.disabled=theta===0;
    chooseTime(time);
  }

  slider.addEventListener('input',()=>chooseTime(slider.valueAsNumber));
  buttons.forEach(b=>b.addEventListener('click',()=>chooseRate(b)));
  best.addEventListener('click',()=>{
    const optimum=Math.log((theta+2)/(theta+1));
    chooseTime(time===optimum ? Math.log(2) : optimum);
  });
  chooseRate(buttons.find(b=>b.getAttribute('aria-pressed')==='true'));
  get('timing-lab').hidden=false;
})();
