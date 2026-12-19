import React from "react";
import { Lock, StatusIcons } from "./Icons";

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

// The status bar takes the colour of the page header (--bar), so the capture looks like it sits under a real one.
export function Phone({ className = "", children }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-view">
        <div className="phone-bar" aria-hidden="true">
          <span className="phone-time">9:41</span>
          <StatusIcons className="phone-sys" />
        </div>
        <div className="phone-page">{children}</div>
      </div>
      <span className="phone-island" aria-hidden="true" />
    </div>
  );
}
