import { Center, Text3D, Text } from '@react-three/drei';
import { useLoader } from '@react-three/fiber';
import * as THREE from "three"
import React, { Suspense } from 'react';

/**
 * Holds the text for the project description in 3D space.
 * @param {string} description The children of the component, expected to be a string.
 * @param {*} props Additional properties passed to the component.
 * @returns a 3d text object component.
 */
function DescriptionText3D({ description, ...props })
{   
    // Load 3d text matcap
    const [textMatcap] = useLoader(THREE.TextureLoader, ['/matcaps/greyClay.png'])

    /**
     * Formats the text to fit in the 3D space
     */
    const projectDesc = typeof description === 'string' ? 
    description.split(' ').reduce((acc, word) => {
        const lastLine = acc[acc.length - 1];
        if (lastLine && (lastLine + ' ' + word).length <= 45) {
            acc[acc.length - 1] = lastLine + ' ' + word;
        } else {
            acc.push(word);
        }
        return acc;
    }, []).join('\n') : '';

    return (
    <mesh {...props} > 
        <boxGeometry args={[0.1,0.1,0.1]} key={`CenteringBoxGeom`} />
        <meshBasicMaterial color={'#FFFFFF'} key={`CenteringBoxMat`} visible={false}  />
        {/* Centered Text within box */}
        <Center key={projectDesc.slice(0, 5)}>
            <Suspense fallback={null}>
                <Text
                    fontSize={0.055}
                    color="#ffffff"
                    anchorX="center"
                    anchorY="middle"
                    font="/fonts/anek-bangla-v5-latin-500.woff"
                    maxWidth={1.2}
                    lineHeight={1.2}
                    position={[0, 0, 0]}
                >
                    {projectDesc}
                </Text>
            </Suspense>
        </Center>
    </mesh>
    );
};

export default DescriptionText3D;
