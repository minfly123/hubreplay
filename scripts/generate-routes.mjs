import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const distDir = path.resolve("dist");
const sourcePath = path.join(distDir, "index.html");
const routeDir = path.join(distDir, "community");
const routePath = path.join(routeDir, "index.html");

const description =
  "Temukan teman nonton JKT48 bersama komunitas Arcanove48. Cari concert buddy untuk Theater JKT48, event off-air, festival musik, dan Meet & Greet.";

let html = await readFile(sourcePath, "utf8");

// A real directory index makes /community/ a static GitHub Pages page (HTTP 200),
// rather than relying on the JavaScript-only 404 fallback.
html = html
  .replace('<html lang="en">', '<html lang="id">')
  .replace(/<title>.*?<\/title>/i, "<title>Komunitas Arcanove48 | Teman Nonton JKT48</title>")
  .replace(/<meta name="description" content="[^"]*">/i, `<meta name="description" content="${description}">`)
  .replace(/<meta property="og:title" content="[^"]*">/i, '<meta property="og:title" content="Komunitas Arcanove48">')
  .replace(/<meta name="twitter:title" content="[^"]*">/i, '<meta name="twitter:title" content="Komunitas Arcanove48">')
  .replace(/<meta property="og:description" content="[^"]*">/i, `<meta property="og:description" content="${description}">`)
  .replace(/<meta name="twitter:description" content="[^"]*">/i, `<meta name="twitter:description" content="${description}">`)
  // Vite uses relative asset paths because the app also supports preview hosting.
  // The nested route must load the same assets from the domain root.
  .replace(/((?:src|href)=["'])\.\//g, "$1/")
  .replace("</head>", '  <link rel="canonical" href="https://arcanove48.my.id/community" />\n    <meta property="og:url" content="https://arcanove48.my.id/community" />\n  </head>');

await mkdir(routeDir, { recursive: true });
await writeFile(routePath, html, "utf8");
console.log("Generated static route: dist/community/index.html");
