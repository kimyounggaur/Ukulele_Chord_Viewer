import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const projectDirectory = process.cwd();
const distDirectory = resolve(projectDirectory, "dist");
const indexPath = join(distDirectory, "index.html");
const manifestPath = join(distDirectory, "manifest.webmanifest");

function read(path: string) {
  assert.ok(existsSync(path), `필수 Vercel 배포 파일이 없습니다: ${path}`);
  return readFileSync(path, "utf8");
}

const vercelConfig = JSON.parse(read(resolve(projectDirectory, "vercel.json"))) as {
  buildCommand?: string;
  outputDirectory?: string;
  framework?: string;
};
assert.equal(vercelConfig.buildCommand, "npm run build:vercel");
assert.equal(vercelConfig.outputDirectory, "dist");
assert.equal(vercelConfig.framework, "vite");

const indexHtml = read(indexPath);
assert.match(indexHtml, /(?:src|href)=["']\/assets\//, "Vercel 엔트리와 스타일은 루트 assets 경로를 사용해야 합니다.");
assert.match(indexHtml, /href=["']\/manifest\.webmanifest["']/, "Vercel manifest는 루트 경로를 사용해야 합니다.");
assert.doesNotMatch(indexHtml, /\/Ukulele_Chord_Viewer\/(?:assets|manifest\.webmanifest)/, "Vercel 빌드에 GitHub Pages base 경로가 남아 있습니다.");

const manifest = JSON.parse(read(manifestPath)) as { id?: string; start_url?: string; scope?: string };
assert.equal(manifest.id, "/");
assert.equal(manifest.start_url, "/");
assert.equal(manifest.scope, "/");

console.log("✓ Vercel 루트 경로 배포 검사 통과");
