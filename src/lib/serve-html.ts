import fs from "node:fs";
import path from "node:path";

/**
 * Reads a pre-built standalone HTML5 page from public/ and returns it
 * with explicit text/html headers for static edge prerendering.
 */
export function servePublicHtml(filename: string): Response {
  const filePath = path.join(process.cwd(), "public", filename);
  const html = fs.readFileSync(filePath, "utf8");
  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  });
}
