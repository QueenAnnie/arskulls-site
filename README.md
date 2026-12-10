# AR Skulls website (new)

The new arskulls.com, being built and tested at **https://new.arskulls.com** (hidden from search engines).
Same look as Skull Quote: black, Cormorant Garamond, stone colour.

## Pages
- `index.html`: Home (hero, services, available artwork)
- `services.html`: Services, FAQ, Quality guaranteed, Bones & Brushes workshop
- `about.html`: About Ané, past-commissions gallery with species filters
- `blog.html`: Blog list; posts go in `blog/`
- The header, contact section and footer are in `site.js` (one place for every page).

## Adding things
- **Photos:** put them in `img/` with the file name the page expects (e.g. `img/hero.jpg`). Missing photos show a "Photo coming soon" placeholder. Strip GPS location data before uploading.
- **Gallery and available artwork:** add a line in `content.js`.
- After changing CSS or JS, bump the `?v=` numbers in the HTML so phones load the new version.

## Rules
- Text is in Ané's voice: "I", never "we".
- Address shows the suburb only (Randpark Ridge, Johannesburg).
- No passwords, client details, costs or private information in this repo: it is public.
- Text is copied from the old arskulls.com (Ané asked for it unchanged; only obvious typos fixed). Testimonials are exactly as clients wrote them.
- Photo file names match the old site, so the old photos can be dropped straight into `img/` and `img/gallery/`.

## Going live (later)
1. Remove `noindex` from every page and delete `robots.txt`.
2. Change `CNAME` to `arskulls.com`.
3. At Axxess (DNS Zones): point the website records for arskulls.com to GitHub Pages. **Leave the email (MX) records alone. Never use Reset Zone.**
4. Delete the `new` CNAME record.
5. Keep the old site at Axxess as a backup until the new one is confirmed working.
