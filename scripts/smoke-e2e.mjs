import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import net from "node:net";
import process from "node:process";

const DEFAULT_PORT = Number(process.env.SMOKE_PORT ?? "4010");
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

async function assertStatus(baseUrl, path, expectedStatus) {
  let lastStatus = -1;
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const res = await fetch(`${baseUrl}${path}`);
    lastStatus = res.status;
    if (res.status === expectedStatus) {
      return res;
    }
    await wait(300);
  }
  throw new Error(`Expected ${expectedStatus} for ${path}, got ${lastStatus}`);
}

async function assertText(baseUrl, path, expectedStatus) {
  const res = await assertStatus(baseUrl, path, expectedStatus);
  return res.text();
}

async function collectNavRoutes() {
  const source = await readFile("src/content/site.ts", "utf8");
  return [...source.matchAll(/href:\s*"([^"]+)"/g)].map((m) => m[1]);
}

function startServer(port) {
  return spawn("npm", ["run", "start", "--", "--port", String(port)], {
    stdio: "inherit",
    shell: true,
    env: process.env,
  });
}

async function findAvailablePort(startPort) {
  for (let port = startPort; port < startPort + 50; port += 1) {
    const available = await new Promise((resolve) => {
      const server = net.createServer();
      server.once("error", () => resolve(false));
      server.once("listening", () => server.close(() => resolve(true)));
      server.listen(port);
    });
    if (available) return port;
  }
  throw new Error(`No available port found in range ${startPort}-${startPort + 49}`);
}

async function run() {
  const port = await findAvailablePort(DEFAULT_PORT);
  const baseUrl = `http://127.0.0.1:${port}`;
  const navRoutes = await collectNavRoutes();
  const staticRoutes = ["/privacy", "/terms", "/accessibility"];
  const complianceRoutes = ["/.well-known/security.txt"];
  const criticalRoutes = [...new Set([...navRoutes, ...staticRoutes, "/robots.txt", "/sitemap.xml", ...complianceRoutes])];
  const server = startServer(port);

  try {
    await waitForServer(`${baseUrl}/`);

    for (const route of criticalRoutes) {
      await assertStatus(baseUrl, route, 200);
    }

    await assertStatus(baseUrl, "/this-route-should-not-exist", 404);

    const robots = await assertText(baseUrl, "/robots.txt", 200);
    if (!robots.includes("Sitemap:")) {
      throw new Error("robots.txt is missing Sitemap entry");
    }
    if (!robots.includes(`${SITE_URL}/sitemap.xml`)) {
      throw new Error(`robots.txt sitemap URL does not match ${SITE_URL}/sitemap.xml`);
    }

    const sitemap = await assertText(baseUrl, "/sitemap.xml", 200);
    if (!sitemap.includes("<urlset")) {
      throw new Error("sitemap.xml missing urlset");
    }
    for (const route of [...new Set([...navRoutes, ...staticRoutes])]) {
      if (!sitemap.includes(`${SITE_URL}${route}`)) {
        throw new Error(`sitemap.xml missing route: ${route}`);
      }
    }

    const securityTxt = await assertText(baseUrl, "/.well-known/security.txt", 200);
    if (!securityTxt.includes("Contact:")) {
      throw new Error("security.txt missing Contact field");
    }

    const homeResponse = await assertStatus(baseUrl, "/", 200);
    const requiredHeaders = [
      "content-security-policy",
      "x-content-type-options",
      "x-frame-options",
      "referrer-policy",
      "permissions-policy",
    ];
    for (const headerName of requiredHeaders) {
      if (!homeResponse.headers.get(headerName)) {
        throw new Error(`Missing required security header: ${headerName}`);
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
