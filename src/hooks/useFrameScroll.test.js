import React from "react";
import { render, waitFor } from "@testing-library/react";
import useFrameScroll from "./useFrameScroll";

function Probe({ update, enabled }) {
  useFrameScroll(update, enabled);
  return null;
}

const nextFrames = () => new Promise((resolve) => setTimeout(resolve, 60));

describe("useFrameScroll", () => {
  it("runs on mount and at most once per frame while scrolling", async () => {
    const update = jest.fn();
    render(<Probe update={update} />);
    expect(update).toHaveBeenCalledTimes(1);

    window.dispatchEvent(new Event("scroll"));
    window.dispatchEvent(new Event("scroll"));
    await waitFor(() => expect(update).toHaveBeenCalledTimes(2));
    await nextFrames();
    expect(update).toHaveBeenCalledTimes(2);
  });

  it("stays idle when disabled and stops listening after unmount", async () => {
    const idle = jest.fn();
    render(<Probe update={idle} enabled={false} />);
    window.dispatchEvent(new Event("scroll"));
    await nextFrames();
    expect(idle).not.toHaveBeenCalled();

    const update = jest.fn();
    const { unmount } = render(<Probe update={update} />);
    unmount();
    window.dispatchEvent(new Event("scroll"));
    await nextFrames();
    expect(update).toHaveBeenCalledTimes(1);
  });
});
