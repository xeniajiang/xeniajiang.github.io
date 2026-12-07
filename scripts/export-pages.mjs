import assert from "node:assert/strict";
import { cp, mkdir, rm, writeFile } from "node:fs/promises";

const siteUrl = "https://xeniajiang.github.io/";
const outputDirectory = new URL("../out/", import.meta.url);
const clientDirectory = new URL("../dist/client/", import.meta.url);
const workerUrl = new URL("../dist/server/index.js", import.meta.url);

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });
await cp(clientDirectory, outputDirectory, { recursive: true });

const { default: worker } = await import(workerUrl.href);
const routes = [
  { requestPath: "/", outputPath: "/" },
  {
    requestPath: "/writing/xenia-jiang",
    outputPath: "/writing/xenia-jiang/",
  },
  ...[
    "masculine-feminism",
    "layers-of-gender",
    "xingzhi-translation",
    "body-theory-toolbox",
    "nanniang-no-future",
    "dress-gender-reading",
    "makeup-and-norms",
    "tefu-temple",
    "between-silence-and-silence",
    "trans-disqualified",
    "imagined-bad-money",
  ].map((slug) => ({
    requestPath: `/writing/${slug}`,
    outputPath: `/writing/${slug}/`,
    translation: true,
  })),
];

function assertTranslationHtml(html, path) {
  const head = html.match(/<head>[\s\S]*?<\/head>/i)?.[0] ?? "";
  const canonicals = [...head.matchAll(/<link\b[^>]*>/gi)]
    .map(([tag]) => tag)
    .filter((tag) => /\brel="canonical"/i.test(tag))
    .map((tag) => tag.match(/\bhref="([^"]*)"/i)?.[1]);
  assert.deepEqual(canonicals, [new URL(path, siteUrl).href], `${path}: canonical`);

  const body = html.match(/<div class="article-body">([\s\S]*?)<\/div>\s*<nav class="article-end-navigation"/)?.[1] ?? "";
  const paragraph = body.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i)?.[1] ?? "";
  assert.ok(paragraph.replace(/<[^>]*>/g, "").trim(), `${path}: missing static article text`);
}

for (const route of routes) {
  const response = await worker.fetch(
    new Request(new URL(route.requestPath, siteUrl), {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );

  if (!response.ok) {
    throw new Error(
      `Static render failed for ${route.requestPath} with status ${response.status}`,
    );
  }

  const html = await response.text();
  if (route.translation) assertTranslationHtml(html, route.outputPath);

  const routeDirectory =
    route.outputPath === "/"
      ? outputDirectory
      : new URL(`.${route.outputPath}`, outputDirectory);
  await mkdir(routeDirectory, { recursive: true });
  await writeFile(
    new URL("index.html", routeDirectory),
    html,
    "utf8",
  );
}

await writeFile(new URL(".nojekyll", outputDirectory), "", "utf8");
