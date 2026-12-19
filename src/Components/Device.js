import React from "react";
import { Lock } from "./Icons";

// Decorative device frames around the product captures.
export function Browser({ url, className = "", children }) {
  return (
    <div className={`browser ${className}`}>
      <div className="browser-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span className="browser-url">
          <Lock />
          {url}
        </span>
      </div>
      <div className="browser-view">{children}</div>
    </div>
  );
}

export function Phone({ className = "", children }) {
  return (
    <div className={`phone ${className}`}>
      <span className="phone-cam" aria-hidden="true" />
      <div className="phone-view">{children}</div>
    </div>
  );
}
