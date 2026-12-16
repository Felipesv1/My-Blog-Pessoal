import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const buildDir = path.join(root, "build");
const ssrEntryPath = path.join(root, "dist-ssr", "entry-server.js");

const routes = [
  {
    url: "/",
    outFile: path.join(buildDir, "index.html"),
    title: "Felipe Pereira — Desenvolvedor Full-Stack | Portfólio Cinematográfico",
    description:
      "Portfólio de Felipe Pereira, desenvolvedor Full-Stack formado pelo Vai na Web e estudante da Escola 42 | Rio. Projetos em React, TypeScript, JavaScript e C.",
    canonical: "https://my-blog-pessoal.vercel.app/",
    preloadHero: true,
  },
  {
    url: "/about",
    outFile: path.join(buildDir, "about", "index.html"),
    title: "Sobre Mim — Felipe Pereira | Desenvolvedor Full-Stack",
    description:
      "Conheça a trajetória de Felipe Pereira: do Complexo da Maré (RJ) ao Vai na Web e Escola 42 | Rio, combinando código, música, esportes e xadrez.",
    canonical: "https://my-blog-pessoal.vercel.app/about",
    preloadHero: true,
  },
  {
    url: "/portfolio",
    outFile: path.join(buildDir, "portfolio", "index.html"),
    title: "Portfólio — 22 Projetos Reais | Felipe Pereira",
    description:
      "Explore os 22 projetos de desenvolvimento web de Felipe Pereira em React, TypeScript, JavaScript, HTML5 e CSS3, com código no GitHub e demos ao vivo.",
    canonical: "https://my-blog-pessoal.vercel.app/portfolio",
    preloadHero: false,
  },
];

async function prerender() {
  const { render } = await import(pathToFileURL(ssrEntryPath).href);
  let template = fs.readFileSync(path.join(buildDir, "index.html"), "utf-8");

  // 1. Inline compiled CSS to eliminate 100% of render-blocking stylesheets
  const cssLinkRegex = /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g;
  template = template.replace(cssLinkRegex, (match, href) => {
    const cssFile = path.join(buildDir, href.replace(/^\//, ""));
    if (!fs.existsSync(cssFile)) return match;
    const cssContent = fs.readFileSync(cssFile, "utf-8");
    return `<style>${cssContent}</style>`;
  });

  // 2. Preload critical Latin WOFF2 hero fonts to eliminate font-discovery waterfall
  const assetsDir = path.join(buildDir, "assets");
  if (fs.existsSync(assetsDir)) {
    const assetFiles = fs.readdirSync(assetsDir);
    const criticalFonts = assetFiles.filter(
      (f) =>
        f.endsWith(".woff2") &&
        (f.includes("plus-jakarta-sans-latin-400") ||
          f.includes("plus-jakarta-sans-latin-800") ||
          f.includes("instrument-serif-latin-400-italic"))
    );
    const fontPreloads = criticalFonts
      .map(
        (f) =>
          `    <link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`
      )
      .join("\n");
    if (fontPreloads) {
      template = template.replace("</head>", `${fontPreloads}\n  </head>`);
    }
  }

  // 3. Render each route into its static HTML file
  for (const route of routes) {
    const appHtml = render(route.url);
    let html = template
      .replace("<!--app-html-->", appHtml)
      .replace(/<title>[^<]*<\/title>/, `<title>${route.title}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
        `<meta name="description" content="${route.description}" />`
      )
      .replace(
        /<link rel="canonical" href="[^"]*" \/>/,
        `<link rel="canonical" href="${route.canonical}" />`
      );

    if (!route.preloadHero) {
      html = html.replace(
        /<!-- LCP Hero Portrait Preload -->[\s\S]*?fetchpriority="high"\s*\/>/,
        '<link rel="preload" as="image" href="/images/projects/lipeflix.webp" fetchpriority="high" />'
      );
    }

    fs.mkdirSync(path.dirname(route.outFile), { recursive: true });
    fs.writeFileSync(route.outFile, html, "utf-8");
    console.log(`[SSG] Prerendered ${route.url} -> ${path.relative(root, route.outFile)}`);
  }

  // 4. Clean up temporary SSR build folder
  fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error("[SSG] Prerender failed:", err);
  process.exit(1);
});
