import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const supported = () => typeof window !== "undefined" && typeof window.matchMedia === "function";

export default function useReducedMotion() {
  const [reduced, setReduced] = useState(() => (supported() ? window.matchMedia(QUERY).matches : false));

  useEffect(() => {
    if (!supported()) return undefined;
    const mq = window.matchMedia(QUERY);
    const onChange = () => setReduced(mq.matches);
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else if (mq.addListener) mq.addListener(onChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", onChange);
      else if (mq.removeListener) mq.removeListener(onChange);
    };
  }, []);

  return reduced;
}
