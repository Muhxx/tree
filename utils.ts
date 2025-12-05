import * as THREE from 'three';
import { ParticleData } from './types';

// Palette
const COLOR_EMERALD = new THREE.Color('#046307');
const COLOR_DARK_GREEN = new THREE.Color('#013220');
const COLOR_GOLD = new THREE.Color('#FFD700');
const COLOR_ROSE_GOLD = new THREE.Color('#B76E79');

export const generateParticles = (count: number): ParticleData[] => {
  const particles: ParticleData[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    // --- Tree Position Calculation (Cone/Spiral) ---
    // Normalized height from 0 (top) to 1 (bottom)
    const yPercent = i / count;
    
    // Cone dimensions
    const height = 12;
    const baseRadius = 4.5;
    
    // Calculate y (vertical) coordinate. 
    // We invert it so i=0 is top, or maintain i=0 is bottom. 
    // Let's make y go from +height/2 to -height/2
    const y = (0.5 - yPercent) * height;

    // Radius at this height (linear cone)
    const radius = baseRadius * yPercent;

    // Angle around the cone
    const theta = i * goldenAngle;

    // Add some noise to make it look like foliage, not a perfect geometric cone
    const noise = 0.3;
    const rX = (Math.random() - 0.5) * noise;
    const rY = (Math.random() - 0.5) * noise;
    const rZ = (Math.random() - 0.5) * noise;

    const treeX = radius * Math.cos(theta) + rX;
    const treeZ = radius * Math.sin(theta) + rZ;
    const treeY = y + rY;

    const treePos = new THREE.Vector3(treeX, treeY, treeZ);

    // --- Scattered Position Calculation (Sphere/Cloud) ---
    // Random point in a sphere of radius 15-25
    const u = Math.random();
    const v = Math.random();
    const phi = Math.acos(2 * u - 1);
    const azimuth = 2 * Math.PI * v;
    const spreadRadius = 15 + Math.random() * 15;

    const scatterX = spreadRadius * Math.sin(phi) * Math.cos(azimuth);
    const scatterY = spreadRadius * Math.sin(phi) * Math.sin(azimuth);
    const scatterZ = spreadRadius * Math.cos(phi);
    
    const scatterPos = new THREE.Vector3(scatterX, scatterY, scatterZ);

    // --- Attributes ---
    // 80% Green/Dark Green, 20% Gold/Rose Gold
    let color: THREE.Color;
    let scale: number;
    
    const typeRand = Math.random();
    if (typeRand > 0.85) {
        color = Math.random() > 0.5 ? COLOR_GOLD : COLOR_ROSE_GOLD;
        scale = 0.15 + Math.random() * 0.15; // Larger ornaments
    } else {
        color = Math.random() > 0.5 ? COLOR_EMERALD : COLOR_DARK_GREEN;
        scale = 0.05 + Math.random() * 0.08; // Smaller needles
    }

    particles.push({
      id: i,
      treePosition: treePos,
      scatterPosition: scatterPos,
      color: color,
      scale: scale,
      speed: 0.02 + Math.random() * 0.03, // Random speed for organic transition
      phase: Math.random() * Math.PI * 2
    });
  }

  return particles;
};
