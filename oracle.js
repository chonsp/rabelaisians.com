// The Holy Bottle. Everything is worked out inside the visitor's own browser from what it already
// tells any page. Nothing is sent anywhere. One cookie, counting consultations, is set when the button is pressed.
const consult = () => {
  const clues = [], pick = a => a[Math.floor(Math.random() * a.length)];
  const s = mouse.stats, ua = navigator.userAgent, now = new Date(), hour = now.getHours();
  mouse.settle();

  let zone = '';
  try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch {}
  const MODERN = { Calcutta: 'Kolkata', Saigon: 'Ho Chi Minh City', Katmandu: 'Kathmandu', Rangoon: 'Yangon', Kiev: 'Kyiv' };
  const raw = /^(Etc|GMT|UTC)/.test(zone) || !zone.includes('/') ? '' : zone.split('/').pop().replace(/_/g, ' ');
  const city = MODERN[raw] || raw;

  let language = '', country = '';
  try {
    const l = new Intl.Locale(navigator.language);
    language = new Intl.DisplayNames(['en'], { type: 'language' }).of(l.language);
    if (l.region) country = new Intl.DisplayNames(['en'], { type: 'region' }).of(l.region).replace(/^(?=United|Netherlands|Philippines|Bahamas|Maldives|Gambia|Dominican|Czech|.* Islands)/, 'the ');
  } catch {}

  // iPads claim to be Macs, but no Mac has a touch screen.
  const device = /iPhone/.test(ua) ? 'an iPhone' : /iPad/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1) ? 'an iPad'
    : /Android/.test(ua) ? (/Mobile/.test(ua) ? 'an Android phone' : 'an Android tablet')
    : /CrOS/.test(ua) ? 'a Chromebook' : /Windows/.test(ua) ? 'a Windows computer' : /Mac/.test(ua) ? 'a Mac' : /Linux/.test(ua) ? 'a Linux machine' : '';
  const browser = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Firefox|FxiOS/.test(ua) ? 'Firefox'
    : /Chrome|CriOS/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : '';

  const flustered = s.misses > 3 || s.misses > s.hits + 1;
  const [humour, why] = flustered ? ['choleric', `You have clicked on nothing at all ${s.misses} times.`]
    : hour < 5 ? ['melancholic', 'Only the melancholy and the thirsty are awake at this hour.']
    : s.used && s.travelled < 2500 ? ['phlegmatic', 'Your mouse has barely stirred. A calm soul, or asleep.']
    : ['sanguine', s.used ? `Your mouse has run ${Math.round(s.travelled).toLocaleString('en')} pixels, and not in anger.` : s.astray ? `Your finger went astray ${s.astray === 1 ? 'once' : s.astray + ' times'} and you kept going.` : 'You found the button without a mouse. Unflappable.'];
  clues.push(['Your humour', `${humour[0].toUpperCase() + humour.slice(1)}.`, `${why} Dr Rabelais, a physician, would have recognised it at once.`]);

  if (city) clues.push(['Your whereabouts', `Somewhere that keeps ${city} time.`, 'Your browser tells every page its time zone.']);
  else clues.push(['Your whereabouts', 'Hidden. You are a cautious one, or a monk.', 'Your browser gives no useful time zone.']);
  if (language) clues.push(['Your tongue', `${language}${country ? `, the way they speak it in ${country}` : ''}.`, 'Your browser asks for pages in this language.']);
  if (device) clues.push(['Your steed', `You ride ${device}${browser ? `, driven by ${browser}` : ''}.`, 'Your browser introduces itself on arrival.']);

  const habit = hour < 5 ? 'You should be in bed, and you know it.' : hour < 9 ? 'You are putting off the day.' : hour < 12 ? 'You are supposed to be working.'
    : hour < 14 ? 'You are eating at the keyboard.' : hour < 18 ? 'You are still supposed to be working.' : hour < 22 ? 'There is a glass within reach.' : 'This was going to be five minutes.';
  clues.push(['Your present sin', habit, `Your clock says ${now.toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' })}.`]);

  const [fancied, ms] = Object.entries(s.lingered).sort((a, b) => b[1] - a[1])[0] || [];
  if (ms > 1500) clues.push(['Your weakness', `${fancied}.`, `You hung about at that door for ${Math.round(ms / 1000)} seconds.`]);
  clues.push(['Your sex', 'Whichever it was when you last looked.', 'No honest cookie knows this. Anyone who claims otherwise is selling something.']);

  let before = 0;
  try { // Some browsers and embedded previews refuse cookies outright.
    before = Number(document.cookie.match(/(?:^|; )trinch=(\d+)/)?.[1] || 0);
    document.cookie = `trinch=${before + 1}; max-age=31536000; path=/; SameSite=Lax`;
  } catch {}
  clues.push(['Your constancy', before ? `You have consulted me before. This makes ${before + 1}.` : 'We have not met before, or you have wiped your crumbs.', 'One cookie, holding one number. The button below eats it.']);

  // Rabelais never used one adjective where three would do.
  const pool = ['well-buttered', 'cheese-minded', 'late-rising', 'soup-loyal', 'elbow-bending', 'sermon-dodging', 'pudding-hearted', 'gravy-literate', 'nap-prone', 'twice-lunched',
    'mustard-tempered', 'crumb-bearing', 'cork-sniffing', 'gossip-proof', 'pie-faithful', 'queue-hating', 'bell-stealing', 'goose-fancying', 'belly-wise', 'fable-swallowing'];
  const epithets = [1, 2, 3].map(() => pool.splice(Math.floor(Math.random() * pool.length), 1)[0]).join(', ');
  const lead = `You are a ${humour}, ${epithets} soul${city ? ` on ${city} time` : ' of no fixed address'}${device ? `, peering at ${device}` : ''}, and ${pick(['nobody’s fool but your own', 'better company than you let on', 'overdue a long lunch', 'plainly fond of a detour'])}.`;
  return { lead, clues };
};
