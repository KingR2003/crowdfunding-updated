import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Environment, Stars, Float } from '@react-three/drei';
import * as THREE from 'three';

const FloatingShape = ({ position, rotation, color, scale = 1, type = 'box' }) => {
    const meshRef = useRef();
    const [hovered, setHovered] = useState(false);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();

        // Different rotation logic
        meshRef.current.rotation.x = rotation[0] + time * 0.2;
        meshRef.current.rotation.z = rotation[2] + time * 0.1;

        // Gentle floating up and down
        meshRef.current.position.y = position[1] + Math.sin(time + position[0]) * 0.5;
    });

    const getGeometry = () => {
        switch (type) {
            case 'torus':
                return <torusGeometry args={[0.6, 0.25, 16, 32]} />;
            case 'icosahedron':
                return <icosahedronGeometry args={[0.8, 0]} />;
            case 'octahedron':
                return <octahedronGeometry args={[1, 0]} />;
            case 'sphere':
                return <sphereGeometry args={[0.7, 16, 16]} />;
            default:
                return <boxGeometry args={[1, 1, 1]} />;
        }
    };

    return (
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh
                ref={meshRef}
                position={position}
                scale={hovered ? scale * 1.2 : scale}
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
            >
                {getGeometry()}
                <meshStandardMaterial
                    color={color}
                    roughness={0.2}
                    metalness={0.9}
                    emissive={color}
                    emissiveIntensity={0.1}
                    transparent
                    opacity={0.8}
                />
            </mesh>
            {/* Wireframe overlay for "tech" look */}
            <mesh ref={meshRef} position={position} scale={scale * 1.01}>
                {getGeometry()}
                <meshBasicMaterial color="white" wireframe transparent opacity={0.1} />
            </mesh>
        </Float>
    );
};

const ParticleField = ({ count = 100 }) => {
    const mesh = useRef();
    const dummy = new THREE.Object3D();

    const particles = useRef(new Array(count).fill().map(() => ({
        position: [
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 10 - 5
        ],
        factor: Math.random() * 0.5 + 0.5,
        speed: Math.random() * 0.02 + 0.005
    })));

    useFrame(() => {
        particles.current.forEach((particle, i) => {
            let { position, speed } = particle;
            // Move particles up
            position[1] += speed;
            if (position[1] > 15) position[1] = -15;

            dummy.position.set(position[0], position[1], position[2]);
            dummy.scale.setScalar(0.1);
            dummy.updateMatrix();
            mesh.current.setMatrixAt(i, dummy.matrix);
        });
        mesh.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={mesh} args={[null, null, count]}>
            <sphereGeometry args={[0.5, 16, 16]} />
            <meshBasicMaterial color="#4ade80" transparent opacity={0.4} />
        </instancedMesh>
    );
};

const HomeThreeScene = () => {
    return (
        <div className="absolute inset-0 z-0 pointer-events-auto">
            <Canvas dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 12]} />

                {/* Lighting - Different mood (Cyan/Green/Blue) */}
                <ambientLight intensity={0.4} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#06b6d4" />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#22c55e" />

                {/* Background Elements */}
                <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={0.5} />

                {/* Diverse 3D Shapes */}
                {/* Left Side */}
                <FloatingShape position={[-5, 2, -2]} rotation={[0, 0, 0]} color="#3b82f6" scale={1.2} type="box" />
                <FloatingShape position={[-7, -3, -4]} rotation={[1, 1, 0]} color="#06b6d4" scale={1.5} type="torus" />
                <FloatingShape position={[-3, 5, -5]} rotation={[0.5, 0, 0]} color="#6366f1" scale={1} type="icosahedron" />

                {/* Right Side */}
                <FloatingShape position={[5, -3, -1]} rotation={[1, 1, 0]} color="#06b6d4" scale={1.5} type="octahedron" />
                <FloatingShape position={[7, 4, -3]} rotation={[0, 1, 0]} color="#8b5cf6" scale={1.3} type="torus" />
                <FloatingShape position={[4, 6, -6]} rotation={[1, 0, 1]} color="#22c55e" scale={0.9} type="sphere" />

                {/* Center / Scattered */}
                <FloatingShape position={[0, -6, -4]} rotation={[0.2, 0.5, 0]} color="#14b8a6" scale={1.1} type="icosahedron" />
                <FloatingShape position={[-2, -5, -2]} rotation={[0, 1, 0]} color="#8b5cf6" scale={0.8} type="box" />
                <FloatingShape position={[2, 4, -5]} rotation={[1, 0, 0]} color="#3b82f6" scale={0.7} type="octahedron" />

                {/* Rising Particles */}
                <ParticleField count={150} />

                {/* Environment for reflections */}
                <Environment preset="night" />
            </Canvas>
        </div>
    );
};

export default HomeThreeScene;
