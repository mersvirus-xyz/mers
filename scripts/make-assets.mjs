// Makes every icon from one square logo.
//   npm run assets                 uses art/logo.svg
//   npm run assets -- my-logo.png  uses your own file (square, 512 px or more)
import fs from "node:fs";
import sharp from "sharp";

const src = process.argv[2] ?? "art/logo.svg";
const input = fs.readFileSync(src);
const at = (n) => sharp(input, { density: 300 }).resize(n, n, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } });

fs.mkdirSync("public/brand", { recursive: true });
await at(512).webp({ quality: 92 }).toFile("public/brand/logo-v2.webp");
await at(512).png({ palette: true }).toFile("src/app/icon.png");
await sharp({ create: { width: 180, height: 180, channels: 4, background: "#ffffff" } }).composite([{ input: await at(140).png().toBuffer() }]).png().toFile("src/app/apple-icon.png");

// favicon.ico holding 16, 32 and 48 px PNG images.
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((n) => at(n).png().toBuffer()));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((n, i) => {
  const p = 6 + i * 16;
  head.writeUInt8(n, p);
  head.writeUInt8(n, p + 1);
  head.writeUInt16LE(1, p + 4);
  head.writeUInt16LE(32, p + 6);
  head.writeUInt32LE(pngs[i].length, p + 8);
  head.writeUInt32LE(offset, p + 12);
  offset += pngs[i].length;
});
fs.writeFileSync("src/app/favicon.ico", Buffer.concat([head, ...pngs]));
console.log(`icons made from ${src}`);
