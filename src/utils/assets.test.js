import { clamp, pad, shot, smoothstep, themeVars } from "./assets";

describe("asset helpers", () => {
  it("builds screenshot paths", () => {
    expect(shot("monivo", "d-top")).toBe("/images/products/monivo-d-top.webp");
  });

  it("clamps values and eases between 0 and 1", () => {
    expect(clamp(5, 0, 1)).toBe(1);
    expect(clamp(-1, 0, 1)).toBe(0);
    expect(smoothstep(0)).toBe(0);
    expect(smoothstep(0.5)).toBe(0.5);
    expect(smoothstep(1)).toBe(1);
  });

  it("pads numbers to two digits", () => {
    expect(pad(3)).toBe("03");
    expect(pad(12)).toBe("12");
  });

  it("turns a product theme into CSS variables with rgb channels", () => {
    expect(themeVars({ c1: "#a35cf5", c2: "#fff", bar: "#0a0813" })).toEqual({
      "--c1": "#a35cf5",
      "--c2": "#fff",
      "--c1-rgb": "163, 92, 245",
      "--c2-rgb": "255, 255, 255",
      "--bar": "#0a0813",
      "--bar-ink": "#ffffff",
    });
  });

  it("picks dark status bar text on light pages and falls back to a dark bar", () => {
    expect(themeVars({ c1: "#000", c2: "#000", bar: "#fff8f2" })["--bar-ink"]).toBe("#111114");
    const fallback = themeVars({ c1: "#000", c2: "#000" });
    expect(fallback["--bar"]).toBe("#0b0b10");
    expect(fallback["--bar-ink"]).toBe("#ffffff");
  });
});
