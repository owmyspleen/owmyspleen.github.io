# Portfolio: Antony Wilkinson

A static portfolio site. Plain HTML and CSS: no build step, no dependencies,
nothing to install or update. Edit a file, push, and the site redeploys.

---

## Publishing it to GitHub Pages (first time)

You only do this once.

The local git repo is already set up and committed. Two steps left.

**1. Create the repo.** On [github.com/new](https://github.com/new):

- Name: **`antonywilkinson.github.io`**. This must match your GitHub username
  exactly, or GitHub won't serve it at the root.
- Visibility: **Public** (Pages needs this on the free tier).
- Do **not** tick "Add a README" / .gitignore / licence. This folder has them,
  and an initialised repo will reject the first push.

**2. Push.** From `/Users/antony/Documents/portfolio`:

```sh
git remote add origin https://github.com/antonywilkinson/antonywilkinson.github.io.git
git push -u origin main
```

That's it. For a repo named `<username>.github.io`, Pages switches itself on,
with no settings to change. Give it a minute, then open
**<https://antonywilkinson.github.io>**.

If it 404s, check **Settings → Pages** shows Source = *Deploy from a branch*,
branch **main**, folder **/ (root)**.

Every `git push` from now on redeploys automatically.

---

## Updating it day to day

```sh
git add .
git commit -m "what you changed"
git push
```

To preview locally before pushing, either double-click `index.html`, or run:

```sh
python3 -m http.server 8000
```

…and open <http://localhost:8000>.

---

## Adding a new title

1. Duplicate `games/_TEMPLATE.html` and rename it, lowercase with hyphens,
   e.g. `games/my-new-game.html`. That filename becomes the web address.
2. Open it and replace every `ALL-CAPS` placeholder. Delete any block you don't
   need (banner, gallery, trailer).
3. Add your images to `images/` using the naming below.
4. Open `index.html`, copy an existing `<li>` block in the work grid, and edit
   it to point at your new page.
5. Update the `08 entries` count in `index.html` while you're there.
6. Fix up the previous/next links at the bottom of the neighbouring pages.

---

## Images

All imported from `Desktop/Personal Documents/CV : Website/site` and resized.

| File | Used by | Size |
|---|---|---|
| `images/games/<slug>.jpg` | Poster card on the homepage | 800×1200 (2:3 portrait) |
| `images/screens/<slug>-1.jpg` | Wide banner at the top of the detail page | 1600×900 |
| `images/screens/<slug>-2.jpg` onwards | Gallery on the detail page | 1600×900 |
| `images/portrait.png` | About page. Cropped to a square by CSS | 592×534 |

Keep images under ~500KB each. GitHub Pages has a 1GB repo limit and 100GB/month
of bandwidth. Impossible to hit with a portfolio, but uncompressed 4K PNGs are
the one way to try.

---

## A note on the Playdead entry

`games/playdead.html` deliberately has **no images**, and the homepage card uses
a CSS panel instead of artwork.

Publicly visible artwork is not public-domain artwork. Playdead owns the
copyright on their images regardless of how widely they've been reshared, and
there is active litigation over exactly this: a LIMBO image used on LinkedIn.
Your NDA is a second, separate restriction on top of that.

None of which stops you listing the role. Where you worked, your job title, and
your dates are facts about your career, not Playdead's intellectual property.
That's what the page and the About timeline do, and it's the same information
already on your LinkedIn and CV.

If you ever want art there, the only safe route is written permission from
Playdead. Don't infer it from a press kit.

---

## Using your own domain

Free on GitHub Pages; you only pay a registrar for the domain (~£10/year).

1. Buy the domain.
2. At your registrar, add these DNS records:
   - Four `A` records for `@` → `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153`
   - One `CNAME` record for `www` → `<your-username>.github.io`
3. In the repo: **Settings → Pages → Custom domain**, enter it, save.
4. Tick **Enforce HTTPS** once the certificate provisions (can take a few hours).

---

## Structure

```
.
├── index.html              Homepage: hero + work grid
├── about.html              Bio, skills, career, education, contact
├── 404.html                Shown for any bad URL
├── games/
│   ├── _TEMPLATE.html      Copy this to add a title
│   ├── reanimal.html       Tarsier Studios
│   ├── playdead.html       Text only, no artwork. See below
│   └── lego-*.html         Seven Tt Games titles
├── css/style.css           All styling. Colours are variables at the top.
├── js/lightbox.js          Click a screenshot to view it large. The only JS.
├── images/
│   ├── games/              Poster art (800×1200)
│   ├── screens/            Screenshots (1600×900)
│   └── portrait.png        About page photo
└── .nojekyll               Leave this alone. See below
```

**`.nojekyll`** stops GitHub Pages running the files through Jekyll, which would
otherwise ignore any file starting with an underscore, including
`games/_TEMPLATE.html`. Deleting it would 404 the template.

---

## Changing the look

Open `css/style.css`. Everything visual is a variable in the `:root` block at the
top: colours, fonts, spacing, corner radius. Change `--accent` and the whole
site reskins.

There is no framework and no build step, which is deliberate: nothing here can
break because a dependency updated, and it'll still work unchanged in ten years.

`js/lightbox.js` is the only JavaScript on the site. It makes the screenshots on
a project page open large in an overlay: click one, then use the arrows or the
left/right keys to page through, Escape or a click outside to close. It is built
on the native `<dialog>` element, so focus handling comes from the browser.

It is also entirely optional. If the script fails to load, the screenshots just
stay inline and nothing is clickable. Nothing on the site depends on it.

---

## Typos found while migrating

Corrected here, but worth fixing in the originals too, since the CV and Carbonmade
site are still the versions people are reading.

- **The contact email was wrong on Carbonmade:** `antonymwilkinson@gmaill.com`
  (double L). Anyone who copied it off the About page got a bounce. This is the
  one worth caring about.
- **REANIMAL is misspelled in both sources, differently.** The Carbonmade
  project page says `REANMAL`; the CV says `REANIMIAL`. Both in the first
  bullet of the entry, i.e. the first line a reader hits.
- The Carbonmade About text had "considering **there** place" → "their".

## Release dates corrected

Three dates were wrong on Carbonmade and are fixed here. Verified against
Nintendo, THQ Nordic and Wikipedia:

| Title | Carbonmade said | Actually |
|---|---|---|
| LEGO Movie: Videogame | February 2015 | **February 2014** (out by a year) |
| LEGO Ninjago Movie: Videogame | October 2017 | **September 2017** (NA, 22 Sept) |
| LEGO Dimensions: Batman Movie | January 2017 | **February 2017** (10 Feb) |

The rest checked out: LEGO Jurassic World (June 2015), LEGO Star Wars: TFA
(June 2016), LEGO The Incredibles (June 2018), REANIMAL (13 Feb 2026).

## LEGO City Undercover images

Screenshots are Nintendo's own, from their EU media library for the Wii U title.

The poster is the official Wii U front cover, cropped from a box scan on the
Internet Archive at 854x1200. It carries retail chrome (Wii U banner, ESRB
badge, Nintendo logos) that the other seven posters don't, because no clean
high-resolution 2:3 key art exists for this title. TT Games only publish it at
4:3, and Nintendo only publish landscape.

If you find clean 2:3 key art, drop it at `images/games/lego-city-undercover.jpg`.
Anything 800px+ wide will stay sharp: the cards render posters at ~343x515, so
everything is downscaled rather than blown up.


