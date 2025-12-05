import React from 'react';
import { Environment, Stars } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';

export const EnvironmentSetup: React.FC = () => {
  return (
    <>
      {/* Cinematic Lighting */}
      <ambientLight intensity={0.2} color="#001100" />
      <spotLight
        position={[10, 20, 10]}
        angle={0.3}
        penumbra={1}
        intensity={2}
        color="#ffd700"
        castShadow
      />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#046307" />

      {/* Subtle reflections */}
      <Environment preset="city" environmentIntensity={0.5} />
      
      {/* Background Ambience */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      {/* Post Processing for the "Luxury Glow" */}
      <EffectComposer disableNormalPass>
        <Bloom 
            luminanceThreshold={0.4} // Only bright things glow
            mipmapBlur // Smooth, cinematic blur
            intensity={1.5} // Strong glow
            radius={0.6}
        />
        <Vignette eskil={false} offset={0.1} darkness={1.1} />
      </EffectComposer>
    </>
  );
};
