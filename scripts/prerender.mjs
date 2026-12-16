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
    title: "Felipe Pereira — Full-Stack, IA Aplicada & Automação | PLT @Globo",
    description:
      "Portfólio de Felipe Pereira — Desenvolvedor Full-Stack focado em IA Generativa, Automação, React, Next.js, TypeScript, Power Platform e C/C++. Estagiário de PLT na Globo, 42 | Rio e UNISUAM.",
    canonical: "https://my-blog-pessoal.vercel.app/",
    preloadHero: true,
  },
  {
    url: "/about",
    outFile: path.join(buildDir, "about", "index.html"),
    title: "Sobre Mim — Felipe Pereira | PLT @Globo, 42 Rio & UNISUAM",
    description:
      "Experiência na Globo (PLT — Power Platform e Agentes de IA), formação em Engenharia de Software na 42 | Rio (C/C++), graduação na UNISUAM e certificações em IA e Full-Stack.",
    canonical: "https://my-blog-pessoal.vercel.app/about",
    preloadHero: true,
  },
  {
    url: "/portfolio",
    outFile: path.join(buildDir, "portfolio", "index.html"),
    title: "Portfólio — Vitrine & 100+ Repositórios GitHub | Felipe Pereira",
    description:
      "Explore os projetos selecionados de Felipe Pereira e o catálogo completo sincronizado ao vivo com a API do GitHub em React, TypeScript, Python, Node.js, C e C++.",
    canonical: "https://my-blog-pessoal.vercel.app/portfolio",
    preloadHero: false,
  },
];

async function prerender() {
  const { render } = await import(pathToFileURL(ssrEntryPath).href);
  let template = fs.readFileSync(path.join(buildDir, "index.html"), "utf-8");

  // 1. Inline compiled CSS to eliminate 100% of render-blocking stylesheets
  // Use font-display: optional on preloaded self-hosted WOFF2 fonts for guaranteed 0.000 CLS
  const cssLinkRegex = /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g;
  template = template.replace(cssLinkRegex, (match, href) => {
    const cssFile = path.join(buildDir, href.replace(/^\//, ""));
    if (!fs.existsSync(cssFile)) return match;
    const cssContent = fs
      .readFileSync(cssFile, "utf-8")
      .replace(/font-display:\s*swap/g, "font-display:optional");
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
