# rabelaisians.com

A small static signpost site for the living heirs of François Rabelais. Plain HTML, CSS and JavaScript with no build step, made for GitHub Pages. Its layout follows puppethouse.com; its fonts and palette follow veraison.co.za.

- `doors.js` holds all twenty doors: names, words, links, drawings and the `secret` place each name leads to. Edit a door here, then run `node write-doors.js` so that search engines see the change on `all-doors.html` too.
- `home.js` hangs three random doors plus the Holy Bottle, which is always last.
- `mouse.js` scrambles the mouse in one of seven ways. Escape, a right-click or the button restores it; keyboards are unaffected. On touch screens `home.js` applies the same mix to the four doors, so a tap opens the wrong one.
- `oracle.js` makes the Bottle's guesses inside the visitor's browser. Nothing is sent anywhere. It sets one cookie, `trinch`, when the button is pressed.
- `count.js` counts door, Bottle and mouse choices in GoatCounter (rabelaisians.goatcounter.com).
- `all-doors.html` shows every door at once, which is handy for checking links.
- `sitemap.xml` and `robots.txt` are for search engines. `share.png` is the picture shown when a link to the site is shared.
- The `.txt` file with a long random name is a public IndexNow key. It lets Bing and others accept notices that a page changed.
- `CNAME` sets the custom domain. `fonts/` holds the three typefaces, under the SIL Open Font License.

To try it locally: `npx serve`, or open `index.html` in a browser.

## Going live

1. In the repository, Settings, Pages: deploy from the `main` branch, root folder, with custom domain `rabelaisians.com`. Do this before changing DNS.
2. At the domain's DNS provider, remove any parking records for the bare domain and `www`, then add:

   | Type | Name | Value |
   | --- | --- | --- |
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | chonsp.github.io |

   Leave any MX (email) records alone. DNS changes can take up to a day.
3. Once GitHub has issued the certificate, tick Enforce HTTPS on the same Pages screen.
