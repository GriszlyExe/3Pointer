import { describe, it, expect } from "vitest";
import { merge } from "./14";

describe("merge", () => {

  it("merges three sorted columns into ascending order", () => {
    const col1 = [3, 2, 1]; // descending
    const col2 = [1, 2, 3]; // ascending
    const col3 = [0, 4, 5]; // ascending
    expect(merge(col1, col2, col3)).toEqual([0, 1, 1, 2, 2, 3, 3, 4, 5]);
  });

  it("handles an empty col3", () => {
    expect(merge([3, 2, 1], [1, 2, 3], [])).toEqual([1, 1, 2, 2, 3, 3]);
  });

  it("handles an empty col1", () => {
    expect(merge([], [1, 3, 5], [2, 4, 6])).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("handles all empty columns", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it("handles a single non-empty column[Descending]", () => {
    expect(merge([5, 3, 1], [], [])).toEqual([1, 3, 5]);
  });

  it("handles a single non-empty column [Ascending]", () => {
    expect(merge([], [1, 2, 3], [])).toEqual([1, 2, 3]);
  });

  it("duplicates", () => {
    expect(merge([2, 2], [2, 2], [2, 2])).toEqual([2, 2, 2, 2, 2, 2]);
  });

  it("emits every element exactly once (length preserved)", () => {
    const col1 = [9, 6, 3];
    const col2 = [1, 4, 7];
    const col3 = [2, 5, 8];
    const out = merge(col1, col2, col3);
    expect(out).toHaveLength(9);
    expect([...out].sort((a, b) => a - b)).toEqual(out);
  });
});
