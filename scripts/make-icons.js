/* অ্যাপ আইকন (PNG) তৈরি — কোনো বাইরের প্যাকেজ ছাড়াই। চালান: node scripts/make-icons.js */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

function crc32(buf) {
  let c, crc = 0xffffffff;
  for (let n = 0; n < buf.length; n++) {
    c = (crc ^ buf[n]) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}

function draw(S) {
  const px = Buffer.alloc(S * S * 4);
  const s = S / 512; // icon.svg-এর স্থানাঙ্ক অনুযায়ী
  const put = (x, y, [r, g, b], a = 255) => { const i = (y * S + x) * 4; px[i] = r; px[i + 1] = g; px[i + 2] = b; px[i + 3] = a; };
  const inRound = (x, y, x0, y0, w, h, rad) => {
    if (x < x0 || y < y0 || x > x0 + w || y > y0 + h) return false;
    const cx = Math.min(Math.max(x, x0 + rad), x0 + w - rad), cy = Math.min(Math.max(y, y0 + rad), y0 + h - rad);
    return (x - cx) ** 2 + (y - cy) ** 2 <= rad * rad;
  };
  const GREEN = [0, 112, 74], RED = [232, 52, 74], WHITE = [255, 255, 255];
  for (let Y = 0; Y < S; Y++) for (let X = 0; X < S; X++) {
    const x = X / s, y = Y / s;
    let c = null;
    if (inRound(x, y, 0, 0, 512, 512, 110)) c = GREEN; // মাস্কেবল নিরাপদ অঞ্চলের জন্য পূর্ণ পটভূমি
    if (X < 2 || Y < 2 || X > S - 3 || Y > S - 3) c = c || GREEN;
    if ((x - 392) ** 2 + (y - 120) ** 2 <= 56 * 56) c = RED;
    // ব্যাগের হাতল
    const hd = inRound(x, y, 186, 116, 140, 90, 36) && !inRound(x, y, 214, 144, 84, 80, 14);
    if (hd && y < 200) c = WHITE;
    if (inRound(x, y, 112, 190, 288, 200, 28)) c = WHITE;
    if (y >= 262 && y <= 284 && x >= 112 && x <= 400) c = GREEN;
    if (inRound(x, y, 236, 250, 40, 46, 8)) c = RED;
    if (c) put(X, Y, c); else put(X, Y, GREEN, 255);
  }
  const raw = Buffer.alloc(S * (S * 4 + 1));
  for (let y = 0; y < S; y++) { raw[y * (S * 4 + 1)] = 0; px.copy(raw, y * (S * 4 + 1) + 1, y * S * 4, (y + 1) * S * 4); }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(S, 0); ihdr.writeUInt32BE(S, 4); ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

const out = path.join(__dirname, '..', 'public', 'icons');
for (const S of [192, 512]) {
  fs.writeFileSync(path.join(out, `icon-${S}.png`), draw(S));
  console.log(`icon-${S}.png তৈরি হয়েছে`);
}
