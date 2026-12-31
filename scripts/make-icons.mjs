// Rebuilds the favicon set from public/logo.png. Run: node scripts/make-icons.mjs
import fs from "node:fs";
import sharp from "sharp";

const logo = await sharp("public/logo.png").trim().png().toBuffer();

const render = async (size, { background, fill = 0.94 } = {}) => {
  const inner = Math.round(size * fill);
  const pad = Math.floor((size - inner) / 2);
  const padded = await sharp(logo)
    .resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({ top: pad, left: pad, bottom: size - inner - pad, right: size - inner - pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toBuffer();
  // Separate pass: sharp flattens before it pads.
  return background ? sharp(padded).flatten({ background }).png({ compressionLevel: 9 }).toBuffer() : padded;
};

for (const size of [96, 192, 512]) fs.writeFileSync(`public/icon-${size}.png`, await render(size));
// iOS paints transparent icons black, so this one gets the site's dark background.
fs.writeFileSync("public/apple-touch-icon.png", await render(180, { background: { r: 15, g: 15, b: 18 }, fill: 0.78 }));

// favicon.ico: an ICO container holding 16, 32 and 48px PNGs.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((s) => render(s)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
images.forEach((img, i) => {
  const at = 6 + 16 * i;
  header.writeUInt8(sizes[i], at);
  header.writeUInt8(sizes[i], at + 1);
  header.writeUInt16LE(1, at + 4);
  header.writeUInt16LE(32, at + 6);
  header.writeUInt32LE(img.length, at + 8);
  header.writeUInt32LE(offset, at + 12);
  offset += img.length;
});
fs.writeFileSync("public/favicon.ico", Buffer.concat([header, ...images]));
