const fs = require('fs');

// Minimal valid 16x16 32-bit ICO with one violet/cyan dot
const header = Buffer.from([
  0, 0, // reserved
  1, 0, // type 1 = ICO
  1, 0, // 1 image
  16, 16, // width, height (16x16)
  0, 0, // color palette, reserved
  1, 0, // color planes
  32, 0, // bits per pixel (32 = RGBA)
  0x68, 0x04, 0x00, 0x00, // size of image data (1128 bytes)
  0x16, 0x00, 0x00, 0x00  // offset of image data (22 bytes)
]);

// BITMAPINFOHEADER (40 bytes)
const bih = Buffer.alloc(40);
bih.writeUInt32LE(40, 0);       // header size
bih.writeInt32LE(16, 4);        // width
bih.writeInt32LE(32, 8);        // height (doubled for XOR + AND masks)
bih.writeUInt16LE(1, 12);       // planes
bih.writeUInt16LE(32, 14);      // bit count
bih.writeUInt32LE(0, 16);       // compression BI_RGB
bih.writeUInt32LE(16 * 16 * 4, 20); // image size
bih.writeInt32LE(0, 24);        // x pixels per meter
bih.writeInt32LE(0, 28);        // y pixels per meter
bih.writeUInt32LE(0, 32);       // colors used
bih.writeUInt32LE(0, 36);       // colors important

const pixels = Buffer.alloc(16 * 16 * 4, 0); // Transparent RGBA
// Fill some cyan / violet pixels in the middle
for (let y = 4; y < 12; y++) {
  for (let x = 4; x < 12; x++) {
    const idx = (y * 16 + x) * 4;
    pixels[idx] = 212;     // B
    pixels[idx + 1] = 182; // G
    pixels[idx + 2] = 6;   // R
    pixels[idx + 3] = 255; // A
  }
}

const andMask = Buffer.alloc(16 * 16 / 8, 0); // 1-bit transparency mask

const ico = Buffer.concat([header, bih, pixels, andMask]);
fs.writeFileSync('public/favicon.ico', ico);
console.log('Saved public/favicon.ico, size:', ico.length);
