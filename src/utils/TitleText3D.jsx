import { Center, Text3D, Text } from '@react-three/drei';
import { useLoader } from '@react-three/fiber';
import * as THREE from "three";
import React, { forwardRef, useMemo, useRef, Suspense } from 'react';

/**
 * Holds the text for the project title in 3D space.
 * The text is centered using a box and the Center drei helper.
 * 
 * @param {string} title The children of the component, expected to be a string.
 * @param {boolean} useNormal Determines whether or not we use the white matcap material or a normal material. If true, meshNormalMaterial else matcapMaterial.
 * @param {*} props Additional properties passed to the component and applied to the mesh.
 * @returns a 3d text object component.
 */
const TitleText3D  = forwardRef(({ title, useNormal, useStandard, ...props }, ref) =>
{   
    // Load 3d text matcap
    const [textMatcap] = useLoader(THREE.TextureLoader, ['/matcaps/greyClay.png']);

    /**
     * Formats the text to fit in the 3D space
     */
    const projectTitle = useMemo(() => {
        if (typeof title !== 'string') return '';
        return title.split(' ').reduce((acc, word) => {
            const lastLine = acc[acc.length - 1];
            if (lastLine && (lastLine + ' ' + word).length <= 45) {
                acc[acc.length - 1] = lastLine + ' ' + word;
            } else {
                acc.push(word);
            }
            return acc;
        }, []).join('\n');
    }, [title]);

    // Attach the ref
    const groupRef = useRef();
    if(ref)
    {
        ref.current = groupRef.current;
    }

    return (
        <mesh {...props} ref={groupRef} > 
            <boxGeometry args={[0.1,0.1,0.1]} />
            <meshBasicMaterial color={'#FFFFFF'} visible={false} />
            {/* Centered Text within box */}
            <Center key={projectTitle.slice(0, 5)}>
                <Suspense fallback={null}>
                    <Text
                        fontSize={useNormal ? 0.10 : 0.09}
                        color="#ffffff"
                        anchorX="center"
                        anchorY="middle"
                        font="/fonts/anek-bangla-v5-latin-600.woff"
                        position={[0, 0, 0]}
                    >
                        {projectTitle}
                    </Text>
                </Suspense>
            </Center>
        </mesh>
    );
});

export default TitleText3D;
