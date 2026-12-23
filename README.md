# rabelaisians.com

A small static signpost site for the living heirs of François Rabelais. Plain HTML, CSS and JavaScript with no build step, made for GitHub Pages. Its layout follows puppethouse.com; its fonts and palette follow veraison.co.za.

- `doors.js` holds all twenty doors: names, words, links and drawings. Edit a door here and it changes everywhere.
- `home.js` hangs three random doors plus the Holy Bottle, which is always last.
- `mouse.js` scrambles the mouse in one of seven ways. Escape or the button restores it; touch and keyboard are unaffected.
- `oracle.js` makes the Bottle's guesses inside the visitor's browser. Nothing is sent anywhere. It sets one cookie, `trinch`, when the button is pressed.
- `all-doors.html` shows every door at once, which is handy for checking links.
- `CNAME` sets the custom domain. `fonts/` holds the three typefaces, under the SIL Open Font License.

To try it locally: `npx serve`, or open `index.html` in a browser.
