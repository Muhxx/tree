import * as THREE from 'three';

export enum AppState {
  SCATTERED = 'SCATTERED',
  TREE_SHAPE = 'TREE_SHAPE',
}

export interface ParticleData {
  id: number;
  scatterPosition: THREE.Vector3;
  treePosition: THREE.Vector3;
  color: THREE.Color;
  scale: number;
  speed: number; // Individual lerp speed for organic feel
  phase: number; // For floating animation
}
