import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve(process.cwd(), "out");

function walkHtml(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "_next" || entry.name === "media" || entry.name === "assets") continue;
      results.push(...walkHtml(full));
    } else if (entry.name.endsWith(".html")) {
      results.push(full);
    }
  }
  return results;
}

const cssCache = new Map();
function readCss(href) {
  if (cssCache.has(href)) return cssCache.get(href);
  const filePath = path.join(outDir, href.replace(/^\//, ""));
  if (!fs.existsSync(filePath)) return null;
  const content = fs.readFileSync(filePath, "utf8").replace(/<\/style/gi, "<\\/style");
  cssCache.set(href, content);
  return content;
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

let inlinedPages = 0;
for (const htmlPath of walkHtml(outDir)) {
  let html = fs.readFileSync(htmlPath, "utf8");
  const inlined = new Set();

  // Remove preload hints for CSS files we are about to inline.
  html = html.replace(/<link\b[^>]*rel="preload"[^>]*as="style"[^>]*href="(\/_next\/static\/[^"]+\.css)"[^>]*\/?>/gi, (m, href) => {
    return readCss(href) !== null ? "" : m;
  });

  // Replace stylesheet links in <head> with a single inline <style> block (0 blocking CSS requests).
  html = html.replace(/<link\b[^>]*rel="stylesheet"[^>]*href="(\/_next\/static\/[^"]+\.css)"[^>]*\/?>/gi, (m, href) => {
    const css = readCss(href);
    if (css === null) return m;
    if (inlined.has(href)) return "";
    inlined.add(href);
    return `<style data-inlined-href="${href}">${css}</style>`;
  });

  if (inlined.size > 0) {
    // Strip the matching RSC stylesheet hints & links from __next_f so React 19 does not re-fetch
    // already-inlined stylesheets after hydration (while avoiding Next's inlineCss triple-duplication).
    for (const href of inlined) {
      const esc = escapeRegExp(href);
      html = html.replace(new RegExp(`:HL\\[\\\\"${esc}\\\\",\\\\"style\\\\"\\]\\\\n`, "g"), "");
      html = html.replace(
        new RegExp(`\\[\\\\"\\$\\\\",\\\\"link\\\\",(?:null|\\\\"[^"]*\\\\"),\\{\\\\"rel\\\\":\\\\"stylesheet\\\\",\\\\"href\\\\":\\\\"${esc}\\\\"[^}]*\\}\\]`, "g"),
        "null",
      );
    }
    fs.writeFileSync(htmlPath, html, "utf8");
    inlinedPages++;
  }
}

console.log(`Inlined lean CSS into ${inlinedPages} exported HTML pages (0 duplicate RSC CSS fetches).`);
