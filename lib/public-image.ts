import fs from "fs";
import path from "path";
import { createHash } from "crypto";

/** Width and height from a PNG or JPEG header. Goes by content: some .png files here hold JPEG data. */
function readSize(buf: Buffer): { width: number; height: number } | null {
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  if (buf.length > 4 && buf.readUInt16BE(0) === 0xffd8) {
    let i = 2;
    while (i + 9 < buf.length && buf[i] === 0xff) {
      const marker = buf[i + 1];
      const isFrame =
        marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
      if (isFrame) {
        return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
      }
      i += 2 + buf.readUInt16BE(i + 2);
    }
  }
  return null;
}

/**
 * Server only. For an image in /public, returns its real size (so the page
 * reserves the right space) and a src with a version taken from the file's
 * content. Images are cached for a year, so replacing a file under the same
 * name only reaches returning visitors because this version changes.
 */
export function publicImage(src: string): { src: string; width?: number; height?: number } {
  if (!src.startsWith("/") || src.includes("?")) return { src };
  try {
    const buf = fs.readFileSync(path.join(process.cwd(), "public", src));
    const version = createHash("sha1").update(buf).digest("hex").slice(0, 8);
    return { src: `${src}?v=${version}`, ...(readSize(buf) ?? {}) };
  } catch {
    return { src };
  }
}
