import React, { Suspense, lazy, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Html,
  PerformanceMonitor,
  useGLTF,
  useProgress,
} from "@react-three/drei";
import { Leva, useControls } from "leva";
import round from "lodash.round";
import Experience from "./Experience.jsx";
import SceneErrorBoundary from "./utils/SceneErrorBoundary.jsx";
import { assetPath } from "./utils/assetPath.js";

useGLTF.setDecoderPath(assetPath("draco/"));

const Perf = lazy(() =>
  import("r3f-perf").then((mod) => ({ default: mod.Perf }))
);

/**
 * Renders the desktop 3D Canvas, debug controls, progress loader, and error boundary.
 */
export default function DesktopCanvas() {
  const [isDebug, setDebug] = useState(window.location.hash !== "#debug");
  const [dpr, setDpr] = useState(1);
  const [sceneError, setSceneError] = useState(null);
  const [canvasKey, setCanvasKey] = useState(0);

  useEffect(() => {
    const handleHashChange = () => {
      setDebug(window.location.hash !== "#debug");
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleRetry = () => {
    setSceneError(null);
    setCanvasKey((prev) => prev + 1);
  };

  const { showPerf } = useControls(
    "General",
    { showPerf: false },
    { collapsed: true }
  );

  return (
    <main className="portfolio-main">
      <h1 className="sr-only">
        Nitya Gosain — Computer Science Engineering Student and Full Stack Developer
      </h1>
      {isDebug && <Leva hidden={isDebug} />}
      {sceneError && (
        <div className="scene-error-overlay" role="alert" aria-live="assertive">
          <div className="scene-error-card">
            <h2 className="scene-error-title">Unable to load 3D portfolio</h2>
            <p className="scene-error-message">
              {sceneError.message || "One or more 3D assets failed to load."}
            </p>
            <button type="button" className="button-1" onClick={handleRetry}>
              Retry
            </button>
          </div>
        </div>
      )}
      <Canvas
        key={canvasKey}
        className="r3f"
        aria-label="Interactive 3D portfolio scene for Nitya Gosain"
        camera={{
          fov: 45,
          near: 0.1,
          far: 20,
          dpr: dpr,
          position: [-3, 1.5, 6],
        }}
      >
        <SceneErrorBoundary
          onError={setSceneError}
          onRetry={handleRetry}
          fallback={null}
        >
          <Suspense fallback={<LoadingScreen />}>
            <PerformanceMonitor
              onChange={({ factor }) => setDpr(round(0.5 + 1.5 * factor, 1))}
            >
              <Experience />
            </PerformanceMonitor>
          </Suspense>
        </SceneErrorBoundary>
        {!isDebug && showPerf && (
          <Suspense fallback={null}>
            <Perf position="top-left" />
          </Suspense>
        )}
      </Canvas>
    </main>
  );
}

const LoadingScreen = () => {
  const { progress, loaded, total, item } = useProgress();
  const percentage = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <Html center>
      <div className="loader-container" role="status" aria-live="polite">
        <div className="loader loader-inline" aria-hidden="true"></div>
        <div className="loader-text">
          Loading 3D scene… {percentage}%
          {total > 0 ? ` (${loaded}/${total})` : ""}
        </div>
        {item && <span className="sr-only">Loading {item}</span>}
      </div>
    </Html>
  );
};
