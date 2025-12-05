import React, { useMemo, useRef, useLayoutEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { AppState, ParticleData } from '../types';
import { generateParticles } from '../utils';

interface ParticleSystemProps {
  appState: AppState;
}

const COUNT = 3000;
const DUMMY_OBJ = new THREE.Object3D();
const TEMP_VEC = new THREE.Vector3();

export const ParticleSystem: React.FC<ParticleSystemProps> = ({ appState }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const lightMeshRef = useRef<THREE.InstancedMesh>(null);

  // Generate data once
  const particles = useMemo(() => generateParticles(COUNT), []);

  // Separate indices for different materials (performance optimization logic)
  // Actually, we can use one mesh and set colors via instanceColor attribute,
  // but to have different emission (glow) strengths easily, splitting geometry is fine.
  // However, for simplicity and performance in this prompt, we'll use ONE InstancedMesh
  // and control color. The Bloom filter will pick up the bright Gold colors.

  useLayoutEffect(() => {
    if (!meshRef.current) return;

    // Initialize colors
    particles.forEach((p, i) => {
      meshRef.current!.setColorAt(i, p.color);
    });
    meshRef.current.instanceColor!.needsUpdate = true;
  }, [particles]);

  // Store current positions in a mutable array to avoid re-creating Vector3s every frame
  const currentPositions = useMemo(() => {
    return particles.map(p => p.scatterPosition.clone());
  }, [particles]);

  useFrame((state) => {
    if (!meshRef.current) return;

    const time = state.clock.getElapsedTime();

    particles.forEach((particle, i) => {
      // 1. Determine Target
      const target = appState === AppState.TREE_SHAPE 
        ? particle.treePosition 
        : particle.scatterPosition;

      // 2. Lerp Current Position towards Target
      // We use a custom speed for each particle for organic "swarming" feel
      // Use a damper for smooth easing
      const alpha = particle.speed * (appState === AppState.TREE_SHAPE ? 1.5 : 0.5); // Move faster to tree
      
      currentPositions[i].lerp(target, alpha);

      // 3. Add ambient float/hover noise (only when mostly settled or scattering)
      // Small sine wave offset based on time and individual phase
      const hoverAmt = appState === AppState.TREE_SHAPE ? 0.02 : 0.05;
      
      TEMP_VEC.copy(currentPositions[i]);
      TEMP_VEC.y += Math.sin(time * 2 + particle.phase) * hoverAmt;
      TEMP_VEC.x += Math.cos(time * 1.5 + particle.phase) * hoverAmt;

      // 4. Update Matrix
      DUMMY_OBJ.position.copy(TEMP_VEC);
      DUMMY_OBJ.scale.setScalar(particle.scale);
      
      // Rotate particles slightly for glitter effect
      DUMMY_OBJ.rotation.x = time * 0.2 + particle.phase;
      DUMMY_OBJ.rotation.y = time * 0.3 + particle.phase;

      DUMMY_OBJ.updateMatrix();
      meshRef.current!.setMatrixAt(i, DUMMY_OBJ.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, COUNT]}
      castShadow
      receiveShadow
    >
      {/* Use a low-poly geometric shape for elegance (Icosahedron or Dodecahedron) */}
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        toneMapped={false} // Important for Bloom
        roughness={0.2}
        metalness={0.8}
        emissiveIntensity={1} // Base emission
      />
    </instancedMesh>
  );
};
