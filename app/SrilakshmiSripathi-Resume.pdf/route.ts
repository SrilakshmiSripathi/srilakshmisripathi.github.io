import { readFileSync } from "node:fs";
import { join } from "node:path";

export const dynamic = "force-static";

export function GET() {
  const data = readFileSync(join(process.cwd(), "assets", "SrilakshmiSripathi.pdf"));
  return new Response(data, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Length": String(data.length),
      "Content-Disposition": 'attachment; filename="SrilakshmiSripathi.pdf"',
      "Cache-Control": "public, max-age=86400",
    },
  });
}
