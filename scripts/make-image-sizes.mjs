// 產生各種寬度的圖片（srcset 用）。換圖或加圖後執行：node scripts/make-image-sizes.mjs
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [128, 320, 640, 960, 1280];
const root = "public/sites/hungchang";
const out = `${root}/r`;
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const src = fs.readdirSync("src", { recursive: true }).filter((f) => /\.tsx?$/.test(f)).map((f) => fs.readFileSync(path.join("src", f), "utf8")).join("\n");
const sizes = {};
for (const dir of ["img", "brand"]) {
  for (const f of fs.readdirSync(`${root}/${dir}`)) {
    const url = `/sites/hungchang/${dir}/${f}`;
    if (!/\.(jpg|png)$/.test(f) || f === "og.jpg" || !src.includes(url)) continue;
    const { width } = await sharp(`public${url}`).metadata();
    sizes[url] = width;
    const { name, ext } = path.parse(f);
    for (const w of WIDTHS.filter((x) => x < width)) {
      const img = sharp(`public${url}`).resize(w);
      await (ext === ".png" ? img.png({ compressionLevel: 9 }) : img.jpeg({ quality: 84, mozjpeg: true })).toFile(`${out}/${name}-${w}${ext}`);
    }
  }
}
fs.writeFileSync("src/lib/image-sizes.json", `${JSON.stringify(sizes, null, 2)}\n`);
console.log(sizes);
