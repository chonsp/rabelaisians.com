const $ = id => document.getElementById(id);
const oracleDoor = DOORS.find(d => d.oracle);
let hanging = [];

const hang = () => {
  // Doors just seen are left out of the next draw, so the button always brings new ones.
  const pool = DOORS.filter(d => !d.oracle && !hanging.includes(d));
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  hanging = pool.slice(0, 3);
  $('doors').innerHTML = [...hanging, oracleDoor].map(doorHTML).join('');
  $('oracle').querySelector('ul').insertAdjacentHTML('beforebegin',
    '<button id="guess" type="button">Guess who I am</button><p class="small">It reads only what your browser tells any page, sends it nowhere, and sets one cookie.</p>');
  $('guess').addEventListener('click', reveal);
  $('reading').hidden = true;
};
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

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
  $('right').addEventListener('click', () => answer('Naturally. The Bottle accepts payment in bottles.'));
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
// Phones have no mouse to scramble.
if (matchMedia('(any-pointer: fine)').matches) {
  $('sober').hidden = false;
  mouse.watch(() => {
    // Escape, the button and a right-click all end up here; the first call is only the page opening.
    if (settled) tally(mouse.drunk ? 'mouse: drunk again' : 'mouse: sober');
    settled = true;
    $('mouse-says').textContent = mouse.drunk ? `The mouse has been drinking: ${mouse.mix.says}. Press Escape if you feel unwell.` : 'The mouse is sober, and no fun at all.';
    $('sober').textContent = mouse.drunk ? 'Sober up the mouse' : 'Buy the mouse a drink';
  });
} else $('mouse-says').innerHTML = 'Your finger, alas, is sober. <a href="#oracle">Go straight to the Bottle</a>';
hang();
