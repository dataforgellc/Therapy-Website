# Therapist Website

A one-page site for Nicole Kennedy, LCSW-C, hosted on GitHub Pages. Nicole edits the text and photos herself through **[Pages CMS](https://pagescms.org)**. The public site stays a plain, static, read-only page.

## How it works

```
Nicole edits in Pages CMS  ──>  saves to _data/content.yml (a commit on main)
                                     │
GitHub Actions builds with Jekyll <─┘  index.html is filled in from content.yml
                                     │
Live site updates in ~1 minute    <──┘
```

| File | What it is |
|---|---|
| `_data/content.yml` | **All the words and photo paths** on the page. This is what the editor changes |
| `.pages.yml` | Pages CMS config: the editing form she sees (sections, labels, help text). Only fields listed here are editable |
| `index.html` | The page template (layout and markup). Pulls text from `content.yml` using Liquid tags like `{{ c.about.heading }}` |
| `_includes/img.html` | Small helper that turns `/images/x.jpg` into a relative path, so images work with or without a custom domain |
| `_config.yml` | Jekyll settings. Keeps `README.md`, `intro.md` and `Tharepist Websites/` off the public site |
| `.github/workflows/pages.yml` | Builds and publishes the site on every push to main (including her saves) |
| `Gemfile`, `Gemfile.lock`, `.ruby-version` | Ruby and Jekyll versions, shared by the local preview and the live build |
| `styles.css` | Colors, fonts, layout, scroll behavior. Colors and fonts are at the top in `:root` |
| `script.js` | Mobile menu, scroll animations, side dots, footer year |
| `admin/index.html` | Shortcut: `yoursite/admin` redirects to the Pages CMS editor |
| `images/` | Photos. Images she uploads in the editor land here too |

**Rule of thumb:** change the *words* in `content.yml` (or through the editor), change the *layout* in `index.html`.

## One-time setup (developer)

1. **GitHub Pages:** repo **Settings > Pages > Build and deployment**, set **Source** to **GitHub Actions**. The workflow in `.github/workflows/pages.yml` then builds and publishes on every push to main. Check progress in the **Actions** tab.
2. **Pages CMS:** go to [app.pagescms.org](https://app.pagescms.org), sign in with a GitHub account that has write access to this repo, install the Pages CMS GitHub App on the repo when asked, then open the repo. It reads `.pages.yml` automatically.
3. **Invite Nicole:** in the project, open **Collaborators > Invite collaborator** and enter her email. She gets an email link and signs in with that address. She does **not** need a GitHub account. Tip: invite a second address of your own first to see exactly what she'll see.
4. **Contact:** there's no form service. The contact card has an "Email me" button (opens the visitor's own email app, addressed to her), her address with a Copy button, and a Call button. All its wording is editable under **Contact**.

## For Nicole: editing the site

1. Go to **yoursite/admin** (or [app.pagescms.org](https://app.pagescms.org)) and sign in with your email.
2. Open **Website text & photos**. Each part of the page has its own section: Top of page, About, How I help, and so on.
3. Make your changes and press **Save**. The live site updates in about a minute. Refresh the page to see it.

- Text boxes with a toolbar support **bold**, *italics* and links.
- To change a photo, click it and upload a new one.
- Items in lists (FAQs, insurance plans, cards) can be added, removed and dragged into a new order.
- Leaving phone, email or hours empty hides that line.
- Every save is kept in the history, so any mistake can be undone. Just ask.

## Still to fill in

Placeholders in double square brackets are still in `content.yml`. Fill them in through the editor, or search the repo for `[[`:

- [x] License number (11939, from her Psychology Today profile)
- [ ] Portrait photo (**Top of page > Portrait photo**). Until it's uploaded, a dashed "Photo goes here" box shows
- [x] Phone: (443) 273-5333, from Psychology Today. Confirm it's her own line, not a Psychology Today forwarding number
- [x] Email: nicoleckennedy.therapy@gmail.com
- [ ] Office hours and reply time (**Contact**)
- [ ] FAQ answers: involving parents in teen therapy, and cancellation policy
- [x] Self-pay rate ($140) and payment methods
- [ ] Confirm insurance list: which plans is she in network with *directly*? If her in-network status came through Headway, it may not apply without it. (Psychology Today also lists Kaiser as out-of-network and doesn't list Cigna.)
- [ ] Optional: an eating disorder helpline in the footer, after confirming the number is current

## Things to review before going live

- **Clinical wording.** The generic copy (services, concerns, steps, warning signs, FAQs) is a starting point. She should read all of it and edit it to reflect her practice and her professional board's advertising rules.
- **Privacy.** There's no contact form, so messages go straight from the visitor's email to her Gmail with no third-party form service in between. Regular Gmail still isn't set up for protected health information, which is why the page asks people not to email health details. If she wants HIPAA-compliant email, Google Workspace offers a business associate agreement (BAA).
- **Crisis numbers.** 988 and 911 are in the footer. Verify any other helpline number before adding it.
- **Photos and text.** Use only her own photo and writing, not material from other sites.
- **Testimonials.** This version leaves them out on purpose. Many licensing boards restrict therapist testimonials, so check her board's rules before adding any.

## Developer notes

- **Adding an editable field:** add the value to `_data/content.yml`, use it in `index.html` (e.g. `{{ c.contact.heading | escape }}`), and add a matching field to `.pages.yml`. A key that isn't in `.pages.yml` may be dropped the next time she saves, so add all three.
- **Plain vs formatted text:** `string`/`text` fields are output with `| escape`. `rich-text` fields are stored as Markdown and output with `| markdownify`.
- **Removing a panel:** delete its `<section>` in `index.html`, its links in the nav and in `<nav class="dots">`, and its section in `.pages.yml` and `content.yml`.
- **Previewing locally:** opening `index.html` directly shows raw `{{ }}` tags, because Jekyll has to build it. With Ruby installed ([RubyInstaller](https://rubyinstaller.org), "with Devkit"), run `bundle install` once, then `bundle exec jekyll serve` and open http://localhost:4000. It rebuilds whenever you save a file (restart it after editing `_config.yml`).
- **Local and live builds match:** both use the Ruby version in `.ruby-version` and the gem versions in `Gemfile.lock`. To update everything, run `bundle update`, check the preview, then commit `Gemfile.lock`. To move to a newer Ruby, install it and change `.ruby-version`. (We don't use GitHub's built-in Pages builder or the `github-pages` gem, which are stuck on Jekyll 3.10 and Ruby 3.x.)
- **Liquid gotcha:** variables set inside `_includes/` files are shared with the whole page, so give them unique names (e.g. `img_path`, not `p`).
- **Front matter:** the `---` lines at the top of `index.html` must stay. Without them GitHub Pages serves the template unprocessed.

## Stock photos

Free stock photos (Unsplash and Pexels) are saved in `images/`. Credits are in an HTML comment above the footer in `index.html`. Every background and card photo can be swapped in the editor. Pick calm, bright, landscape photos for backgrounds. The "Insurance & FAQs" panel has no photo on purpose, so the answers are easy to read.

## Adjusting the scrolling

- **Turn off snapping:** in `styles.css`, delete the `html { scroll-snap-type: y mandatory; }` rule (it's near the top, inside a `@media` block).
- **Turn off the fade-in motion:** in `styles.css`, delete the `.js .reveal` and `.js .panel.in-view .reveal` rules.
- Visitors who have "reduce motion" turned on in their device settings automatically get no animation.
