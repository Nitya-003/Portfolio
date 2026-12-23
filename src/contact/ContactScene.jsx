import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { Text } from "@react-three/drei";
import TitleText3D from "../utils/TitleText3D.jsx";
import { handleClick, animateIn, animateOut } from "../utils/Helpers.jsx";
import { assetPath } from "../utils/assetPath.js";
import { useThree } from "@react-three/fiber";
import { folder, useControls } from "leva";
import Pedestal from "./Pedestal";
import Logo from "./Logo";
import gsap from "gsap";

const CONTACT_ITEMS = [
  {
    id: "linkedin",
    kind: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nitya-gosain1103",
    z: -2,
    pedestalZ: -20,
    lightColor: { r: 5, g: 10, b: 100 },
  },
  {
    id: "github",
    kind: "github",
    label: "GitHub",
    href: "https://github.com/Nitya-003",
    z: 0,
    pedestalZ: 0,
    lightColor: { r: 54, g: 1, b: 63 },
  },
  {
    id: "email",
    kind: "email",
    label: "Email",
    href: "mailto:nityagosain@gmail.com",
    z: 2,
    pedestalZ: 20,
    lightColor: { r: 50, g: 2, b: 4 },
  },
];

const ContactScene = forwardRef(
  ({ startHidden = false, isActive = true, onReady }, ref) => {
  // State for animation
  const scene = useRef();
  const [isAnimating, setIsAnimating] = useState(false);

  // Grab camera from useThree for gsap animation
  const { camera } = useThree();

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

  // Leva controls
  const {
        sp_x, sp_y, sp_z,
        sr_x, sr_y, sr_z,
        ped_x, ped_y, ped_z,
        pedr_x, pedr_y, pedr_z,
        txt_x, txt_y, txt_z,
    } = useControls(
    "Contact Scene",
    {
      "Scene Position": folder(
        { sp_x: 0.0, sp_y: 0.0, sp_z: -0.2 },
        { collapsed: true }
      ),

      "Scene rotation": folder(
        { sr_x: -0.11, sr_y: 1.0, sr_z: 0 },
        { collapsed: true }
      ),

      "Pedestals Position": folder(
        { ped_x: 0, ped_y: -0.8, ped_z: 0.01 },
        { collapsed: true }
      ),

      "Pedestals Rotation": folder(
        { pedr_x: 0.0, pedr_y: 0.01, pedr_z: 0 },
        { collapsed: true }
      ),

      "Title Text Position": folder(
        { txt_x: 1.38, txt_y: 1.6, txt_z: -0.01 },
        { collapsed: true }
      ),
    },
    { collapsed: true }
  );

  /*
   * Point light
   */

  // Ref for the point light
  const pointLightRef = useRef();

  /*
   * Logos
   */

  const logoRefs = {
    linkedin: useRef(),
    github: useRef(),
    email: useRef(),
  };

  // State for focusing the logo
  const [focusedLogo, setFocusedLogo] = useState("none");

  // Change animations when logo is focused
  useEffect(() => {
    const allRefs = CONTACT_ITEMS.map((item) => logoRefs[item.id]);
    const activeItem = CONTACT_ITEMS.find((item) => item.id === focusedLogo);

    if (!activeItem) {
      animateOut(allRefs);
      if (pointLightRef.current) {
        gsap.to(pointLightRef.current.color, {
          duration: 0.3,
          r: 3,
          g: 3,
          b: 3,
          ease: "power4.inOut",
        });
      }
      return;
    }

    const otherRefs = CONTACT_ITEMS.filter((item) => item.id !== activeItem.id).map(
      (item) => logoRefs[item.id]
    );
    animateOut(otherRefs);
    animateIn([logoRefs[activeItem.id]]);

    if (pointLightRef.current) {
      gsap.to(pointLightRef.current.color, {
        duration: 0.3,
        ...activeItem.lightColor,
        ease: "power4.inOut",
      });
    }
  }, [focusedLogo]);

  // State for recent click (to prevent users from spamming the link)
  const [recentClick, setRecentClick] = useState(false);

  // Return value (here for legibiity) ****************************************************
  return (
    <group
      ref={scene}
      scale={startHidden ? 0 : 1}
      visible={!startHidden}
      position={[sp_x, sp_y, sp_z]}
      rotation={[sr_x, sr_y, sr_z]}
    >
      {/* Pedestals */}
      <group
        position={[ped_x, ped_y, ped_z]}
        rotation={[pedr_x, pedr_y, pedr_z]}
        scale={0.1}
      >
        {CONTACT_ITEMS.map((item) => (
          <Pedestal key={`pedestal-${item.id}`} position={[0, 0, item.pedestalZ]} />
        ))}
      </group>

      {/* Logos & visible hover labels */}
      {CONTACT_ITEMS.map((item) => (
        <group key={item.id}>
          <Logo
            ref={logoRefs[item.id]}
            kind={item.kind}
            position={[-0.1, 0.9, item.z]}
            onClick={() => handleClick(item.href, recentClick, setRecentClick)}
            onPointerEnter={() => setFocusedLogo(item.id)}
            onPointerLeave={() => setFocusedLogo("none")}
          />
          {focusedLogo === item.id && (
            <Text
              font={assetPath("fonts/anek-bangla-v5-latin-500.woff")}
              fontSize={0.22}
              position={[-0.1, 1.48, item.z]}
              rotation={[0, -Math.PI / 2, 0]}
              color="#87ceeb"
              anchorX="center"
              anchorY="middle"
            >
              {item.label}
            </Text>
          )}
        </group>
      ))}

      {/* Get In Touch Text */}
      <TitleText3D
        title="Get In Touch"
        position={[txt_x, txt_y, txt_z]}
        scale={5}
        rotation={[0, -Math.PI / 2, 0]}
        useStandard
      />

      {/* Light */}
      <ambientLight intensity={0.4} />
      <pointLight
        ref={pointLightRef}
        color={"rgb(255, 255, 255)"}
        position={[-1, 1.5, 0]}
        intensity={0.5}
        distance={4}
        decay={0.9}
      />
    </group>
  );
});

export default ContactScene;

// Helper functions ****

/**
 * Toggles the animation in and out for the scene.
 * @param {Object} scene The scene to animate
 * @param {THREE.Camera} camera the scene camera, used in GSAP animations
 * @param {boolean} isAnimating The state of the animation
 * @param {Function} setIsAnimating The function to set the state of the animation
 */
function toggleAnimation(scene, camera, isAnimating, setIsAnimating) {
  // stop animation from being called multiple times
  if (isAnimating) return;

  // Set the state to animating
  setIsAnimating(true);

  // Toggle visibility
  scene.current.visible = true;

  // True if the scene is already animated in, meaning we want to animate out
  const animatedIn = scene.current.scale.x === 1;

  // Toggle scale
  const targetScale = animatedIn ? { x: 0, y: 0, z: 0 } : { x: 1, y: 1, z: 1 };

  // Animate out if the scene is already animated in
  if (animatedIn) {
    gsap.to(scene.current.scale, {
      duration: 0.5,
      x: targetScale.x,
      y: targetScale.y,
      z: targetScale.z,
      ease: "elastic.out(1,1)",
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
  } else {
    gsap.to(scene.current.scale, {
      duration: 0.5,
      x: targetScale.x,
      y: targetScale.y,
      z: targetScale.z,
      ease: "elastic.out(1,0.5)",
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
  }
}

/**
 * Toggles the scene without the animation.
 * @param {Object} scene the scene to toggle
 * @param {boolean} isAnimating The state of the animation
 * @param {Function} setIsAnimating Function to set the state of the animation
 */
function ToggleNoAnimation(scene, isAnimating, setIsAnimating) {
  // stop animation from being called multiple times
  if (isAnimating) return;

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
    scene.current.scale.x = 1;
    scene.current.scale.y = 1;
    scene.current.scale.z = 1;
  }

  // Set the state to not animating
  setIsAnimating(false);
}
