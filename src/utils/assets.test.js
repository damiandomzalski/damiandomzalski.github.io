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
    expect(themeVars({ c1: "#a35cf5", c2: "#fff" })).toEqual({
      "--c1": "#a35cf5",
      "--c2": "#fff",
      "--c1-rgb": "163, 92, 245",
      "--c2-rgb": "255, 255, 255",
    });
  });
});
