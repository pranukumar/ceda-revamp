import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import process from "node:process";

const PORT = process.env.SMOKE_PORT ?? "4010";
const BASE_URL = `http://127.0.0.1:${PORT}`;
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ceda.gov.in").replace(/\/+$/, "");

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForServer(url, timeoutMs = 30000) {
  const started = Date.now();
  // Poll until the app responds.
  while (Date.now() - started < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.status < 500) return;
    } catch {
      // Retry until timeout.
    }
    await wait(500);
  }
  throw new Error(`Server did not become ready within ${timeoutMs}ms`);
}

async function assertStatus(path, expectedStatus) {
  const res = await fetch(`${BASE_URL}${path}`);
  if (res.status !== expectedStatus) {
    throw new Error(`Expected ${expectedStatus} for ${path}, got ${res.status}`);
  }
  return res.text();
}

async function collectNavRoutes() {
  const source = await readFile("src/content/site.ts", "utf8");
  return [...source.matchAll(/href:\s*"([^"]+)"/g)].map((m) => m[1]);
}

function startServer() {
  return spawn("npm", ["run", "start", "--", "--port", PORT], {
    stdio: "inherit",
    shell: true,
    env: process.env,
  });
}

async function run() {
  const navRoutes = await collectNavRoutes();
  const staticRoutes = ["/privacy", "/terms", "/accessibility"];
  const criticalRoutes = [...new Set([...navRoutes, ...staticRoutes, "/robots.txt", "/sitemap.xml"])];
  const server = startServer();

  try {
    await waitForServer(`${BASE_URL}/`);

    for (const route of criticalRoutes) {
      await assertStatus(route, 200);
    }

    await assertStatus("/this-route-should-not-exist", 404);

    const robots = await assertStatus("/robots.txt", 200);
    if (!robots.includes("Sitemap:")) {
      throw new Error("robots.txt is missing Sitemap entry");
    }
    if (!robots.includes(`${SITE_URL}/sitemap.xml`)) {
      throw new Error(`robots.txt sitemap URL does not match ${SITE_URL}/sitemap.xml`);
    }

    const sitemap = await assertStatus("/sitemap.xml", 200);
    if (!sitemap.includes("<urlset")) {
      throw new Error("sitemap.xml missing urlset");
    }
    for (const route of [...new Set([...navRoutes, ...staticRoutes])]) {
      if (!sitemap.includes(`${SITE_URL}${route}`)) {
        throw new Error(`sitemap.xml missing route: ${route}`);
      }
    }

    console.log("Smoke E2E checks passed.");
  } finally {
    server.kill();
  }
}

run().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
