import fs from "node:fs";
import path from "node:path";

/**
 * Gallery images still live on the WordPress site. Once `npm run fetch:portfolio`
 * has copied an image to public/images/portfolio/<slug>/, the local copy is used instead,
 * so the pages keep working after the domain moves to this site.
 */
export function galleryImageSrc(slug: string, remoteSrc: string) {
  const file = path.basename(new URL(remoteSrc).pathname);
  const local = `/images/portfolio/${slug}/${file}`;
  return fs.existsSync(path.join(process.cwd(), "public", local)) ? local : remoteSrc;
}
