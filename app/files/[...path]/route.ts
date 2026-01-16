// app/files/[...path]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createReadStream, existsSync } from "node:fs";
import { stat } from "node:fs/promises";
import { join, resolve, sep } from "node:path";
import { Readable } from "node:stream";
import mime from "mime";

export const runtime = "nodejs";

const ROOT = join(process.cwd(), "storage", "uploads");

export async function GET(
  _req: NextRequest,
  ctx: { params: Promise<{ path: string[] }> }
) {
  const { path } = await ctx.params;

  const joined = join(ROOT, ...path);
  const resolved = resolve(joined);

  // block path traversal without renaming
  if (!resolved.startsWith(resolve(ROOT) + sep)) {
    return new NextResponse("Bad Request", { status: 400 });
  }

  if (!existsSync(resolved)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const st = await stat(resolved);
  const nodeStream = createReadStream(resolved);
  const webStream = Readable.toWeb(nodeStream) as ReadableStream;

  return new NextResponse(webStream, {
    headers: {
      "Content-Type": mime.getType(resolved) || "application/octet-stream",
      "Content-Length": String(st.size),
      "Cache-Control": "public, max-age=31536000",
    },
  });
}
