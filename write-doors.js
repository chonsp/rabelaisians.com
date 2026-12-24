// Run "node write-doors.js" after editing doors.js. It writes the twenty doors into all-doors.html,
// so search engines and visitors without JavaScript can read them. Browsers redraw them from doors.js anyway.
const fs = require('fs');
const html = new Function(fs.readFileSync('doors.js', 'utf8') + '; return DOORS.map(doorHTML).join("\\n");')();
const page = fs.readFileSync('all-doors.html', 'utf8');
const between = /(<!-- doors -->)[^]*(<!-- \/doors -->)/;
if (!between.test(page)) throw new Error('all-doors.html has lost its door markers');
fs.writeFileSync('all-doors.html', page.replace(between, (_, a, b) => `${a}\n${html}\n${b}`));
