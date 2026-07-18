import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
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
}

test("server-renders the YORIMICHI route selector", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>YORIMICHI/);
  assert.match(html, /いつもより、少しだけ/);
  assert.match(html, /虎ノ門ヒルズ/);
  assert.match(html, /吉祥寺/);
  assert.match(html, /吉祥寺 ⇄ 虎ノ門限定/);
  assert.match(html, /概算モード/);
  assert.match(html, /到着の目安/);
  assert.match(html, /自分用MVP/);
  assert.match(html, /虎ノ門から渋谷へ、いつもの安心ルート/);
  assert.match(html, /1本目の電車/);
  assert.match(html, /乗換後の電車/);
  assert.match(html, /Googleマップで開く/);
  assert.match(html, /https:\/\/www\.google\.com\/maps\/dir\//);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("keeps the fixed-coordinate demo and route interactions in source", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /35\.6986, 139\.5766/);
  assert.match(page, /35\.6664, 139\.7494/);
  assert.match(page, /switchMode/);
  assert.match(page, /changeWalkTarget/);
  assert.match(page, /shuffle/);
  assert.match(page, /travelmode: "walking"/);
  assert.match(page, /boardTime/);
  assert.match(page, /estimate: \[72, 80\]/);
  assert.match(page, /HISTORY_KEY/);
  assert.match(page, /localStorage\.setItem/);
  assert.match(page, /railMinutes/);
  assert.match(page, /routeScore/);
  assert.match(page, /className="route-layer"/);
  assert.match(page, /route-path-rail/);
  assert.match(page, /route-path-walk/);
  assert.match(page, /selectedMapStations\.includes/);
  assert.match(page, /compact-journey-summary/);
  assert.match(page, /segmentCalloutPositions/);
  assert.match(page, /segmentDirectionPoints/);
  assert.match(page, /routeSegmentPaths/);
  assert.match(page, /direction-arrow/);
  assert.match(page, /map-callout/);
  assert.match(page, /map-decision-bar/);
  assert.match(layout, /lang="ja"/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});
