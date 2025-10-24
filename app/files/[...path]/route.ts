/* eslint-disable @typescript-eslint/no-explicit-any */
// app/files/[...path]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createReadStream, existsSync } from "node:fs";
import { stat } from "node:fs/promises";
import { join } from "node:path";
import mime from "mime";

const ROOT = join(process.cwd(), "storage", "uploads");

export async function GET(
  _req: NextRequest,
  ctx: { params: Promise<{ path: string[] }> } // params is a Promise in Next 15
) {
  const { path } = await ctx.params;

  // Sanitize each segment to prevent path traversal
  const safeParts = path.map((p) => p.replace(/[^A-Za-z0-9._-]/g, "_"));
  const filePath = join(ROOT, ...safeParts);

  if (!existsSync(filePath)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const st = await stat(filePath);
  const stream = createReadStream(filePath);
  const contentType = mime.getType(filePath) || "application/octet-stream";

  return new NextResponse(stream as any, {
    status: 200,
    headers: {
      "content-type": contentType,
      "content-length": String(st.size),
      "content-disposition": `inline; filename="${safeParts.at(-1)}"`,
      "Cache-Control": "public, max-age=31536000", // Cache images up to 1 year
    },
  });
}
