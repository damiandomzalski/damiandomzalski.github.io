import { sentences } from "./text";

describe("sentences", () => {
  it("splits on sentence endings and keeps the spacing, so joining gives the original text", () => {
    const text = "One. Two! Three? Four.";
    expect(sentences(text)).toEqual(["One.", " Two!", " Three?", " Four."]);
    expect(sentences(text).join("")).toBe(text);
  });

  it("does not split inside prices or domain names", () => {
    expect(sentences("It costs from 12.99 zł. Visit flashfeed.pl today.")).toEqual([
      "It costs from 12.99 zł.",
      " Visit flashfeed.pl today.",
    ]);
  });

  it("keeps a trailing fragment and handles empty text", () => {
    expect(sentences("Done. Almost")).toEqual(["Done.", " Almost"]);
    expect(sentences("")).toEqual([]);
  });
});
