import { describe, expect, it } from "vitest";
import { checkCopy } from "../../scripts/copy-rules";

describe("copy check", () => {
  it("catches dashes, the wrong word and years", () => {
    const bad = 'export const a = <p>Buy tokens — since 1999</p>;';
    expect(checkCopy("a.tsx", bad)).toHaveLength(3);
  });
  it("allows plain words", () => {
    expect(checkCopy("a.tsx", "export const a = <p>You have 5 credits</p>;")).toEqual([]);
  });
});
