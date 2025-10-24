/* eslint-disable @typescript-eslint/no-explicit-any */
// lib/local/uploadDynamic.ts
"use server";

import { writeFile, mkdir, unlink } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, basename } from "node:path";
import crypto from "node:crypto";

const baseDir = join(process.cwd(), "storage", "uploads");

function sanitizeFilename(input: string) {
  const base = basename(input);
  const safe = base.replace(/[^\w.-]/g, "_").slice(0, 100);
  return `${Date.now()}-${crypto.randomUUID()}-${safe || "file"}`;
}

export async function uploadLocally({
  buffer,
  name,
  folder,
}: {
  buffer: Buffer;
  name: string;
  folder: "brands" | "products" | "categories" | "subcategories";
}) {
  try {
    const targetDir = join(baseDir, folder);

    if (!existsSync(targetDir)) {
      await mkdir(targetDir, { recursive: true });
    }

    const fileName = sanitizeFilename(name);
    const filePath = join(targetDir, fileName);

    await writeFile(filePath, buffer);

    const url = `/files/${folder}/${encodeURIComponent(fileName)}`;

    return url;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

// Unified uploadFile: always returns array of URLs
export async function uploadFile(
  fileOrFiles: File | File[],
  folder: "brands" | "products" | "categories" | "subcategories"
): Promise<{ success: boolean; urls: string[]; message?: string }> {
  try {
    if (
      !fileOrFiles ||
      (Array.isArray(fileOrFiles) && fileOrFiles.length === 0)
    ) {
      throw new Error("لم يتم رفع أي ملف.");
    }

    const filesArray = Array.isArray(fileOrFiles) ? fileOrFiles : [fileOrFiles];

    const urls = await Promise.all(
      filesArray.map(async (file) => {
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const url = await uploadLocally({ buffer, name: file.name, folder });
        return url;
      })
    );

    return { success: true, urls };
  } catch (error: any) {
    return {
      success: false,
      urls: [],
      message: `خطأ في الرفع: ${error.message}`,
    };
  }
}

// Delete single or multiple files by URL(s)
export async function deleteFileIfExists(
  urls: string | string[]
): Promise<void> {
  // Always handle an array
  const urlArray = Array.isArray(urls) ? urls : [urls];

  for (const relUrl of urlArray) {
    try {
      const parts = relUrl.split("/").filter(Boolean);
      // Expect ['files', 'brands', ...] etc.
      if (parts.length < 3 || parts[0] !== "files") continue;

      const folder = parts[1];
      const fileName = decodeURIComponent(parts.slice(2).join("/"));

      if (!folder || !fileName) continue;

      const filePath = join(baseDir, folder, fileName);

      if (existsSync(filePath)) {
        await unlink(filePath);
      }
    } catch (err) {
      console.error("Error deleting file:", err);
    }
  }
}
