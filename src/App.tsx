import { useState } from 'react';
import Scene3D from './components/Scene3D';

function App() {
  const [isBlurred, setIsBlurred] = useState(false);

  return (
    <div className="h-screen w-full relative">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-[#121117]" />

      <Menu onToggleBlur={setIsBlurred} />
      <div
        className="h-screen w-full relative"
        style={{
          filter: isBlurred ? 'blur(100px)' : 'none',
          transition: 'filter 0.3s ease-in-out',
        }}
      >
        <Scene3D />
      </div>
    </div>
  );
}

const Menu = ({
  onToggleBlur,
}: {
  onToggleBlur: (isBlurred: boolean) => void;
}) => {
  return (
    <div className="fixed top-0 left-0 w-full h-16 bg-white/10 backdrop-blur-sm z-50 flex items-center justify-between px-6">
      <h1 className="text-white font-bold text-xl">Menu</h1>
      <label className="flex items-center space-x-2 text-white cursor-pointer">
        <input
          type="checkbox"
          id="blur-toggle"
          onChange={e => onToggleBlur(e.target.checked)}
          className="w-4 h-4"
        />
        <span>Toggle Blur</span>
      </label>
    </div>
  );
};

export default App;
