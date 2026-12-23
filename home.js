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

const reveal = () => {
  const { lead, clues } = consult(), box = $('reading');
  box.innerHTML = '<h2>Trinch!</h2><p class="lead"></p><dl></dl><div class="under"><p id="verdict">Is the Bottle right?</p><button id="right" type="button">It is uncanny</button><button id="wrong" type="button">It is drunk</button></div>';
  box.querySelector('.lead').textContent = lead;
  for (const [what, guess, how] of clues) {
    const dt = document.createElement('dt'), dd = document.createElement('dd'), small = document.createElement('small');
    dt.textContent = what; dd.textContent = guess; small.textContent = how;
    dd.append(small); box.querySelector('dl').append(dt, dd);
  }
  const answer = text => { $('verdict').textContent = text; $('right').remove(); $('wrong').remove(); };
  $('right').addEventListener('click', () => answer('Naturally. The Bottle accepts payment in bottles.'));
  $('wrong').addEventListener('click', () => answer('Naturally. It is a bottle.'));
  box.hidden = false;
  box.focus({ preventScroll: true });
  box.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
};

$('again').addEventListener('click', () => { hang(); $('doors').scrollIntoView({ block: 'nearest' }); });
$('sober').addEventListener('click', mouse.toggle);
// Phones have no mouse to scramble, so the notice shows only where there is one.
if (matchMedia('(any-pointer: fine)').matches) {
  $('sober').hidden = false;
  mouse.watch(() => {
    $('mouse-says').textContent = mouse.drunk ? `The mouse has been drinking: ${mouse.mix.says}. Press Escape if you feel unwell.` : 'The mouse is sober, and no fun at all.';
    $('sober').textContent = mouse.drunk ? 'Sober up the mouse' : 'Buy the mouse a drink';
  });
} else $('mouse-says').parentElement.hidden = true;
hang();
