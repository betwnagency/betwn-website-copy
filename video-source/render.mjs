import { chromium } from "/home/claude/tools/node_modules/playwright-core/index.mjs";
import { spawn } from "node:child_process";
const FPS = 30, T = 14.4, N = Math.round(T * FPS);
const ff = spawn("ffmpeg", ["-y", "-v", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
  "-c:v", "libx264", "-preset", "veryfast", "-crf", "24", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", "tmp_hero.mp4"], { stdio: ["pipe", "inherit", "inherit"] });
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.goto("http://localhost:8811/scene.html", { waitUntil: "networkidle" });
await p.evaluate(() => document.fonts.ready);
for (let f = 0; f < N; f++) {
  await p.evaluate((t) => setT(t), f / FPS);
  const buf = await p.screenshot({ type: "jpeg", quality: 92 });
  if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
}
ff.stdin.end(); await b.close();
await new Promise((r) => ff.on("close", (c) => { console.log("ffmpeg exit", c); r(); }));
