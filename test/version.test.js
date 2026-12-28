"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

// GitHub Pages fills this in when it builds the site, so Compass's Lab can say which release is
// running (Compass app contract, section 1.3). Pages fills in only a file that opens with front matter.
test("version.json is filled in by the release, and is JSON once it is", () => {
  const file = fs.readFileSync(path.join(__dirname, "..", "version.json"), "utf8");
  const [, front, body] = /^---\n([\s\S]*?)---\n([\s\S]*)$/.exec(file);
  assert.match(front, /layout: null/);
  const built = body
    .replace("{{ site.github.build_revision | slice: 0, 7 }}", "e0e8d6d")
    .replace("{{ site.time | date_to_xmlschema }}", "2026-12-26T01:41:01+00:00");
  assert.deepEqual(JSON.parse(built), { version: "e0e8d6d", updatedAt: "2026-12-26T01:41:01+00:00" });
});
