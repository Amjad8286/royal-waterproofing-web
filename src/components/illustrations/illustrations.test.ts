import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Illustrations are inline SVG, which the e2e image scan can't see. This keeps
 * the no-people rule enforceable for them: drawings are made of shapes in brand
 * tokens only, never embedded pictures, so nothing can slip in unreviewed.
 */
const dir = join(process.cwd(), "src/components/illustrations");
const files = readdirSync(dir).filter((file) => file.endsWith(".tsx"));

describe("illustrations", () => {
  it("exist", () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it.each(files)("%s embeds no pictures, raster files or external references", (file) => {
    const source = readFileSync(join(dir, file), "utf8");
    expect(source).not.toMatch(/<image\b/i);
    expect(source).not.toMatch(/<foreignObject\b/i);
    expect(source).not.toMatch(/xlinkHref|xlink:href/);
    expect(source).not.toMatch(/\.(png|jpe?g|webp|avif|gif|bmp|heic)\b/i);
    expect(source).not.toMatch(/data:image\//i);
    expect(source).not.toMatch(/href=["{`]+\s*["'`]?https?:/i);
    expect(source).not.toMatch(/<(img|picture|Image|SiteImage)\b/);
  });

  it.each(files)("%s gives every role=img drawing a title", (file) => {
    const source = readFileSync(join(dir, file), "utf8");
    const drawings = source.match(/role="img"/g)?.length ?? 0;
    const titles = source.match(/<title\b/g)?.length ?? 0;
    expect(titles).toBeGreaterThanOrEqual(drawings);
  });
});
