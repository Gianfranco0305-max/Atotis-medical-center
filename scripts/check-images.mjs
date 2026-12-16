import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";

const assets = [
  "brand.webp",
  "symbol.png",
  ...["studio", "trattamento"].flatMap((name) =>
    [640, 1000, 1600].map((width) => "atotis-" + name + "-" + width + ".webp"),
  ),
];
if (assets.some((file) => !existsSync("public/images/" + file))) {
  execFileSync("python3", ["scripts/optimize_images.py"], { stdio: "inherit" });
}
