import React from "react";
import { Html } from "@react-three/drei";

/**
 * Error boundary for R3F 3D scene trees and Suspense asset loading.
 * Renders an accessible fallback via drei's <Html> inside <Canvas> and
 * optionally notifies a parent component so a full-page overlay can also be shown.
 */
export default class SceneErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("3D scene loading error:", error, info);
    if (typeof this.props.onError === "function") {
      this.props.onError(error);
    }
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
    if (typeof this.props.onRetry === "function") {
      this.props.onRetry();
    }
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback !== undefined) {
        return this.props.fallback;
      }

      const message =
        this.state.error?.message || "A 3D asset failed to load.";

      return (
        <Html center>
          <div
            role="alert"
            aria-live="assertive"
            className="scene-error-card"
          >
            <h2 className="scene-error-title">Unable to load 3D scene</h2>
            <p className="scene-error-message">{message}</p>
            <button
              type="button"
              className="button-1"
              onClick={this.handleRetry}
            >
              Retry
            </button>
          </div>
        </Html>
      );
    }

    return this.props.children;
  }
}
