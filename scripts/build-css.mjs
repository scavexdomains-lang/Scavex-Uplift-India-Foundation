import fs from "node:fs";
import path from "node:path";
import postcss from "postcss";
import tailwindcss from "@tailwindcss/postcss";

const root = process.cwd();
const inputPath = path.join(root, "src/styles/site-input.css");
const outputDir = path.join(root, "public/css");
const outputPath = path.join(outputDir, "site.css");

const css = fs.readFileSync(inputPath, "utf8");
const result = await postcss([tailwindcss()]).process(css, {
  from: inputPath,
  to: outputPath,
});

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, result.css, "utf8");
console.log(`Compiled CSS to public/css/site.css (${(result.css.length / 1024).toFixed(1)} KB)`);
