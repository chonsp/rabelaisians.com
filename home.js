const $ = id => document.getElementById(id);
const oracleDoor = DOORS.find(d => d.oracle);
let hanging = [];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Phones and tablets show four closed doors, two by two, and open the chosen one underneath.
const narrow = matchMedia('(max-width: 36rem)');
const small = () => mouse.touch || narrow.matches;

// Puts the button on the Bottle's door, wherever that door has just been drawn.
const cork = () => {
  $('oracle')?.querySelector('ul').insertAdjacentHTML('beforebegin',
    '<button id="guess" type="button">Guess who I am</button><p class="small">It reads only what your browser tells any page, sends it nowhere, and sets one cookie.</p>');
  $('guess')?.addEventListener('click', reveal);
};

const draw = () => {
  const four = [...hanging, oracleDoor];
  $('doors').classList.toggle('shut', small());
  $('room').hidden = true;
  $('room').innerHTML = '';
  $('doors').innerHTML = small()
    ? four.map(d => `<button type="button" class="tile${d.oracle ? ' oracle' : ''}" aria-expanded="false" aria-controls="room"><svg viewBox="0 0 64 64" aria-hidden="true">${d.icon}</svg><span>${d.name}</span></button>`).join('')
    : four.map(doorHTML).join('');
  $('lead').textContent = small()
    ? 'Four doors for the living heirs of François Rabelais, drawn afresh from twenty. Pick one.'
    : 'Four doors for the living heirs of François Rabelais. There are twenty, and they never hang the same way for long. Follow a link, or knock on a door’s name and see who answers.';
  cork();
};

// A drunken finger misses by the same rules as a drunken mouse: the four doors sit at the corners
// of a square, and the mix says which corner a tap lands on.
const open = (tapped, stray) => {
  const four = [...hanging, oracleDoor];
  let landed = tapped;
  if (stray) {
    const [x, y] = mouse.mix.to(tapped % 2 ? 1 : -1, tapped > 1 ? 1 : -1);
    landed = (y > 0 ? 2 : 0) + (x > 0 ? 1 : 0);
    mouse.stats.astray++;
  }
  tally(`opened: ${four[landed].id}`);
  const tiles = [...$('doors').children];
  tiles.forEach((t, i) => t.setAttribute('aria-expanded', i === landed));
  $('room').innerHTML = `<p class="oops" role="status"></p>${doorHTML(four[landed])}`;
  $('room').hidden = false;
  $('room').querySelector('.oops').textContent = landed === tapped ? ''
    : `You reached for ${four[tapped].name}. Your finger opened ${four[landed].name}.`;
  cork();
  $('reading').hidden = true;
  $('room').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'nearest' });
};
$('doors').addEventListener('click', e => {
  const tile = e.target.closest('.tile');
  // Keyboards and screen readers click with detail 0, and mouse.js hands on clicks of its own: neither is a finger.
  if (tile) open([...$('doors').children].indexOf(tile), mouse.touch && mouse.drunk && e.isTrusted && e.detail > 0);
});

const hang = () => {
  // Doors just seen are left out of the next draw, so the button always brings new ones.
  const pool = DOORS.filter(d => !d.oracle && !hanging.includes(d));
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  hanging = pool.slice(0, 3);
  draw();
  $('reading').hidden = true;
};
narrow.addEventListener('change', draw);

const reveal = () => {
  const { lead, clues } = consult(), box = $('reading');
  box.innerHTML = '<h2>Trinch!</h2><p>The Bottle’s whole wisdom, in one word: drink.</p><p class="lead"></p><dl></dl><div class="under"><p id="verdict" role="status" tabindex="-1">Is the Bottle right?</p><button id="right" type="button">It is uncanny</button><button id="wrong" type="button">It is drunk</button><button id="forget" type="button">Forget me</button></div>';
  box.querySelector('.lead').textContent = lead;
  clues.forEach(([what, guess, how], i) => {
    const dt = document.createElement('dt'), dd = document.createElement('dd'), small = document.createElement('small');
    dt.textContent = what; dd.textContent = guess; small.textContent = how;
    dt.style.animationDelay = dd.style.animationDelay = `${i * .45 + .5}s`;
    dd.append(small); box.querySelector('dl').append(dt, dd);
  });
  const answer = text => { $('verdict').textContent = text; $('verdict').focus({ preventScroll: true }); $('right').remove(); $('wrong').remove(); };
  $('right').addEventListener('click', () => answer('Naturally. The Bottle is never wrong before lunch.'));
  $('wrong').addEventListener('click', () => answer('Naturally. It is a bottle.'));
  $('forget').addEventListener('click', () => {
    try { document.cookie = 'trinch=; max-age=0; path=/; SameSite=Lax'; } catch {}
    $('verdict').textContent = 'Done. The Bottle has never seen you before in its life.';
    $('verdict').focus({ preventScroll: true }); $('forget').remove();
  });
  box.hidden = false;
  box.focus({ preventScroll: true });
  box.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
};

$('again').addEventListener('click', () => { hang(); $('carpenter').textContent = `Hung: ${hanging.map(d => d.name).join(', ')}.`; $('doors').scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); });
$('sober').addEventListener('click', mouse.toggle);
let settled = false;
$('sober').hidden = false;
const beast = mouse.touch ? 'finger' : 'mouse';
{
  mouse.watch(() => {
    // Escape, the button and a right-click all end up here; the first call is only the page opening.
    if (settled) tally(`${beast}: ${mouse.drunk ? 'drunk again' : 'sober'}`);
    settled = true;
    $('mouse-says').textContent = !mouse.drunk ? `${mouse.touch ? 'Your' : 'The'} ${beast} is sober, and no fun at all.`
      : mouse.touch ? `Your finger has been drinking: ${mouse.mix.says}. Tap a door and see which one opens.`
      : `The mouse has been drinking: ${mouse.mix.says}. Press Escape if you feel unwell.`;
    $('sober').textContent = mouse.drunk ? `Sober up the ${beast}` : `Give the ${beast} a drink`;
    $('doors').classList.toggle('sway', mouse.touch && mouse.drunk);
  });
}
hang();
