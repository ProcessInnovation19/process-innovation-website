import { createCipheriv, randomBytes } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { brotliCompress } from "node:zlib";
import { promisify } from "node:util";

const [inputFile] = process.argv.slice(2);
const key = Buffer.from(process.env.HWP_QUOTE_KEY ?? "", "base64");

if (!inputFile || key.length !== 32) {
  console.error("Pass the local HTML file path and provide a 32-byte Base64 key via HWP_QUOTE_KEY.");
  process.exitCode = 1;
} else {
  const compress = promisify(brotliCompress);
  const compressed = await compress(await readFile(inputFile));
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const ciphertext = Buffer.concat([cipher.update(compressed), cipher.final()]);
  const asset = Buffer.concat([iv, cipher.getAuthTag(), ciphertext]);
  await writeFile(new URL("../src/server/preventivatore-hwp.bin", import.meta.url), asset);
}
