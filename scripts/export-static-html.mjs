import fs from "node:fs";
import path from "node:path";

const sourceDir = path.join(process.cwd(), ".next", "server", "app");
const outDir = path.join(process.cwd(), "static-html");

const pages = [
  "index.html",
  "about.html",
  "charity-services.html",
  "funds-and-donations.html",
  "join-with-us.html",
  "gallery.html",
  "contact-us.html",
  "policies.html",
];

fs.mkdirSync(outDir, { recursive: true });

for (const file of pages) {
  const src = path.join(sourceDir, file);
  const dst = path.join(outDir, file);
  if (!fs.existsSync(src)) {
    throw new Error(`Expected static HTML page not found at ${src}. Run "npm run build" first.`);
  }
  fs.copyFileSync(src, dst);
  console.log(`Exported static SEO HTML: static-html/${file} (${Math.round(fs.statSync(dst).size / 1024)} KB)`);
}
