import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { useGLTF, Text, Html, Float } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useControls } from "leva";
import gsap from "gsap";

/**
 * Skills scene component that displays technical skills and expertise
 */
const SkillsScene = forwardRef((props, ref) => {
  // Skills data
  const [skills] = useState([
    {
      category: "Frontend",
      skills: ["React", "JavaScript", "TypeScript", "HTML/CSS", "Three.js", "GSAP"]
    },
    {
      category: "Backend", 
      skills: ["Node.js", "Express", "Python", "MongoDB", "PostgreSQL", "REST APIs"]
    },
    {
      category: "Tools & Others",
      skills: ["Git", "Docker", "AWS", "Figma", "Blender", "Vite"]
    }
  ]);

  // Animation state
  const [isAnimating, setIsAnimating] = useState(false);

  // Scene reference
  const scene = useRef();
  const { camera } = useThree();

  // Controls for positioning
  const { 
    titleY,
    categorySpacing,
    skillSpacing
  } = useControls('Skills Scene', {
    titleY: { value: 2, step: 0.1 },
    categorySpacing: { value: 3, step: 0.1 },
    skillSpacing: { value: 0.4, step: 0.1 }
  }, { collapsed: true });

  // Forwarding the ref, used to trigger animations in experience.jsx
  useImperativeHandle(ref, () => ({
    scale: scene.current ? scene.current.scale : { x: 0, y: 0, z: 0 },
    toggleAnimateOut: () => toggleAnimation(scene, camera, isAnimating, setIsAnimating),
    toggleOut: () => ToggleNoAnimation(scene, isAnimating, setIsAnimating),
  }));

  return (
    <group ref={scene} visible={false} scale={[0, 0, 0]} position={[0, 0, 0]}>
      {/* Main Title */}
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.3}>
        <Text
          position={[0, titleY, 0]}
          fontSize={0.8}
          color="#87ceeb"
          anchorX="center"
          anchorY="middle"
          font="/fonts/anek-bangla-v5-latin-600.woff"
        >
          Skills & Expertise
        </Text>
      </Float>

      {/* Skills Categories */}
      {skills.map((category, categoryIndex) => (
        <group key={category.category}>
          {/* Category Title */}
          <Float 
            speed={1.2} 
            rotationIntensity={0.3} 
            floatIntensity={0.4}
            position={[
              (categoryIndex - 1) * categorySpacing, 
              0.5, 
              0
            ]}
          >
            <Text
              fontSize={0.5}
              color="#ffffff"
              anchorX="center"
              anchorY="middle"
              font="/fonts/anek-bangla-v5-latin-600.woff"
            >
              {category.category}
            </Text>
          </Float>

          {/* Skills in each category */}
          {category.skills.map((skill, skillIndex) => (
            <Float
              key={skill}
              speed={1.5}
              rotationIntensity={0.4}
              floatIntensity={0.5}
              position={[
                (categoryIndex - 1) * categorySpacing, 
                -0.5 - (skillIndex * skillSpacing), 
                0
              ]}
            >
              <Text
                fontSize={0.25}
                color="#cccccc"
                anchorX="center"
                anchorY="middle"
                font="/fonts/anek-bangla-v5-latin-500.woff"
              >
                {skill}
              </Text>
            </Float>
          ))}
        </group>
      ))}

      {/* Decorative elements */}
      <Float speed={2} rotationIntensity={1} floatIntensity={0.5}>
        <mesh position={[-4, -2, 0]}>
          <boxGeometry args={[0.15, 0.15, 0.15]} />
          <meshStandardMaterial color="#87ceeb" />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={0.8} floatIntensity={0.3}>
        <mesh position={[4, -2, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      </Float>

      {/* Additional decorative elements */}
      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={0.4}>
        <mesh position={[0, -2.5, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.2, 8]} />
          <meshStandardMaterial color="#ff6b6b" />
        </mesh>
      </Float>
    </group>
  );
});

/**
 * Toggle animation for the skills scene
 */
function toggleAnimation(scene, camera, isAnimating, setIsAnimating) {
  if (isAnimating) return;

  console.log('SkillsScene: toggleAnimation called, current scale:', scene.current?.scale?.x);
  setIsAnimating(true);

  // Check if scene is currently visible by checking scale
  const isCurrentlyVisible = scene.current.scale.x > 0;
  console.log('SkillsScene: isCurrentlyVisible:', isCurrentlyVisible);

  if (isCurrentlyVisible) {
    // Animate out
    console.log('SkillsScene: Animating OUT');
    gsap.to(scene.current.scale, {
      x: 0,
      y: 0,
      z: 0,
      duration: 0.5,
      ease: "power2.inOut",
      onComplete: () => {
        scene.current.visible = false;
        setIsAnimating(false);
        console.log('SkillsScene: Animation OUT complete');
      },
    });
  } else {
    // Animate in
    console.log('SkillsScene: Animating IN');
    scene.current.visible = true;
    gsap.to(scene.current.scale, {
      x: 1,
      y: 1,
      z: 1,
      duration: 0.5,
      ease: "power2.inOut",
      onComplete: () => {
        setIsAnimating(false);
        console.log('SkillsScene: Animation IN complete');
      },
    });
  }
}

/**
 * Toggle without animation for initial setup
 */
function ToggleNoAnimation(scene, isAnimating, setIsAnimating) {
  if (isAnimating) return;
  if (scene.current) {
    scene.current.visible = false;
    scene.current.scale.set(0, 0, 0);
  }
}

export default SkillsScene;
