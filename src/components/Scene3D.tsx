import { Canvas } from '@react-three/fiber';
import SimpleCube from './SimpleCube';

export default function Scene3D() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Canvas
        orthographic
        camera={{
          zoom: 65,
        }}
        className="bg-[#121117]"
      >
        <ambientLight intensity={0.5} />

        {Array.from({ length: 20 }).map((_, index) => (
          <SimpleCube
            key={index}
            x={Math.random() * 30 - 15}
            y={Math.random() * 15 - 7.5}
            z={Math.random() * 30 - 30}
            color={'#AA3388'}
          />
        ))}
      </Canvas>
    </div>
  );
}
