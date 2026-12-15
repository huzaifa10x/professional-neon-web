// Copies every WordPress upload the site references (images, PDFs) from the live
// WordPress site into public/wp-content/uploads/, keeping the original paths.
// The pages link to /wp-content/uploads/... on this site, so those files (and old
// links to them from search engines and other sites) keep working after the domain
// moves here. Files already copied are skipped.   npm run fetch:wp-uploads
import fs from "node:fs/promises";
import path from "node:path";

const ORIGIN = "https://professionalneon.ae";
const PREFIXES = {
  WP_UPLOADS: "/wp-content/uploads/2022/11",
  THUMBS: "/wp-content/uploads/elementor/thumbs",
  WP: "/wp-content/uploads",
};

async function* walk(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(tsx?|mjs)$/.test(e.name)) yield p;
  }
}

const paths = new Set();
for await (const file of walk("src")) {
  const text = await fs.readFile(file, "utf8");
  for (const m of text.matchAll(/\/wp-content\/uploads\/[^"'`\s)]+\.(?:jpe?g|png|webp|gif|svg|pdf|mp4)/gi)) paths.add(m[0]);
  for (const m of text.matchAll(/\$\{(WP_UPLOADS|THUMBS|WP)\}(\/[^"'`\s)]+)/g)) {
    if (PREFIXES[m[1]]) paths.add(PREFIXES[m[1]] + m[2]);
  }
}

let copied = 0;
const failed = [];
const queue = [...paths];
async function worker() {
  while (queue.length) {
    const urlPath = queue.shift();
    const dest = path.join("public", decodeURIComponent(urlPath));
    try {
      await fs.access(dest);
      continue;
    } catch {}
    const res = await fetch(ORIGIN + urlPath);
    if (!res.ok) {
      failed.push(`${res.status} ${urlPath}`);
      continue;
    }
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.writeFile(dest, Buffer.from(await res.arrayBuffer()));
    copied++;
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
console.log(`${paths.size} files referenced, ${copied} copied${failed.length ? `, ${failed.length} failed:\n${failed.join("\n")}` : "."}`);
if (failed.length) process.exitCode = 1;
