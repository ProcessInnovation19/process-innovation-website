import { createDecipheriv } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { promisify } from "node:util";
import { brotliDecompress } from "node:zlib";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const privateHeaders = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
};

const decompress = promisify(brotliDecompress);

export async function GET(request: Request) {
  const {
    VERCEL_ENV,
    VERCEL_TARGET_ENV,
    VERCEL_GIT_COMMIT_REF,
    VERCEL_BRANCH_URL,
    VERCEL_URL,
    HWP_QUOTE_KEY,
  } = process.env;
  const host = request.headers.get("host")?.toLowerCase();
  if (
    VERCEL_ENV !== "preview" ||
    (VERCEL_TARGET_ENV !== undefined && VERCEL_TARGET_ENV !== "preview") ||
    VERCEL_GIT_COMMIT_REF !== "develop" ||
    !host?.endsWith(".vercel.app") ||
    (host !== VERCEL_BRANCH_URL && host !== VERCEL_URL) ||
    !HWP_QUOTE_KEY
  ) {
    return new Response(null, { status: 404, headers: privateHeaders });
  }

  try {
    const key = Buffer.from(HWP_QUOTE_KEY, "base64");
    const asset = await readFile(join(process.cwd(), "src/server/preventivatore-hwp.bin"));
    // Archive format: 12-byte IV, 16-byte authentication tag, then ciphertext.
    const decipher = createDecipheriv("aes-256-gcm", key, asset.subarray(0, 12));
    decipher.setAuthTag(asset.subarray(12, 28));
    const compressed = Buffer.concat([decipher.update(asset.subarray(28)), decipher.final()]);
    const html = await decompress(compressed);
    return new Response(new Uint8Array(html), {
      headers: {
        ...privateHeaders,
        "Content-Type": "text/html; charset=utf-8",
        "Content-Security-Policy":
          "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
      },
    });
  } catch {
    return new Response(null, { status: 404, headers: privateHeaders });
  }
}
