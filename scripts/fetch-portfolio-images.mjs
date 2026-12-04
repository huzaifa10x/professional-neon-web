// Copies the portfolio gallery images from the live WordPress site into
// public/images/portfolio/<slug>/ so the new site no longer depends on WordPress.
// Run once before switching the domain:  npm run fetch:portfolio
import fs from "node:fs/promises";
import path from "node:path";

const source = await fs.readFile(new URL("../src/content/portfolio.ts", import.meta.url), "utf8");
const json = source.slice(source.indexOf("= [") + 2, source.indexOf("];") + 1);
const pages = JSON.parse(json);

let done = 0;
let failed = 0;
for (const page of pages) {
  const dir = path.join("public", "images", "portfolio", page.slug);
  await fs.mkdir(dir, { recursive: true });
  for (const { src } of page.gallery) {
    const file = path.join(dir, path.basename(new URL(src).pathname));
    try {
      await fs.access(file);
      continue; // already copied
    } catch {}
    const res = await fetch(src);
    if (!res.ok) {
      console.error(res.status, src);
      failed++;
      continue;
    }
    await fs.writeFile(file, Buffer.from(await res.arrayBuffer()));
    done++;
  }
}
console.log(`Copied ${done} images${failed ? `, ${failed} failed` : ""}.`);
