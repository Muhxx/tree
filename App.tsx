import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Loader } from '@react-three/drei';
import { AppState } from './types';
import { ParticleSystem } from './components/ParticleSystem';
import { EnvironmentSetup } from './components/EnvironmentSetup';
import { Overlay } from './components/Overlay';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.SCATTERED);

  return (
    <>
      <div className="relative w-full h-screen bg-[#010201]">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0, 25], fov: 45, near: 0.1, far: 200 }}
          gl={{ antialias: false, toneMappingExposure: 1.5 }}
        >
          <Suspense fallback={null}>
            <EnvironmentSetup />
            <ParticleSystem appState={appState} />
            
            <OrbitControls 
                enablePan={false}
                minPolarAngle={Math.PI / 4}
                maxPolarAngle={Math.PI / 1.5}
                minDistance={10}
                maxDistance={50}
                autoRotate={appState === AppState.TREE_SHAPE}
                autoRotateSpeed={0.5}
                dampingFactor={0.05}
            />
          </Suspense>
        </Canvas>
        
        <Overlay currentState={appState} onToggle={setAppState} />
        <Loader 
            containerStyles={{ background: '#010201' }}
            innerStyles={{ background: '#333', width: '200px' }}
            barStyles={{ background: '#FFD700', height: '2px' }}
            dataStyles={{ color: '#FFD700', fontFamily: 'serif' }}
        />
      </div>
    </>
  );
};

export default App;
