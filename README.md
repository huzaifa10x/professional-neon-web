# Professional Neon – website

The new site for [professionalneon.ae](https://professionalneon.ae/), built with Next.js (App Router) and Tailwind CSS from the "Professional neon new Ui" Figma design.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production build
```

## Where things live

| Path | What |
| --- | --- |
| `src/content/home.ts` | All homepage copy. Taken word for word from the live homepage, which already ranks — change with care. |
| `src/content/about.ts` | About Us copy (from the live page; the two column headings and the fourth "strength" card are new from the design). |
| `src/content/portfolio.ts` | The 16 `/portfolio/…/` pages: title, text and gallery, taken from the live pages. One template renders them all (`src/app/portfolio/[slug]/page.tsx`). |
| `src/app/contact-us/` | Contact page and the form's server action. |
| `src/lib/site.ts` | Phone numbers, email, socials, main menu and footer links. |
| `src/app/page.tsx` | Homepage metadata (title, description, canonical, Open Graph) and structured data (JSON-LD). |
| `src/components/home/` | Homepage sections. `HeroSlider.tsx` is the banner slider. |
| `src/components/layout/` | Top bar, header, service bar, footer. |
| `src/components/pages/` | Inner-page pieces: banner + breadcrumb, stats band, gallery slider, contact form. |
| `public/images/` | Images. Hero banners are the same images used on the live homepage slider. |

## SEO notes

- URLs keep the WordPress trailing slash (`/about-us/`) so existing links and rankings carry over.
- Each page sets its own `alternates.canonical`; `metadataBase` is `https://professionalneon.ae`.
- `robots.txt` and `sitemap.xml` are generated from `src/app/robots.ts` and `src/app/sitemap.ts`. The sitemap's `lastmod` comes from `sitemap.routes.mjs`, which `dynamic-sitemap scan` refreshes on every build: commit it.
- On `*.vercel.app` (staging) every response carries `X-Robots-Tag: noindex, nofollow`. robots.txt does not block staging, so Google can see that header and its testing tools (Rich Results Test, URL Inspection) can fetch staging pages.
- Old WordPress URLs (pages, feeds, sitemaps, attachment pages) 301 to their new pages: see `redirects()` in `next.config.ts`.

### Google Tag Manager and Search Console

| Variable | What it is |
| --- | --- |
| `NEXT_PUBLIC_GTM_ID` | GTM container. Defaults to `GTM-T9P9W9Z9`, the one the WordPress site uses; set it empty to turn GTM off. It never loads on `*.vercel.app`. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Search Console HTML-tag token. Defaults to the site's current token (set in `src/app/layout.tsx`). |

## Hero slider

On a slide change the current text fades out, the background cross-fades (with a slow zoom), and then the new text animates in line by line. Timings are at the top of `HeroSlider.tsx`. Only the first banner is downloaded on page load; the others load just before they are shown. Motion is reduced for visitors who ask for it.

## Contact form

Every form on the site is the one `InquiryForm` component (`src/components/forms/InquiryForm.tsx`), so they all share the same validation, CAPTCHA and submission. Field rules and the API call are in `src/lib/inquiry.ts`.

Messages are posted from the browser to the 10X CMS form `contact-form`: `POST ${NEXT_PUBLIC_CMS_API}/forms/contact-form/submit` with JSON `{ name, email, phone, message }`. A 422 answer lists field errors (`{ success: false, message, errors: { field: [..] } }`); the form shows the first one. The CMS only accepts requests from the origins allowed in its CORS settings (currently `https://professionalneon.ae` and `http://localhost:3000`).

| Variable | What it is |
| --- | --- |
| `NEXT_PUBLIC_CMS_API` | `https://cms.10xksa.com/company/57492545/api` (also the default in `src/lib/inquiry.ts`). Put it in `.env.local` and in the host's environment settings. |

Use it anywhere with `<InquiryForm />`. Optional props: `variant` (`"default"` card style with icons, `"compact"`, or `"dark"` for dark sections), `title`, `submitLabel` and `className`.

### CAPTCHA

The form uses Google reCAPTCHA v2 ("I'm not a robot" checkbox), loaded straight from Google with no extra package. Create a v2 checkbox key at https://www.google.com/recaptcha/admin, add every domain the site runs on, then set:

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | The reCAPTCHA v2 **site** key (public) |

It is read at build time, so rebuild after setting it. While it is empty the CAPTCHA is turned off and the form submits without it. Once set, the form can't be sent until the box is ticked.

The checkbox is checked in the browser only: the endpoint's request format has no field for the CAPTCHA token, so the WordPress side doesn't verify it.

## WordPress uploads

Every image, PDF and video the site used to load from WordPress is now stored in `public/wp-content/uploads/`, under the same path it had on WordPress. Pages link to `/wp-content/uploads/…` on this site, so old links to those files (from Google Images, backlinks or shared PDFs) keep working after the domain moves here.

If you add content that points at a new `/wp-content/uploads/…` file, copy it in with:

```bash
npm run fetch:wp-uploads
```

The script finds every `/wp-content/uploads/` path in `src/`, downloads the missing ones from professionalneon.ae and skips files already copied. Commit the new files. It only works while WordPress still serves the domain.
