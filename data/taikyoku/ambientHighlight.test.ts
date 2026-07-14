import { describe, expect, it } from "vitest";
import { pickAmbientHighlight } from "./ambientHighlight";

describe("pickAmbientHighlight", () => {
  it("does not immediately repeat or replace the selected hexagram", () => {
    expect(pickAmbientHighlight(0, 1, 0)).toBe(2);
    expect(pickAmbientHighlight(62, 63, 1)).toBe(61);
  });

  it("always returns a valid hexagram index", () => {
    expect(pickAmbientHighlight(null, null, 0)).toBe(0);
    expect(pickAmbientHighlight(null, null, 0.999999)).toBe(63);
  });
});
