import { servePublicHtml } from "@/lib/serve-html";

export const dynamic = "force-static";

export function GET() {
  return servePublicHtml("charity-services.html");
}
