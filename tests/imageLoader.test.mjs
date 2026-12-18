import assert from "node:assert/strict";
import { test } from "node:test";
import sanityImageLoader from "../sanity/lib/imageLoader.ts";

test("responsive images use Sanity directly and preserve existing crops", () => {
  const src = "https://cdn.sanity.io/images/demo/test/photo.jpg?rect=1,2,30,40&w=100";
  const url = new URL(sanityImageLoader({ src, width: 640 }));
  assert.equal(url.host, "cdn.sanity.io");
  assert.deepEqual(url.searchParams.getAll("w"), ["640"]);
  assert.equal(url.searchParams.get("q"), "75");
  assert.equal(url.searchParams.get("rect"), "1,2,30,40");
  assert.equal(url.searchParams.get("auto"), "format");
  assert.equal(url.searchParams.get("fit"), "max");
});

test("leave local and other hosts' images untouched", () => {
  for (const src of ["/icon.png", "https://example.org/example.jpg"]) {
    assert.equal(sanityImageLoader({ src, width: 320 }), src);
  }
});
