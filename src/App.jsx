import React, { Suspense, lazy, useState } from "react";
import { isMobile } from "react-device-detect";
import { PORTFOLIO_EMBED_URL } from "./utils/constants.js";
import "./style.css";

const DesktopCanvas = lazy(() => import("./DesktopCanvas.jsx"));

/**
 * Main application component that renders either a mobile warning screen or the 3D experience.
 *
 * @returns {JSX.Element} The rendered application component.
 */
export default function App() {
  const [continueTo3D, setContinueTo3D] = useState(false);

  if (isMobile && !continueTo3D) {
    return <MobileExperience setContinueTo3D={setContinueTo3D} />;
  }

  return (
    <Suspense
      fallback={
        <main className="portfolio-main">
          <h1 className="sr-only">
            Nitya Gosain — Computer Science Engineering Student and Full Stack Developer
          </h1>
          <div className="loader-container loader-fullscreen" role="status" aria-live="polite">
            <div className="loader loader-inline" aria-hidden="true" />
            <div className="loader-text">Loading 3D portfolio…</div>
          </div>
        </main>
      }
    >
      <DesktopCanvas />
    </Suspense>
  );
}

/**
 * Mobile experience component that provides a warning message and options to either continue to the 3D experience or redirect to a mobile-friendly portfolio.
 * @param {*} param0 A function that sets the continueTo3D state to true.
 * @returns A mobile experience component.
 */
const MobileExperience = ({ setContinueTo3D }) => (
  <main
    className="mobile-screen"
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <h1 className="mobile-notice">
      Notice: This is an interactive 3D experience
      <br />
      which isn&apos;t optimized for mobile devices.
      <br />
      <br />
      Would you like to open this 3D site
      <br />
      or switch to the embedded mobile-friendly portfolio?
    </h1>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px", marginTop: "10px" }}>
      <button
        type="button"
        className="button-1"
        onClick={() => setContinueTo3D(true)}
      >
        Open 3D Portfolio
      </button>
      <button
        type="button"
        className="button-1"
        onClick={() => (window.location.href = PORTFOLIO_EMBED_URL)}
      >
        Open Embedded Portfolio
      </button>
    </div>
  </main>
);
