import { Environment, Lightformer } from "@react-three/drei";

/**
 * Local studio environment using Lightformer geometry instead of remote HDR presets,
 * avoiding third-party network requests that can stall Suspense.
 *
 * @param {Object} props - Props forwarded to drei's Environment component.
 * @returns {JSX.Element} Local environment component.
 */
export default function LocalEnvironment(props) {
  return (
    <Environment resolution={64} frames={1} {...props}>
      <color attach="background" args={["#2d3137"]} />
      {/* Overhead key softbox */}
      <Lightformer
        form="rect"
        intensity={2.2}
        color="#ffffff"
        position={[0, 6, -2]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[12, 6, 1]}
      />
      {/* Cool fill */}
      <Lightformer
        form="rect"
        intensity={1.4}
        color="#b8d8ff"
        position={[-6, 2, 3]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[8, 5, 1]}
      />
      {/* Warm rim */}
      <Lightformer
        form="rect"
        intensity={1.4}
        color="#ffe2c4"
        position={[6, 2, 3]}
        rotation={[0, -Math.PI / 2, 0]}
        scale={[8, 5, 1]}
      />
      {/* Subtle front bounce */}
      <Lightformer
        form="rect"
        intensity={0.9}
        color="#dce6f2"
        position={[0, 1, 7]}
        rotation={[0, Math.PI, 0]}
        scale={[10, 4, 1]}
      />
      {/* Ground bounce */}
      <Lightformer
        form="rect"
        intensity={0.6}
        color="#3d424a"
        position={[0, -4, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[12, 12, 1]}
      />
    </Environment>
  );
}
