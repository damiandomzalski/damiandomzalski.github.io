import React from "react";
import { act, render, screen, within } from "@testing-library/react";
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

  it("switches the hero preview with a swipe on touch screens", () => {
    const { container } = render(<App />);
    const active = () => container.querySelector(".hl-row.is-active .hl-name").textContent;
    const stage = container.querySelector(".stage");
    // jsdom has no PointerEvent, so a MouseEvent with a pointer event name stands in for it
    const touch = (type, x) =>
      act(() => {
        stage.dispatchEvent(new MouseEvent(type, { clientX: x, clientY: 100, bubbles: true }));
      });

    expect(screen.getByText(/swipe to switch products/i)).toBeInTheDocument();
    expect(active()).toBe(site.products[0].name);

    touch("pointerdown", 240);
    touch("pointerup", 100);
    expect(active()).toBe(site.products[1].name);
    expect(screen.queryByText(/swipe to switch products/i)).not.toBeInTheDocument();

    touch("pointerdown", 100);
    touch("pointerup", 240);
    expect(active()).toBe(site.products[0].name);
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
