# Therapist Website: Setup & Fill-In Checklist

## How to find everything you need to fill in

Every piece of personal info is a placeholder wrapped in double square brackets, like `[[THERAPIST FULL NAME]]`.

In VS Code:
1. Press **Ctrl+Shift+F** (Mac: **Cmd+Shift+F**) to open Search across files.
2. Search for `[[`
3. Work through each result, replacing the whole `[[ ... ]]` (brackets included) with the real info.
4. When the search for `[[` returns nothing, every placeholder has been filled.

Some placeholders have an example inside them (e.g. `[[SESSION TYPES, e.g. In person and online]]`). Replace the whole thing, example included.

Also search for `FILL IN` and `OPTIONAL` to find the HTML comments that explain choices (like picking an insurance statement). Delete those comments when you're done.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole site (single page, six panels) |
| `styles.css` | Colors, fonts, layout, scroll behavior. Colors and fonts are at the top in `:root` |
| `script.js` | Mobile menu, scroll animations, side dots, footer year |
| `images/therapist.jpg` | **You add this.** Her portrait, roughly 4:5 (e.g. 800 x 1000 px). It appears in the arch frame at the top of the page. Until you add it, that spot shows a dashed "Photo goes here" box |

## How the page works

The site is six full-screen panels. On a desktop or laptop the page **snaps** from one panel to the next as you scroll, each panel's content fades in as it arrives, and dots on the right side show where you are. On phones, tablets and short windows it scrolls normally with no snapping, and her photo moves above her name.

1. **Top:** her photo, name, credentials, title, quick facts, and contact buttons
2. **About:** short bio and an "at a glance" card
3. **How I help:** three service cards and a row of concerns she treats
4. **Working together:** what to expect, plus warning signs for parents
5. **Fees & FAQs**
6. **Contact:** details and form (then the footer with crisis info)

Each panel is designed to fit on one screen. If you add a lot of text to a panel, it will simply get taller than the screen and scroll normally inside the page, so keep the copy short where you can.

To remove a panel, delete everything from its `<section ...>` to the matching `</section>`, and remove its link from the nav and from the `<nav class="dots">` list near the top of `index.html`.

## Placeholder checklist

### Identity (appears in several places, so use find and replace)
- [ ] `[[THERAPIST FULL NAME]]` / `[[THERAPIST FULL NAME, CREDENTIALS]]`
- [ ] `[[FIRST NAME]]`
- [ ] `[[CREDENTIALS]]` and `[[PROFESSIONAL TITLE]]`
- [ ] `[[LICENSE NUMBER]]` and `[[STATE(S)]]` (About card and footer)

### Top of the page
- [ ] Photo: save her portrait as `images/therapist.jpg` and update the alt text
- [ ] The three quick-fact pills: `[[CITY, STATE]]`, `[[SESSION TYPES]]`, `[[AVAILABILITY]]` (delete any you don't want)
- [ ] `[[PHONE NUMBER]]` and `[[PHONE NUMBER DIGITS ONLY...]]` (digits only goes in the `tel:` link, e.g. 5555551234). Appears at the top and in Contact

### Written content (her own voice, she should review all of it)
- [ ] About: three paragraphs, ages served, training, years of experience
- [ ] How I help: edit the cards, fill in the third; reword the concerns row
- [ ] Working together: consultation length and session frequency
- [ ] Fees: session fees, sliding scale, insurance statement (choose version A or B), payment methods
- [ ] FAQs: fill in the placeholder answers and add more if wanted
- [ ] Cancellation policy

### Contact
- [ ] `[[EMAIL ADDRESS]]`, `[[STREET ADDRESS...]]`, `[[OFFICE HOURS]]`, `[[RESPONSE TIME]]`
- [ ] Create a form at [formspree.io](https://formspree.io) (free tier available) and replace `[[FORMSPREE_FORM_ID]]` in the form's `action`
- [ ] Send a test message to confirm it arrives

### Footer
- [ ] Optional: add an eating disorder helpline after confirming the number is current
- [ ] Optional: add Privacy Policy / Terms links once those pages exist

### Page title (shows in browser tabs and Google)
- [ ] `<title>` and `<meta name="description">` at the top of `index.html`

## Things to review before going live

- **Clinical wording.** The generic copy (services, concerns, steps, warning signs, FAQs) is a starting point. She should read all of it and edit it to reflect her practice and her professional board's advertising rules.
- **Privacy.** GitHub Pages has no server, so the contact form is handled by a third-party service. A standard form service is generally not set up for protected health information, which is why the page tells people not to put health details in the form. If she wants a HIPAA-compliant contact option, look into one that offers a business associate agreement (BAA).
- **Crisis numbers.** 988 and 911 are in the footer. Verify any other helpline number before adding it.
- **Photos and text.** Use only her own photo and writing, not material from other sites.
- **Testimonials.** This version leaves them out on purpose. Many licensing boards restrict therapist testimonials, so check her board's rules before adding any.

## Stock photos

Free stock photos (Unsplash and Pexels) are saved in the `images/` folder, so they don't depend on another site staying up. Her own photo spot is intentionally empty.

- **Panel backgrounds:** About (bright, calm living room), How I help (notebook and tea on a wooden table), Working together (sunlight on a sofa) and Contact (sunlit leaves). Each is the `<img class="panel-bg">` at the top of its panel. A soft warm tint (`.panel-photo::after` in `styles.css`) sits over every background, and the text sits on frosted white panels (`class="glass"`) so it stays readable.
- **Service cards:** reflection journal (Individual therapy), parent and child at breakfast (Family-based treatment), mother and daughter at a laptop (Online sessions).
- **To swap one:** save a new photo into `images/` and change the `src` of that `<img>`. Pick calm, bright, landscape photos for backgrounds.
- **To remove a panel background:** delete its `<img class="panel-bg" ...>` line. The panel falls back to a soft green or beige color.
- **To remove a card photo:** delete the `<img class="card-img" ...>` line from a card.
- The "Fees & FAQs" panel has no photo on purpose so the prices and answers are easy to read.
- **Credits:** attribution isn't required, but the sources are listed in an HTML comment above the footer in `index.html`.

## Adjusting the scrolling

- **Turn off snapping:** in `styles.css`, delete the `html { scroll-snap-type: y mandatory; }` rule (it's near the top, inside a `@media` block).
- **Turn off the fade-in motion:** in `styles.css`, delete the `.js .reveal` and `.js .panel.in-view .reveal` rules.
- Visitors who have "reduce motion" turned on in their device settings automatically get no animation.

## Publishing on GitHub Pages

1. Put `index.html`, `styles.css`, `script.js`, and the `images/` folder in the repo root (or the folder Pages is set to serve).
2. Commit and push.
3. In the GitHub repo: **Settings > Pages**, choose the branch and folder, and save.
4. Your site will appear at the URL GitHub shows there. A custom domain can be added on the same page.

To preview locally, open `index.html` in a browser, or use the VS Code "Live Server" extension.
