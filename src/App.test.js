import React from "react";
import { render, screen, within } from "@testing-library/react";
import App from "./App";
import site from "./data/site.json";

describe("portfolio", () => {
  it("renders the headline", () => {
    render(<App />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent(/six live products/i);
    expect(h1).toHaveTextContent(/built and run by me/i);
  });

  it("features every product, each linking to its live site", () => {
    render(<App />);
    expect(site.products).toHaveLength(6);
    const reel = document.getElementById("products");
    site.products.forEach((p) => {
      expect(within(reel).getByRole("heading", { level: 3, name: p.name })).toBeInTheDocument();
      const links = within(reel).getAllByRole("link", { name: new RegExp(p.domain.replace(".", "\\."), "i") });
      expect(links.some((a) => a.getAttribute("href") === p.url)).toBe(true);
    });
  });

  it("lists the other projects", () => {
    render(<App />);
    site.archive.forEach((item) => {
      expect(screen.getByText(item.name)).toBeInTheDocument();
    });
  });

  it("mentions the conference talk", () => {
    render(<App />);
    expect(screen.getByText(/Zdalna Liderkonferencja/)).toBeInTheDocument();
  });

  it("offers a way to get in touch", () => {
    render(<App />);
    const mail = screen.getByRole("link", { name: new RegExp(site.person.email.replace(".", "\\."), "i") });
    expect(mail).toHaveAttribute("href", `mailto:${site.person.email}`);
  });
});
