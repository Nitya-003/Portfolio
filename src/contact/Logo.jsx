import { useGLTF } from "@react-three/drei";
import { forwardRef, useImperativeHandle, useMemo, useRef } from "react";
import * as THREE from "three";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import { assetPath } from "../utils/assetPath.js";

const LOGO_ROTATIONS = {
  email: [0, -Math.PI / 2, 0],
  github: [Math.PI / 2, 0, Math.PI / 2],
  website: [Math.PI / 2, 0, Math.PI / 2],
  linkedin: [Math.PI / 2, 0, Math.PI / 2],
};

const TARGET_LOGO_SIZE = 0.75;

/**
 * Returns a normalized 3D logo object centered and scaled to fit its 1x1x1 interaction bounds.
 * @param {Object} props - Component props including `kind`.
 * @param {React.Ref} ref - Forwarded ref to the outer group.
 * @returns {JSX.Element} 3D logo component.
 */
const Logo = forwardRef(({ kind, ...props }, ref) => {
  const logoKind = kind || "linkedin";

  let logoPath;
  if (logoKind === "github") {
    logoPath = assetPath("models/socialMediaIcons/github.glb");
  } else if (logoKind === "email") {
    logoPath = assetPath("models/socialMediaIcons/email.glb");
  } else if (logoKind === "website") {
    logoPath = assetPath("models/socialMediaIcons/website-icon/source/website.glb");
  } else {
    logoPath = assetPath("models/socialMediaIcons/linkedin.glb");
  }

  const logoModel = useGLTF(logoPath);

  const normalizedLogo = useMemo(() => {
    const sourceNode =
      logoKind === "email"
        ? logoModel.scene.children[0].children[0].children[0].children[0]
        : logoModel.scene.children[0];

    const cloned = clone(sourceNode);
    const [rx, ry, rz] = LOGO_ROTATIONS[logoKind] || LOGO_ROTATIONS.linkedin;

    cloned.position.set(0, 0, 0);
    cloned.rotation.set(rx, ry, rz);
    cloned.scale.set(1, 1, 1);
    cloned.updateMatrixWorld(true);

    // Measure actual bounding box so quantized/scaled GLBs fit uniformly inside 1x1x1
    const box = new THREE.Box3().setFromObject(cloned);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const uniformScale = TARGET_LOGO_SIZE / maxDim;

    cloned.scale.setScalar(uniformScale);
    cloned.position.set(
      -center.x * uniformScale,
      -center.y * uniformScale,
      -center.z * uniformScale
    );

    return cloned;
  }, [logoKind, logoModel]);

  const groupRef = useRef();
  useImperativeHandle(ref, () => groupRef.current);

  return (
    <group {...props} ref={groupRef}>
      {/* Box the size of the logo so we can figure out hover without using complex geom */}
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color={"#FFFFFF"} visible={false} />
      </mesh>
      <primitive object={normalizedLogo} />
    </group>
  );
});

export default Logo;
