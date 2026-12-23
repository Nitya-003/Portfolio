import { handleClick, animateIn, animateOut } from "../utils/Helpers.jsx";
import ToggleFocusButton from "../utils/ToggleFocusButton.jsx";
import { useFrame, useThree } from "@react-three/fiber";
import { folder, useControls } from "leva";
import TitleText3D from "../utils/TitleText3D.jsx";
import Logo from "../contact/Logo.jsx";
import LocalEnvironment from "../utils/LocalEnvironment.jsx";
import { assetPath } from "../utils/assetPath.js";
import * as THREE from "three";
import gsap from "gsap";
import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import {
  Float,
  MeshPortalMaterial,
  Text,
  useGLTF,
} from "@react-three/drei";

const PROJECTS = [
  {
    id: 1,
    name: "Careerz",
    github: "https://github.com/Nitya-003/Careerz",
    siteReference: "",
    summary:
      "Career-discovery app suggesting paths from skills, interests, education & experience with match scores, progress tracking & saved roles.",
    tech: "React 18, TypeScript, Vite, Tailwind, Node, Express 5, SQLite (better-sqlite3), JWT + HTTP-only cookies, bcrypt",
  },
  {
    id: 2,
    name: "Legal-Ease",
    github: "https://github.com/Nitya-003/Legal-Ease",
    siteReference: "",
    summary:
      "AI platform that simplifies legal docs, flags financial/privacy/contract risks, masks PII, answers Q&A & exports PDF/DOCX/TXT reports.",
    tech: "Next.js 14, React 18, TypeScript, Tailwind v4, Radix UI, Prisma, SQLite, OpenAI + Anthropic Claude (Vercel AI SDK), pdf-lib, docx",
  },
  {
    id: 3,
    name: "Task-Pilot",
    github: "https://github.com/Nitya-003/Task-Pilot",
    siteReference: "",
    summary:
      "Explainable AI desktop agent automating file & folder management with DAG planning, dry-run, destructive-action approvals & sandboxing.",
    tech: "React 18, TypeScript, Vite 6, Tailwind 3, Python 3.11+, FastAPI, NetworkX, SQLAlchemy, OpenAI/Gemini/Ollama",
  },
  {
    id: 4,
    name: "Crude-Flow",
    github: "https://github.com/Nitya-003/Crude-Flow",
    siteReference: "",
    summary:
      "Simulated real-time crude-oil supply-chain dashboard tracking tankers & chokepoints, detecting anomalies & forecasting congestion.",
    tech: "React 19, TypeScript, Vite 8, Tailwind 4, FastAPI, WebSockets, scikit-learn (Isolation Forest, Ridge), pandas, NumPy",
  },
  {
    id: 5,
    name: "CropChain",
    github: "https://github.com/Nitya-003/CropChain",
    siteReference: "",
    summary:
      "Blockchain farm-to-consumer traceability with QR verification, role dashboards, auctions, IoT spoilage alerts & an AI chatbot.",
    tech: "Next.js 16, React 19, React Native/Expo, Node, Express, MongoDB, Redis/BullMQ, Solidity/Hardhat, Ethers.js, Gemini, Flask, Docker, AWS, Terraform",
  },
  {
    id: 6,
    name: "Share-It",
    github: "https://github.com/Nitya-003/Share-It",
    siteReference: "",
    summary:
      "Secure file-sharing app with expiring password links, AES-256 encryption, audit logs & analytics (Civora Nexus internship).",
    tech: "React 18, TypeScript, Vite, Tailwind, Node, Express, MongoDB, JWT, bcrypt, Multer, Helmet, Docker",
  },
];

/**
 * Contains the Projects scene.
 * @param {Object} props - The properties object.
 * @param {boolean} [props.startHidden=false] - Whether the scene starts scaled to 0 when lazy-mounted.
 * @param {Function} [props.onReady] - Callback invoked once the scene mounts with its ref populated.
 * @param {React.Ref} ref - The ref to be forwarded.
 * @returns {JSX.Element} Projects scene component.
 */
const ProjectsScene = forwardRef(
  ({ startHidden = false, isActive = true, onReady }, ref) => {
  /*
   * Imports
   */

  // Computer model
  const monitorModel = useGLTF(
    assetPath("models/computer_monitor_lowpoly/monitor.glb")
  );

  // Teeny keyboard model
  const teenyBoardModel = useGLTF(
    assetPath("models/teenyboard/cartoon_mini_keyboard.glb")
  );

  // Plant Model
  const plantModel = useGLTF(
    assetPath("models/plant/low_poly_style_plant.glb")
  );

  // Box model
  const { nodes } = useGLTF(assetPath("aobox-transformed.glb"));

  // Object color palette
  const [colorPalette] = useState([
    "#ae2012",
    "#005f73",
    "#4f772d",
    "#43aa8b",
    "#564592",
    "#9c4724",
  ]);

  const projects = PROJECTS;

  // State of properties
  const [isAnimating, setIsAnimating] = useState(false);

  // Scene reference
  const scene = useRef();
  const { camera } = useThree();

  // Reference to logos
  const githubLogoRef = useRef();
  const siteLogoRef = useRef();

  // Animate logos
  useFrame((state) => {
    // Animate only if the scene is visible
    if (scene.current.visible) {
      // Animate the logos if they exist
      if (githubLogoRef.current) {
        githubLogoRef.current.position.y =
          0.01 * Math.sin(state.clock.getElapsedTime() * 1.8) - 0.35; // Adjust the rotation speed as needed
      }
      if (siteLogoRef.current) {
        siteLogoRef.current.position.y =
          0.01 * Math.cos(state.clock.getElapsedTime() * 1.75) - 0.35; // Adjust the rotation speed as needed
      }
    }
  });

  // Forwarding the ref, used to trigger animations in experience.jsx
  useImperativeHandle(ref, () => ({
    // Used to tell whether the scene is hidden or not
    scale: scene.current.scale,

    /** Toggle the in/out animation */
    toggleAnimateOut: () => {
      toggleAnimation(scene, camera, isAnimating, setIsAnimating);
    },

    /**  Toggle scene vis without the animation*/
    toggleOut: () => {
      ToggleNoAnimation(scene, isAnimating, setIsAnimating);
    },
  }));

  useEffect(() => {
    if (typeof onReady === "function") {
      onReady();
    }
  }, []);

  /*
   * Leva controls
   */
  const {
        sp_x, sp_y, sp_z,
        sr_x, sr_y, sr_z,
        MonitorX, MonitorY, scale,
        portalX, portalY, portalZ, portalScale,
        KbrdX, KbrdY, KbrdZ, KbrdScl,
        PlntX, PlntY, PlntZ, PlntScl,
    } = useControls(
    "Projects Scene",
    {
        "Scene Position": folder(
            { sp_x: 0.0, sp_y: -0.15, sp_z: -0.2 },
            { collapsed: true }
        ),

      "Scene rotation": folder(
        { sr_x: -0.1177, sr_y: -0.0544, sr_z: -0 },
        { collapsed: true }
      ),

      "Monitor Ctrls": folder(
        {
          MonitorX: { value: 0, step: 0.01 },
          MonitorY: { value: -0.28, step: 0.01 },
          scale: { value: 0.5, step: 0.01 },
        },
        { collapsed: true }
      ),

      "teenyBoard Ctrls": folder(
        {
          KbrdX: { value: 0, step: 0.01 },
          KbrdY: { value: -0.3, step: 0.01 },
          KbrdZ: { value: 0.57, step: 0.01 },
          KbrdScl: { value: 0.0036, step: 0.0001 },
        },
        { collapsed: true }
      ),

      "Plant Ctrls": folder(
        {
          PlntX: { value: -1.19, step: 0.01 },
          PlntY: { value: -0.31, step: 0.01 },
          PlntZ: { value: -0.07, step: 0.01 },
          PlntScl: { value: 0.00106, step: 0.00001 },
        },
        { collapsed: true }
      ),

      "Portal Ctrls": folder(
        {
          portalX: { value: 0, step: 0.01 },
          portalY: { value: 1.45, step: 0.01 },
          portalZ: { value: -0.22, step: 0.001 },
          portalScale: { value: 1.89, step: 0.01 },
        },
        { collapsed: true }
      ),

      projectNum: {
        value: 0,
        min: 0,
        max: 5,
        step: 1,
        onChange: (v) => {
          setProjectNumber(v);
        },
      },
    },
    { collapsed: true }
  );

  /**
   * Lets the setProjNum method know if its been called recently,
   * to prevent users from spamming the change projects buttons.
   */
  const [projectButtonCooldown, setProjectButtonCooldown] = useState(false);

  /**
   * Sets the project number to the given project number, wrapping cleanly across all projects.
   * @param {number} number - Target project index.
   */
  async function setProjNum(number) {
    // Button is on a cooldown if this is true
    if (projectButtonCooldown) return;

    // Make sure the buttons cant be spammed
    setProjectButtonCooldown(true);

    const max = projects.length;
    const formattedNumber = ((number % max) + max) % max;

    // Set number
    setProjectNumber(formattedNumber);

    // Wait half a second
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Allow button to be pressed again
    setProjectButtonCooldown(false);
  }

  /*
   * Project variables
   */

  const [projectNumber, setProjectNumber] = useState(0);
  const currentProject = projects[projectNumber] || projects[0];
  const projectTitle = currentProject.name;
  const projectSummary = currentProject.summary;
  const projectTech = currentProject.tech;
  const projectSite = currentProject.siteReference;
  const projectGitHub = currentProject.github;

  const githubPositionX =
    projectGitHub !== "" && projectSite !== "" ? -0.3 : 0;
  const sitePositionX =
    projectGitHub !== "" && projectSite !== "" ? 0.3 : 0;

  // Allow Left/Right arrow keys to cycle projects when Projects scene is active
  useEffect(() => {
    if (!isActive) return;
    const onKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        setProjNum(projectNumber - 1);
      } else if (e.key === "ArrowRight") {
        setProjNum(projectNumber + 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isActive, projectNumber, projectButtonCooldown]);

  // Tracks if a component was clicked recently, prevents spamming
  const [recentClick, setrecentClick] = useState(false);

  // State for focusing the arrows
  const [focusedLogo, setFocusedLogo] = useState("start");

  const rightArrow = useRef()
  const leftArrow = useRef()

  // Change animations when logo is focused
  useEffect(() => {
    switch (focusedLogo) {
      case "none":
        animateOut([leftArrow, rightArrow]);
        break;

      case "left":
        animateOut([rightArrow]);
        animateIn([leftArrow]);
        break;
        
      case "right":
        animateOut([leftArrow]);
        animateIn([rightArrow]);
      default:
        break;
        
    }
  }, [focusedLogo]);

  // START OF RETURN (here for legibility) ***********
  return (
    <group
      key={"FullProjectScene"}
      ref={scene}
      scale={startHidden ? 0 : 2}
      visible={!startHidden}
      position={[sp_x, sp_y, sp_z]}
      rotation={[sr_x, Math.PI - sr_y, sr_z]}
    >
      <Float rotationIntensity={0.4} floatIntensity={0.1}>
        {/* Monitor model */}
        <primitive
          key={`projectMonitor`}
          object={monitorModel.scene}
          position={[MonitorX, MonitorY, 0]}
          scale={scale}
          textAlign="center"
        >
          {/* Monitor Portal */}
          <mesh
            key={`monitorPortal`}
            position={[portalX, portalY, portalZ]}
            scale={portalScale}
          >
            <planeGeometry key={`monitorPortalPlane`} args={[2, 1]} />

            {/* Portal Material, everything inside appears in a 'separate' space */}
            <MeshPortalMaterial key={`monitorPortalMat`}>

              {/* Portal lighting */}
              <ambientLight intensity={0.5} key={`monitorPortalAmbLi`} />
              <LocalEnvironment resolution={32} key={`monitorPortalEnv`} />

              {/** Inner box */}
              <mesh
                castShadow
                receiveShadow
                rotation-y={-Math.PI * 0.5}
                geometry={nodes.Cube.geometry}
                scale-y={0.5}
                scale-x={0.5}
                key={`innerBox`}
              >
                {/* Mesh */}
                <meshStandardMaterial
                  color={colorPalette[projectNumber % 6]}
                  key={`innerBoxMat`}
                />
                <spotLight
                  castShadow
                  color={colorPalette[projectNumber % 6]}
                  intensity={2}
                  position={[10, 10, 10]}
                  angle={0.15}
                  penumbra={1}
                  shadow-normalBias={0.05}
                  shadow-bias={0.0001}
                  key={`innerBoxSpotLight`}
                />
              </mesh>

              {/* Title 3D Text */}
              <TitleText3D title={projectTitle} position={[0, 0.35, -0.1]} />

              {/* Centered 2-line Summary & Tech List */}
              <group position={[0, 0.14, -0.22]}>
                <Text
                  font={assetPath("fonts/anek-bangla-v5-latin-500.woff")}
                  fontSize={0.044}
                  lineHeight={1.25}
                  maxWidth={1.32}
                  textAlign="center"
                  anchorX="center"
                  anchorY="top"
                  color="#ffffff"
                >
                  {projectSummary}
                </Text>
                <Text
                  font={assetPath("fonts/anek-bangla-v5-latin-500.woff")}
                  fontSize={0.034}
                  lineHeight={1.2}
                  maxWidth={1.32}
                  position={[0, -0.19, 0]}
                  textAlign="center"
                  anchorX="center"
                  anchorY="top"
                  color="#bae6fd"
                >
                  {`Tech: ${projectTech}`}
                </Text>
              </group>

              {/* Arrows to toggle between projects */}
              <TitleText3D
                ref={leftArrow}
                title={"←"}
                useNormal
                position={[-0.9, 0, -0.2]}
                onClick={() => {
                  setProjNum(projectNumber - 1);
                }}
                onPointerEnter={() => setFocusedLogo("left")}
                onPointerLeave={() => setFocusedLogo("none")}
              />
              <TitleText3D
                ref={rightArrow}
                title={"→"}
                useNormal
                position={[0.9, 0, -0.2]}
                onClick={() => {
                  setProjNum(projectNumber + 1);
                }}
                onPointerEnter={() => setFocusedLogo("right")}
                onPointerLeave={() => setFocusedLogo("none")}
              />

              {/* GitHub reference link (only appears if there's a reference) */}
              <Logo
                ref={githubLogoRef}
                key={`githubRef`}
                kind="github"
                position={[githubPositionX, -0.35, -0.2]}
                rotation={[0, Math.PI / 2, 0]}
                scale={0.3}
                visible={projectGitHub !== ""}
                onClick={() => handleClick(projectGitHub, recentClick, setrecentClick)}
              />

              {/* Site reference link (only appears if there's a reference) */}
              {projectSite !== "" && (
                <Logo
                  ref={siteLogoRef}
                  key={`siteref`}
                  kind="website"
                  position={[sitePositionX, -0.35, -0.2]}
                  rotation={[0, Math.PI / 2, 0]}
                  scale={0.3}
                  onClick={() => handleClick(projectSite, recentClick, setrecentClick)}
                />
              )}

            </MeshPortalMaterial>
          </mesh>
        </primitive>

        {/* Projects title */}
        <Text
          font={assetPath("fonts/anek-bangla-v5-latin-600.woff")}
          fontSize={0.3}
          position={[1.4, 0.5, 0.4]}
          rotation-y={-1}
          rotation-z={0}
          maxWidth={2}
          lineHeight={1}
          color="#87ceeb"
        >
          Projects
        </Text>

        {/* Focus button */}
        <ToggleFocusButton scale={0.5} rotation={[-0.3,0,0]} position={[0,-0.23,-0.1]} page={'projects'} />

        {/* Plant */}
        <primitive
          key={"projectPlant"}
          object={plantModel.scene}
          position={[PlntX, PlntY, PlntZ]}
          scale={PlntScl}
        />

        {/* Teeny Board */}
        {/* Put teeny board in a different float so it feels separated from the rest of the scene */}
        <Float rotationIntensity={0.4} floatIntensity={0}>
          <primitive
            key={`projectTeenyBoard`}
            object={teenyBoardModel.scene}
            position={[KbrdX, KbrdY, KbrdZ]}
            scale={KbrdScl}
          />
        </Float>
      </Float>
    </group>
  );
});

export default ProjectsScene;


/**
 * Toggles the animation in and out for the scene.
 * @param {Object} scene The scene to animate
 * @param {THREE.Camera} camera the scene camera, used in GSAP animations
 * @param {boolean} isAnimating The state of the animation
 * @param {Function} setIsAnimating The function to set the state of the animation
 */
function toggleAnimation(scene, camera, isAnimating, setIsAnimating) {
  // stop animation from being called multiple times
  if (isAnimating) {
    return;
  }

  // Set the state to animating
  setIsAnimating(true);

  // Toggle visibility
  scene.current.visible = true;

  // Toggle scale
  const targetScale =
    scene.current.scale.x === 2 ? { x: 0, y: 0, z: 0 } : { x: 2, y: 2, z: 2 };

  // Target rotation
  const targetRotation =
    scene.current.scale.x === 2 ? Math.PI - 0.1575 : -0.1575;

  // Animate the scale
  gsap.to(scene.current.scale, {
    duration: 0.5,
    x: targetScale.x,
    y: targetScale.y,
    z: targetScale.z,
    ease: "power2.inOut",
    onUpdate: () => {
      camera.updateProjectionMatrix();
    },
    // Hide the scene when the animation is complete
    onComplete: () => {
      if (targetScale.x === 0) {
        scene.current.visible = false;
      }
      setIsAnimating(false);
    },
  });

  // Animate the rotation
  gsap.to(scene.current.rotation, {
    duration: 0.5,
    y: targetRotation,
    ease: "power2.inOut",
    onUpdate: () => {
      camera.updateProjectionMatrix();
    },
    onComplete: () => {
      setIsAnimating(false);
    },
  });
}

/**
 * Toggles the scene without the animation.
 * @param {Object} scene the scene to toggle
 * @param {boolean} isAnimating The state of the animation
 * @param {Function} setIsAnimating Function to set the state of the animation
 */
function ToggleNoAnimation(scene, isAnimating, setIsAnimating) {
  // stop animation from being called multiple times
  if (isAnimating) {
    return;
  }

  // Set the state to animating
  setIsAnimating(true);

  // Toggle visibility
  scene.current.visible = true;

  // Toggle scale
  if (scene.current.scale.x > 0) {
    scene.current.scale.x = 0;
    scene.current.scale.y = 0;
    scene.current.scale.z = 0;

    // If the scale is 0, hide the scene
    scene.current.visible = false;
  } else {
    scene.current.scale.x = 2;
    scene.current.scale.y = 2;
    scene.current.scale.z = 2;
  }

  // Set the state to not animating
  setIsAnimating(false);
}
