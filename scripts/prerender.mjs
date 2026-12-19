// Runs after `vite build` (client) and `vite build --ssr` (server bundle).
// Fills each built HTML page's #root with server-rendered markup and adds
// per-page head tags (JSON-LD), then removes the temporary server bundle.
import { readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "dist");
const ssrDir = resolve(root, "dist-ssr");

const { render, files } = await import(resolve(ssrDir, "server.js"));

for (const file of files) {
  const path = resolve(dist, file);
  const template = await readFile(path, "utf8");
  if (!template.includes('<div id="root"></div>')) throw new Error(`${file}: empty #root not found`);
  const { html, head } = render(file);
  const out = template
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
    .replace("</head>", `${head ? `    ${head}\n` : ""}  </head>`);
  await writeFile(path, out);
  console.log(`prerendered ${file} (${(html.length / 1024).toFixed(1)} KB of HTML)`);
}

await rm(ssrDir, { recursive: true, force: true });
