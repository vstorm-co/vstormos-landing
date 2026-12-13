// Run after the static export. The same check works on the project Pages build.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const out = new URL("../out/", import.meta.url);
const read = (file) => readFile(new URL(file, out));
const text = async (file) => (await read(file)).toString("utf8");
const manifest = JSON.parse(await text("manifest.webmanifest"));
const root = manifest.start_url;
assert.match(root, /^\/(?:[^/]+\/)*$/);

const home = await text("index.html");
const privacy = await text("privacy/index.html");
const logo = (html, file) => {
  const img = html
    .match(/<img\b[^>]*>/g)
    ?.find((el) => el.includes('src="' + root + file + '"'));
  assert.ok(img, "Missing " + file);
  assert.match(img, /alt="AgenticOS"/);
};
logo(home, "agenticos-on-dark.svg");
logo(home, "agenticos.svg");
logo(privacy, "agenticos.svg");
assert.ok(home.includes('content="' + manifest.theme_color + '"'));
assert.ok(home.includes('href="' + root + "apple-icon.png"));
assert.ok(home.includes('href="' + root + "icon.svg"));
assert.ok(home.includes('href="' + root + 'manifest.webmanifest"'));

for (const name of ["Finance", "Support", "Operations"]) {
  assert.ok(
    home.includes(">" + name + "</button>"),
    "Missing team option " + name,
  );
}
assert.ok(home.includes("You already paid it on March 21."));
assert.ok(home.includes("Watch the film"));
assert.ok(
  !home.includes("<video"),
  "Do not load the movie until the visitor wants to play it",
);
for (const file of ["blobby-a", "peach", "lavender", "mist-mint"]) {
  const img = await read("images/" + file + ".webp");
  assert.equal(img.toString("ascii", 8, 12), "WEBP");
}
for (const name of ["atlas", "nova", "lumi", "pip", "milo"]) {
  for (const prefix of ["crew/", "crew/turn/"]) {
    const file = await read(prefix + name + ".webp");
    assert.equal(file.toString("ascii", 8, 12), "WEBP");
  }
}
assert.ok(home.includes(root + "crew/desk.webp"));
assert.ok(!home.includes(root + "crew/turn/"), "Interactive views should load on pointer movement");
for (const lang of ["en", "pl"]) {
  const vtt = await text("launch/after-hours." + lang + ".vtt");
  assert.ok(vtt.startsWith("WEBVTT"));
  assert.equal(vtt.match(/-->/g)?.length, 44);
}
const film = await read("launch/after-hours.mp4");
assert.equal(film.toString("ascii", 4, 8), "ftyp");
assert.ok(film.indexOf("moov") < film.indexOf("mdat"));

const mark = await text("logo.svg");
assert.equal((await text("icon.svg")).trim(), mark.trim());
assert.match(mark, /viewBox="0 0 256 256"/);
for (const name of ["agenticos.svg", "agenticos-on-dark.svg"]) {
  const svg = await text(name);
  assert.match(svg, /viewBox="0 0 741\.5 151"/);
  assert.match(svg, /<title>AgenticOS<\/title>/);
  assert.doesNotMatch(svg, /<image\b|<text\b/);
}

async function checkIcon(file, size) {
  const bytes = await read(file);
  assert.equal(bytes.toString("ascii", 1, 4), "PNG");
  assert.equal(bytes.readUInt32BE(16), size);
  assert.equal(bytes.readUInt32BE(20), size);
}
await checkIcon("apple-icon.png", 180);
for (const size of [192, 512]) {
  const icon = manifest.icons.find(({ sizes }) => sizes === size + "x" + size);
  assert.equal(icon?.src, root + "icon-" + size + ".png");
  await checkIcon(icon.src.slice(root.length), size);
}
console.log("Verified AgenticOS artwork and icon links under " + root);
