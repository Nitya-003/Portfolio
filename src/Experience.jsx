import {
  Html,
  ContactShadows,
  PresentationControls,
  usePerformanceMonitor,
  OrbitControls,
  useProgress,
} from "@react-three/drei";
import { Suspense, lazy, useEffect, useRef, useState } from "react";
import LaptopScene from "./homepage/LaptopScene";
import LocalEnvironment from "./utils/LocalEnvironment.jsx";
import SceneErrorBoundary from "./utils/SceneErrorBoundary.jsx";
import { useThree } from "@react-three/fiber";
import gsap from "gsap";

import { useControls } from "leva";

const ProjectsScene = lazy(() => import("./projects/ProjectsScene"));
const ExperienceScene = lazy(() => import("./experience/ExperienceScene"));
const ContactScene = lazy(() => import("./contact/ContactScene"));

function LazySceneFallback({ label }) {
  const { progress } = useProgress();
  const pct = Math.min(100, Math.max(0, Math.round(progress)));
  return (
    <Html center>
      <div className="loader-container" role="status" aria-live="polite">
        <div className="loader loader-inline" aria-hidden="true"></div>
        <div className="loader-text">
          {label} {pct > 0 ? `${pct}%` : ""}
        </div>
      </div>
    </Html>
  );
}

/**
 * Contains the full R3F experience
 * @returns the R3F experience
 */
export default function Experience() {
  /*
   * Toggle shadows based on performance
   */

  const [staticShadows] = useState(false);

  const [shadowVis, setShadowVis] = useState(true);

  const onIncline = () => {
    if (!shadowVis) {
      setShadowVis(true);
      console.info("Quality restored");
    }
  };

  const onDecline = () => {
    if (shadowVis) {
      setShadowVis(false);
      console.warn("Low performance detected, reducing quality");
    }
  };

  /**
   * Allows us to toggle the shadows
   */
  usePerformanceMonitor({ onIncline, onDecline });

  // Toggle for finished loading
  const [loading, setLoading] = useState(true);

  // Toggle for animation
  const [animating, setAnimating] = useState(false);

  // Currently selected page set to start so we can animate in
  const [currentPageName, setCurrentPageName] = useState("home");
  const activePageRef = useRef("home");

  // Track which lazy scenes have been requested so they stay mounted once loaded
  const [loadedScenes, setLoadedScenes] = useState({
    projects: false,
    experience: false,
    contact: false,
  });

  // Page refs
  const home = useRef();
  const projects = useRef();
  const experience = useRef();
  const contact = useRef();

  const pageRefs = {
    home,
    projects,
    experience,
    contact,
  };


  // Ref for loading plane
  const loadingPlane = useRef();

  // Import camera for gsap animation
  const { camera } = useThree();

  /* Called on first render
   * Used to load the program and do transition animation
   */
  useEffect(() => {
    // Define load function async
    async function load() {
      // Set loading
      setLoading(true);
      setAnimating(true);

      // Successful load, animate opacity for fade-in transition
      gsap.to(loadingPlane.current.material, {
        duration: 0.35,
        opacity: 0,
        ease: "power2.inOut",
        onUpdate: () => {
          if (loadingPlane.current) {
            loadingPlane.current.material.needsUpdate = true;
          }
          camera.updateProjectionMatrix();
        },
        onComplete: () => {
          // Let program know were finished
          setLoading(false);
          setAnimating(false);
        },
      });
    }

    // Call load
    load();
  }, []);

  /**
   * Sets the current page and plays an animation to switch to it.
   * @param {*} pageName the name of selected page.
   */
  async function SetPage(pageName) {
    if (animating) return;
    if (pageName === currentPageName) return;

    // Set animating
    setAnimating(true);
    activePageRef.current = pageName;

    // Animate all mounted visible pages out
    Object.values(pageRefs).forEach((pageRef) => {
      if (pageRef.current && pageRef.current.scale.x > 0) {
        pageRef.current.toggleAnimateOut();
      }
    });

    // wait for animation to finish
    await new Promise((r) => setTimeout(r, 500));

    // Set the current page
    setCurrentPageName(pageName);

    // If lazy scene isn't mounted yet, trigger mount (its onReady will animate it in)
    if (pageName !== "home" && !loadedScenes[pageName]) {
      setLoadedScenes((prev) => ({ ...prev, [pageName]: true }));
      setAnimating(false);
      return;
    }

    // Animate already-mounted page in
    const targetRef = pageRefs[pageName];
    if (targetRef?.current && targetRef.current.scale.x === 0) {
      targetRef.current.toggleAnimateOut();
    }

    // wait for animation to finish
    await new Promise((r) => setTimeout(r, 500));

    // Set animating
    setAnimating(false);
  }

  const makeOnReady = (pageName, pageRef) => () => {
    if (
      activePageRef.current === pageName &&
      pageRef.current &&
      pageRef.current.scale.x === 0
    ) {
      pageRef.current.toggleAnimateOut();
    }
  };

  const renderScenes = () => (
    <>
      <LaptopScene
        ref={home}
        isSceneLoading={loading}
        isActive={currentPageName === "home"}
      />

      {loadedScenes.projects && (
        <SceneErrorBoundary>
          <Suspense fallback={<LazySceneFallback label="Loading Projects…" />}>
            <ProjectsScene
              ref={projects}
              startHidden
              isActive={currentPageName === "projects"}
              onReady={makeOnReady("projects", projects)}
            />
          </Suspense>
        </SceneErrorBoundary>
      )}

      {loadedScenes.experience && (
        <SceneErrorBoundary>
          <Suspense fallback={<LazySceneFallback label="Loading Experience…" />}>
            <ExperienceScene
              ref={experience}
              startHidden
              isActive={currentPageName === "experience"}
              onReady={makeOnReady("experience", experience)}
            />
          </Suspense>
        </SceneErrorBoundary>
      )}

      {loadedScenes.contact && (
        <SceneErrorBoundary>
          <Suspense fallback={<LazySceneFallback label="Loading Contact…" />}>
            <ContactScene
              ref={contact}
              startHidden
              isActive={currentPageName === "contact"}
              onReady={makeOnReady("contact", contact)}
            />
          </Suspense>
        </SceneErrorBoundary>
      )}
    </>
  );

  /**
   * Allows us to use orbit controls on the debug screen.
   */
  const { orbitControls } = useControls('General', { orbitControls: false });

  // START OF RETURN STATEMENT (Here for legibility) ***************************************************
  return (
    <>
      {/* Loading screen/block */}
      <mesh
        position={[-1.5, 0, 4.08]}
        rotation-y={-0.5}
        ref={loadingPlane}
        visible={loading}
      >
        <planeGeometry args={[10, 10]} />
        <meshBasicMaterial color="#3d424a" transparent />
      </mesh>

      {/* NavBar */}
      <Html
        center
        position={[0, 2.35, 0]}
        style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "nowrap",
          justifyContent: "center",
          alignItems: "center",
          width: "max-content",
          whiteSpace: "nowrap",
        }}
      >
        <nav aria-label="Primary" className="nav-links">
          {[
            { id: "home", label: "HOME" },
            { id: "projects", label: "PROJECTS" },
            { id: "experience", label: "EXPERIENCE" },
            { id: "contact", label: "CONTACT" },
          ].map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className="nav-button"
              aria-current={currentPageName === id ? "page" : undefined}
              onClick={() => SetPage(id)}
              style={{
                color: currentPageName === id ? "#87ceeb" : "white",
              }}
            >
              {label}
            </button>
          ))}
        </nav>
      </Html>

      {/* Controls reflections and lighting */}
      <LocalEnvironment />

      {/* Background color */}
      <fog attach="fog" args={["#2d3137", 10, 20]} />

      {/* Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.5, 0]}
        receiveShadow
      >
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#2d3137" />
      </mesh>

      {/* Wall for fog */}
      <mesh rotation={[0, -Math.PI * 0.25, 0]} position={[10, -1.5, -30]}>
        <planeGeometry args={[100, 30]} />
        <meshBasicMaterial color="#2d3137" />
      </mesh>

      {/* Allows the user to control the camera, with limits. Using ternary operator for debug, if we want to see orbit controls */}
      {!orbitControls ? <PresentationControls
        global
        // Global rotation
        rotation={[0.13, 0.1, 0]}
        // Amount of vertical rotation
        polar={[-0.4, 0.2]}
        // Amt Horizontal rotation
        azimuth={[-1, 0.75]}
        // Animation for dragging
        config={{ mass: 2, tension: 400 }}
        // animation to snap back on release
        snap={{ mass: 4, tension: 400 }}
      >
        {/* SCENES */}
        {renderScenes()}
      </PresentationControls> : <>
      <OrbitControls/>
        {renderScenes()}
      </>}

      {/* Shadows (show if performance allows) */}
      {shadowVis && (
        <ContactShadows
          key={`shadows-${currentPageName}`}
          position-y={-1.4}
          opacity={0.4}
          // Bake shadow cleanly over 30 frames instead of re-blurring infinitely
          frames={staticShadows ? 1 : 30}
          resolution={256}
          scale={10}
          blur={2.4}
        />
      )}
    </>
  );
}
