# Portfolio Website Template — HTML, CSS & JavaScript

A **free, responsive portfolio website** template in plain **HTML, CSS & JavaScript**: a clean developer portfolio with 4 pages, **dark mode** and no build step.
Download it, change the text, and publish your own site in an afternoon.

![Portfolio Website Template, home page in light mode](screenshot.png)

**[Live demo](https://skygitig.github.io/portfolio-website-template/)** · **[Download ZIP](https://github.com/skygitIG/portfolio-website-template/archive/refs/heads/main.zip)**

---

## Features

- **4 pages + 404**: Home, Projects, About, Contact
- **Responsive and mobile-first**, tested from 360 px phones to 1440 px desktops
- **Dark / light mode** that follows the visitor's system setting, remembers their choice and never flashes the wrong theme on load
- **Project filters** (All / Web / App / Design) in a few lines of vanilla JS
- **Working contact form** through [Formspree](https://formspree.io), no backend needed
- **Accessible**: semantic HTML, skip link, visible focus styles, keyboard-friendly mobile menu, WCAG AA colours
- **SEO-ready**: unique titles and descriptions, Open Graph and Twitter cards, canonical links, SVG favicon
- **Subtle scroll animations**, switched off automatically for people who prefer reduced motion
- **Easy theming**: every colour, font, radius and spacing value is a CSS variable at the top of one file
- **No frameworks, no npm, no build step.** Open `index.html` and it works.

## Pages included

| Page | File | What's on it |
|---|---|---|
| Home | `index.html` | Hero, featured projects, services, skills, testimonials, call to action |
| Projects | `projects.html` | Filterable grid of 9 project cards with tags and Live / Code links |
| About | `about.html` | Bio, experience timeline, grouped skills, tools, "how I work", résumé button |
| Contact | `contact.html` | Contact form, contact details, social links, FAQ, "Open to work" badge |
| Not found | `404.html` | Friendly 404 page with links back home |

## Quick start

1. **Get the files.** Either:
   - [Download the ZIP](https://github.com/skygitIG/portfolio-website-template/archive/refs/heads/main.zip) and unzip it, or
   - clone it:
     ```bash
     git clone https://github.com/skygitIG/portfolio-website-template.git
     ```
2. **Open `index.html`** in your browser. That's it, nothing to install.

> Tip: for live reloading while you edit, use the free **Live Server** extension in VS Code.

## Project structure

```
├── index.html          Home
├── projects.html       Projects
├── about.html          About
├── contact.html        Contact
├── 404.html            Not found
├── favicon.svg
└── assets/
    ├── css/style.css   All styles (theme settings at the top)
    ├── js/main.js      Theme toggle, menu, filters, form, animations
    └── img/            SVG placeholders + og-image.png
```

## Customise

### 1. Colours

Open `assets/css/style.css`. Everything you need is in **section 1, Theme settings**, at the top:

```css
:root {
  --accent: #2563eb;        /* change this to re-colour the whole site */
  --accent-hover: #1d4ed8;
  --bg: #f7f8fb;
  --text: #0f172a;
  /* ... */
}

[data-theme="dark"] {
  --accent: #7aa2ff;        /* lighter accent for dark mode */
  /* ... */
}
```

Change `--accent` in both blocks and every button, link and highlight follows. If you pick a new accent, check its contrast against white (and against the dark background for the dark version) with a tool like [WebAIM's contrast checker](https://webaim.org/resources/contrastchecker/).

### 2. Fonts

The template uses **Sora** for headings and **Inter** for body text, both from Google Fonts.

1. Pick fonts on [Google Fonts](https://fonts.google.com) and copy the `css2?family=...` URL.
2. Replace the URL in the two `fonts.googleapis.com` lines in the `<head>` of each page.
3. Update `--font-heading` and `--font-body` in `style.css`.

Prefer no external requests? Delete the font `<link>` lines; the system font stack takes over automatically.

### 3. Text and images

- **Name and text:** search for `Riya Sharma` across the HTML files and replace it with your own name, then edit the copy on each page.
- **Profile photo:** replace `assets/img/avatar.svg` with your photo (for example `assets/img/me.jpg`), then update the `src`, `width` and `height` of the `<img>` on `index.html` and `about.html`.
- **Social image:** replace `assets/img/og-image.png` (1200 × 630 px). It's what shows when your site is shared on social media.
- **SEO:** each page has its own `<title>`, meta description, canonical link and Open Graph tags in the `<head>`. Change the URLs from `https://skygitig.github.io/portfolio-website-template/` to your own domain.
- **Résumé:** put your PDF in the project (for example `assets/resume.pdf`) and point the "Download résumé" button on `about.html` to it.

### 4. Projects

Each project is one `<article class="card project-card">` block in `projects.html` (and the first three are repeated on `index.html`):

```html
<article class="card project-card reveal" data-category="web">
  <div class="project-thumb">
    <img src="assets/img/project-pulse.svg" alt="Preview of the Pulse Analytics project" width="800" height="500" loading="lazy">
  </div>
  <div class="project-body">
    <p class="project-cat">Web</p>
    <h2>Pulse Analytics</h2>
    <p>One-line summary of the project.</p>
    <ul class="tag-list" aria-label="Built with"><li>JavaScript</li><li>CSS Grid</li></ul>
    <div class="project-links">
      <a class="link-arrow" href="https://your-live-site.com">Live ...</a>
      <a class="link-arrow" href="https://github.com/you/repo">Code ...</a>
    </div>
  </div>
</article>
```

- Copy a block to add a project, delete one to remove it.
- `data-category` must be `web`, `app` or `design` so the filters work. To add a new category, add a button such as `<button class="filter-btn" type="button" data-filter="mobile" aria-pressed="false">Mobile</button>` and use `data-category="mobile"` on the cards.
- Screenshots work best at an **8:5 ratio** (for example 1600 × 1000 px).

### 5. Contact form (Formspree, 3 steps)

The form posts to [Formspree](https://formspree.io), a free service that emails you each message, so you don't need a server.

1. **Create a free account** at [formspree.io](https://formspree.io) and click **New form**.
2. **Copy your form ID.** Your endpoint looks like `https://formspree.io/f/abcdwxyz`, and the ID is the last part.
3. **Paste it into `contact.html`**, replacing `YOUR_FORM_ID`:
   ```html
   <form ... action="https://formspree.io/f/abcdwxyz" method="POST" data-contact-form>
   ```

Done. Messages are sent in the background and the visitor sees a success or error message without leaving the page. Until you add your ID, the form runs in demo mode and shows a friendly note instead of sending.

**Alternative: Netlify Forms.** If you host on Netlify, delete the `action` attribute, add `name="contact" data-netlify="true"` to the `<form>`, and remove `data-contact-form` so the page submits normally. Netlify collects submissions in your dashboard.

## Deploy

All three options below are free for personal sites.

### GitHub Pages
1. Create a new repository on GitHub and push these files to the `main` branch.
2. Go to **Settings → Pages**, choose **Deploy from a branch**, then select `main` and `/ (root)`.
3. After a minute your site is live at `https://<username>.github.io/<repo-name>/`.

### Netlify
1. Sign in at [netlify.com](https://www.netlify.com) and choose **Add new site → Deploy manually**.
2. Drag and drop the project folder onto the page.
3. Your site is live. Connect a custom domain under **Domain settings** if you like.

### Vercel
1. Push the project to GitHub.
2. At [vercel.com](https://vercel.com), click **Add New → Project** and import the repository.
3. Leave the framework preset on **Other**, with no build command, and click **Deploy**.

> The 404 page sets its own base URL so its links and styles work at any missing address. On GitHub Pages project sites it uses `/<repo-name>/`; everywhere else it uses `/`.

## Browser support

Works in all modern browsers (Chrome, Edge, Firefox, Safari) on desktop and mobile.

## Credits

- Design and code: **[CodeWithSky](https://codewithsky.com)**
- Fonts: [Sora](https://fonts.google.com/specimen/Sora) and [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts (SIL Open Font License)
- All illustrations, icons and project images are original SVGs made for this template
- "Riya Sharma" and all companies and testimonials in the demo are fictional placeholders

> Free to use for personal and commercial projects. Please keep the small footer credit — it helps CodeWithSky keep making free templates. 🙏

More free templates: **[codewithsky.com/website-templates](https://codewithsky.com/website-templates/)** · Instagram: [@skygitig](https://www.instagram.com/skygitig/)

## License

[MIT](LICENSE) © 2026 CodeWithSky
