// Counts what visitors choose, through GoatCounter, which sets no cookies. Never sends the Bottle's guesses.
// Names in the dashboard: "door: games > worldconkerchampionships.com", "secret: games", "opened: games" (phones), "bottle: guess", "mouse: sober".
const tally = path => window.goatcounter?.count?.({ path, title: path, event: true });
const chosen = e => {
  if (e.type === 'auxclick' && e.button !== 1) return;
  const door = e.target.closest('.door'), link = e.target.closest('a'), button = e.target.closest('button');
  if (door && link) tally(link.closest('li') ? `door: ${door.id} > ${new URL(link.href).host.replace(/^www\./, '')}` : `secret: ${door.id}`);
  const named = { guess: 'bottle: guess', right: 'bottle: uncanny', wrong: 'bottle: drunk', forget: 'bottle: forget me', again: 'doors: hang new' }[button?.id];
  if (named) tally(named);
};
// Captured, because some buttons remove themselves when pressed.
document.addEventListener('click', chosen, true);
document.addEventListener('auxclick', chosen, true);
