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
- `robots.txt` and `sitemap.xml` are generated from `src/app/robots.ts` and `src/app/sitemap.ts`. Add each page to the sitemap as it is migrated.

## Hero slider

On a slide change the current text fades out, the background cross-fades (with a slow zoom), and then the new text animates in line by line. Timings are at the top of `HeroSlider.tsx`. Only the first banner is downloaded on page load; the others load just before they are shown. Motion is reduced for visitors who ask for it.

## Contact form

The form on `/contact-us/` emails each message through [Resend](https://resend.com). Set these environment variables where the site is hosted:

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | API key from Resend |
| `CONTACT_FROM` | Sender address on a domain verified in Resend, e.g. `Website <website@professionalneon.ae>` |
| `CONTACT_TO` | Optional. Where messages go; defaults to info@professionalneon.com |

Without them the form shows an error asking the visitor to email or call instead.

## Portfolio images (do this before launch)

The portfolio galleries still load their photos from the WordPress site (`/wp-content/uploads/…`). Before pointing the domain at this site, copy them here once:

```bash
npm run fetch:portfolio
```

The pages then use the local copies in `public/images/portfolio/` automatically. Commit them.
