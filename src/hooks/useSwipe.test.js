import React, { useRef } from "react";
import { act, render } from "@testing-library/react";
import useSwipe from "./useSwipe";

function Probe({ onSwipe }) {
  const ref = useRef(null);
  useSwipe(ref, onSwipe);
  return <div ref={ref} data-testid="surface" />;
}

// jsdom has no PointerEvent, so a MouseEvent with a pointer event name stands in for it.
const fire = (el, type, x, y, extra = {}) =>
  act(() => {
    const e = new MouseEvent(type, { clientX: x, clientY: y, bubbles: true });
    Object.assign(e, extra);
    el.dispatchEvent(e);
  });

const swipe = (el, from, to, extra) => {
  fire(el, "pointerdown", from[0], from[1], extra);
  fire(el, "pointerup", to[0], to[1], extra);
};

describe("useSwipe", () => {
  it("reports 1 for a swipe left and -1 for a swipe right", () => {
    const onSwipe = jest.fn();
    const { getByTestId } = render(<Probe onSwipe={onSwipe} />);
    const el = getByTestId("surface");
    swipe(el, [200, 100], [120, 104]);
    swipe(el, [100, 100], [190, 96]);
    expect(onSwipe.mock.calls).toEqual([[1], [-1]]);
  });

  it("ignores short moves, mostly vertical moves and the mouse", () => {
    const onSwipe = jest.fn();
    const { getByTestId } = render(<Probe onSwipe={onSwipe} />);
    const el = getByTestId("surface");
    swipe(el, [200, 100], [180, 100]);
    swipe(el, [200, 100], [140, 260]);
    swipe(el, [200, 100], [100, 100], { pointerType: "mouse" });
    expect(onSwipe).not.toHaveBeenCalled();
  });

  it("drops a gesture the browser cancelled", () => {
    const onSwipe = jest.fn();
    const { getByTestId } = render(<Probe onSwipe={onSwipe} />);
    const el = getByTestId("surface");
    fire(el, "pointerdown", 200, 100);
    fire(el, "pointercancel", 200, 100);
    fire(el, "pointerup", 100, 100);
    expect(onSwipe).not.toHaveBeenCalled();
  });
});
