import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Environment, Stars } from '@react-three/drei';
import * as THREE from 'three';

const FloatingShape = ({ position, rotation, color, type = 'icosahedron', scale = 1 }) => {
    const meshRef = useRef();
    const [hovered, setHovered] = useState(false);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();

        // Auto rotation
        meshRef.current.rotation.x = rotation[0] + time * 0.1;
        meshRef.current.rotation.y = rotation[1] + time * 0.15;

        // Mouse interaction (subtle movement towards mouse)
        const mouseX = state.mouse.x * 2;
        const mouseY = state.mouse.y * 2;

        meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, position[0] + mouseX, 0.05);
        meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, position[1] + mouseY, 0.05);
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <mesh
                ref={meshRef}
                position={position}
                scale={hovered ? scale * 1.1 : scale}
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
            >
                {type === 'icosahedron' && <icosahedronGeometry args={[1, 0]} />}
                {type === 'torus' && <torusKnotGeometry args={[0.6, 0.2, 100, 16]} />}
                {type === 'octahedron' && <octahedronGeometry args={[1]} />}

                <meshStandardMaterial
                    color={color}
                    roughness={0.1}
                    metalness={0.8}
                    emissive={color}
                    emissiveIntensity={0.2}
                    wireframe={hovered}
                />
            </mesh>
        </Float>
    );
};

const LandingThreeScene = () => {
    return (
        <div className="absolute inset-0 z-0 pointer-events-auto">
            <Canvas dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 10]} />

                {/* Lighting */}
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#3b82f6" />
                <pointLight position={[-10, -10, -10]} intensity={1} color="#a855f7" />
                <spotLight position={[0, 10, 0]} intensity={0.8} angle={0.5} penumbra={1} />

                {/* Background Elements */}
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                {/* Floating Objects */}
                <FloatingShape position={[-4, 2, 0]} rotation={[0, 0, 0]} color="#3b82f6" type="icosahedron" scale={1.5} />
                <FloatingShape position={[4, -2, -2]} rotation={[1, 1, 0]} color="#a855f7" type="torus" scale={1.2} />
                <FloatingShape position={[0, 4, -5]} rotation={[0.5, 0, 0]} color="#06b6d4" type="octahedron" scale={1} />
                <FloatingShape position={[-3, -4, -3]} rotation={[0, 1, 0]} color="#3b82f6" type="icosahedron" scale={0.8} />
                <FloatingShape position={[5, 3, -4]} rotation={[1, 0, 1]} color="#8b5cf6" type="octahedron" scale={1.1} />

                {/* Environment for reflections */}
                <Environment preset="city" />
            </Canvas>
        </div>
    );
};

export default LandingThreeScene;
