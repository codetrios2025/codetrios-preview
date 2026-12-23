import { createServer } from "vite";
import React from "react";
import { renderToPipeableStream, renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { HelmetProvider } from "react-helmet-async";
import { PassThrough } from "node:stream";
import { readFile, mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDirectory = path.join(projectRoot, "dist");
const appSourcePath = path.join(projectRoot, "src", "App.jsx");
const routePattern = /<Route\b[^>]*\bpath=["']([^"']+)["'][^>]*>/g;

function getPublicRoutes(appSource) {
  const declaredRoutes = [...appSource.matchAll(routePattern)]
    .map((match) => match[1])
    .filter((route) => route !== "*");

  if (declaredRoutes.some((route) => route.includes(":"))) {
    throw new Error("Dynamic routes need explicit prerender paths before build.");
  }

  const routes = [...new Set(["/", ...declaredRoutes])];
  if (!routes.includes("/")) {
    throw new Error("The home route is missing from the prerender route list.");
  }
  return routes;
}

function preloadTree(tree) {
  return new Promise((resolve, reject) => {
    let renderError;
    let settled = false;
    let stream;
    const timeout = setTimeout(() => {
      stream?.abort();
      finish(new Error("Timed out while prerendering a route."));
    }, 60_000);
    const output = new PassThrough();

    const finish = (error, html) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      if (error) reject(error);
      else resolve(html);
    };

    output.on("data", () => {});
    output.on("error", (error) => finish(error));
    output.on("end", () => {
      if (renderError) finish(renderError);
      else finish();
    });

    stream = renderToPipeableStream(tree, {
      onAllReady() {
        stream.pipe(output);
      },
      onShellError(error) {
        finish(error);
      },
      onError(error) {
        renderError ||= error;
      },
    });
  });
}

async function renderTree(tree) {
  await preloadTree(tree);
  return renderToString(tree);
}

function splitRenderedDocument(markup, routePath) {
  const rootStart = markup.indexOf('<div id="root"');
  if (rootStart === -1) {
    throw new Error(`React did not render the root container for ${routePath}.`);
  }

  return {
    head: markup.slice(0, rootStart),
    root: markup.slice(rootStart),
  };
}

const assetMimeTypes = {
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

async function applyBuiltAssetUrls(markup, manifest) {
  let output = markup;
  const sourceUrls = [
    ...new Set(
      [...markup.matchAll(/\/src\/assets\/[^"'`\s)<>]+/g)].map(
        (match) => match[0],
      ),
    ),
  ];

  for (const sourceUrl of sourceUrls) {
    const sourcePath = decodeURIComponent(sourceUrl.slice(1).split("?")[0]);
    const entry = manifest[sourcePath];
    if (entry?.file) {
      output = output.replaceAll(sourceUrl, `/${entry.file}`);
      continue;
    }

    const absolutePath = path.join(projectRoot, sourcePath);
    const asset = await readFile(absolutePath);
    const mimeType = assetMimeTypes[path.extname(sourcePath).toLowerCase()];
    if (!mimeType || asset.length > 4096) {
      throw new Error(`Could not resolve a built asset for ${sourceUrl}.`);
    }
    const dataUrl = `data:${mimeType};base64,${asset.toString("base64")}`;
    output = output.replaceAll(sourceUrl, dataUrl);
  }

  if (output.includes("/src/assets/")) {
    throw new Error("Prerendered HTML contains an unresolved source asset URL.");
  }
  return output;
}

function createPageHtml(template, renderedMarkup, extraHead = "") {
  const { head, root } = splitRenderedDocument(renderedMarkup, "page");
  const cleanTemplate = template
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, "")
    .replace(/<(?:meta|link)\b(?=[^>]*\bdata-static-seo\b)[^>]*\/?>/gi, "");
  const withHead = cleanTemplate.replace(
    "</head>",
    `${head}${extraHead}</head>`,
  );
  const pageHtml = withHead.replace('<div id="root"></div>', root);

  if (pageHtml === withHead) {
    throw new Error("Could not insert prerendered content into the Vite HTML template.");
  }
  return pageHtml;
}

function getRouteOutputPath(route) {
  if (route === "/") return path.join(distDirectory, "index.html");
  return path.join(distDirectory, route.replace(/^\/+|\/+$/g, ""), "index.html");
}

function validatePage(html, route) {
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] || "";
  const rootStart = html.indexOf('<div id="root"');
  const rootEnd = html.lastIndexOf("</div>");
  const root = rootStart === -1 || rootEnd < rootStart
    ? ""
    : html.slice(rootStart, rootEnd + "</div>".length);
  const titles = [...head.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)];
  const canonicalTags = [...head.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/gi)];
  const canonicalUrl = canonicalTags[0]?.[0].match(/\bhref="([^"]+)"/i)?.[1];
  const h1Count = [...root.matchAll(/<h1\b/gi)].length;
  const schemas = [
    ...html.matchAll(
      /<script\b(?=[^>]*type="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ];

  if (titles.length !== 1 || !titles[0][1].trim()) {
    throw new Error(`${route} must render exactly one title in the generated head.`);
  }
  if (canonicalTags.length !== 1 || !canonicalUrl) {
    throw new Error(`${route} must render exactly one canonical link in the generated head.`);
  }
  if (new URL(canonicalUrl).pathname !== route) {
    throw new Error(`${route} has an incorrect canonical URL: ${canonicalUrl}`);
  }
  if (h1Count === 0) {
    throw new Error(`${route} is missing an H1 in the generated HTML.`);
  }
  if (!/<p\b[^>]*>[\s\S]*?\S[\s\S]*?<\/p>/i.test(root)) {
    throw new Error(`${route} is missing visible body text in the generated HTML.`);
  }
  if (!/<meta\b[^>]*name="description"[^>]*content="[^"]+"/i.test(head)) {
    throw new Error(`${route} is missing a meta description in the generated head.`);
  }
  if (!/<a\b[^>]*href="/i.test(root)) {
    throw new Error(`${route} is missing an internal link in the generated HTML.`);
  }
  if (schemas.length === 0) {
    throw new Error(`${route} is missing JSON-LD in the generated HTML.`);
  }
  for (const [, schema] of schemas) {
    try {
      JSON.parse(schema);
    } catch {
      throw new Error(`${route} contains invalid JSON-LD.`);
    }
  }
  if (
    route === "/thank-you" &&
    !/<meta\b[^>]*name="robots"[^>]*content="noindex,\s*follow"/i.test(head)
  ) {
    throw new Error("/thank-you must include a noindex robots directive.");
  }
  if (/<!--\$\?-->|<template id="B:|<div hidden id="S:|\$RC\(/.test(html)) {
    throw new Error(`${route} contains unresolved Suspense output.`);
  }
  return titles[0][1].trim();
}

const appSource = await readFile(appSourcePath, "utf8");
const routes = getPublicRoutes(appSource);
const template = await readFile(path.join(distDirectory, "index.html"), "utf8");
const manifestPath = path.join(distDirectory, ".vite", "manifest.json");
const manifest = JSON.parse(
  await readFile(manifestPath, "utf8"),
);
const vite = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
  const renderedTitles = new Set();

  for (const route of routes) {
    const app = React.createElement(
      "div",
      { id: "root", "data-prerendered-path": route },
      React.createElement(
        HelmetProvider,
        null,
        React.createElement(
          StaticRouter,
          { location: route },
          React.createElement(App),
        ),
      ),
    );
    const rendered = await applyBuiltAssetUrls(await renderTree(app), manifest);
    const html = createPageHtml(template, rendered);
    const title = validatePage(html, route);
    if (renderedTitles.has(title)) {
      throw new Error(`${route} reuses a title already assigned to another route.`);
    }
    renderedTitles.add(title);
    const outputPath = getRouteOutputPath(route);
    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html);
    console.log(`Prerendered ${route}`);
  }

  const notFoundApp = React.createElement(
    "div",
    { id: "root", "data-prerendered-path": "*" },
    React.createElement(
      HelmetProvider,
      null,
      React.createElement(
        StaticRouter,
        { location: "/__static_not_found__" },
        React.createElement(App),
      ),
    ),
  );
  const renderedNotFound = await applyBuiltAssetUrls(
    await renderTree(notFoundApp),
    manifest,
  );
  const notFoundHtml = createPageHtml(
    template,
    renderedNotFound,
    '<title>Page Not Found | CodeTrios</title><meta name="robots" content="noindex, follow"/>',
  );
  await writeFile(path.join(distDirectory, "404.html"), notFoundHtml);
  console.log("Prerendered the 404 document");
  await unlink(manifestPath);
} finally {
  await vite.close();
}
