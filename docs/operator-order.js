// Two routes across one face of a Boolean cube. The endpoints are always kept.
const diagram = document.querySelector('[data-flip-demo]');
if (diagram) {
  const controls = [...diagram.querySelectorAll('button')];
  const result = diagram.querySelector('output');
  function draw() {
    const [upper, lower] = controls.map(button => {
      const keep = button.getAttribute('aria-pressed') === 'true';
      const route = button.dataset.route;
      diagram.dataset[route] = keep ? 'kept' : 'blocked';
      button.querySelector('small').textContent = keep ? 'Kept' : 'Excluded';
      return keep;
    });
    // The two endpoints stay in the square. Exactly one retained intermediate
    // state means that the two orders disagree from both opposite endpoints.
    const corners = 2 + Number(upper) + Number(lower);
    const rank = corners === 3 ? 2 : 0;
    result.querySelector('small').textContent = corners + ' corners kept · Commutator rank ' + rank;
    result.querySelector('span').textContent = upper && lower ? 'Both orders reach 01.'
      : !upper && !lower ? 'Both orders stop after one flip.'
      : upper ? 'Only the left-first route reaches 01.'
      : 'Only the right-first route reaches 01.';
  }
  for (const button of controls) {
    button.addEventListener('click', () => {
      button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
      draw();
    });
  }
  draw();
  diagram.hidden = false;
}
