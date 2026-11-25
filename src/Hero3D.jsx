
// import { Canvas } from '@react-three/fiber';
// import { Sparkles } from '@react-three/drei';

// function Hero3D() {
//   return (
//     <div className="hero-3d">

//       {/* 3D animated particle background */}
//       <div className="hero-particles">
//         <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
//           <ambientLight intensity={1} />

//           <Sparkles
//             count={120}
//             scale={[8, 6, 4]}
//             size={3}
//             speed={0.4}
//             opacity={0.7}
//             color="#a78bfa"
//           />
//         </Canvas>
//       </div>

//       {/* Glowing orbital rings */}
//       <div className="orbit orbit-one"></div>
//       <div className="orbit orbit-two"></div>

//       {/* Your portrait */}
//       <div className="portrait-wrapper">
//         <div className="portrait-glow"></div>

//         <img
//           src="/keerthana.png"
//           alt="Keerthana Sanga"
//           className="hero-portrait"
//         />
//       </div>

//       {/* Floating technology cards */}
//       <div className="floating-tech tech-react">
//         ⚛️ <span>React</span>
//       </div>

//       <div className="floating-tech tech-java">
//         ☕ <span>Java</span>
//       </div>

//       <div className="floating-tech tech-ai">
//         ✨ <span>AI</span>
//       </div>

//       <div className="floating-tech tech-code">
//         {'</>'} <span>Code</span>
//       </div>

//     </div>
//   );
// }

// export default Hero3D;



import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';

function Hero3D() {
  const heroRef = useRef(null);

  const handleMouseMove = (event) => {
    const bounds = heroRef.current.getBoundingClientRect();

    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;

    heroRef.current.style.setProperty('--mouse-x', `${(x - 0.5) * 2}`);
    heroRef.current.style.setProperty('--mouse-y', `${(y - 0.5) * 2}`);
  };

  const handleMouseLeave = () => {
    heroRef.current.style.setProperty('--mouse-x', '0');
    heroRef.current.style.setProperty('--mouse-y', '0');
  };

  return (
    <div
      className="hero-3d"
      ref={heroRef}
      onPointerMove={handleMouseMove}
      onPointerLeave={handleMouseLeave}
    >
      <div className="hero-particles">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={1} />
          <Sparkles
            count={120}
            scale={[8, 6, 4]}
            size={3}
            speed={0.4}
            opacity={0.7}
            color="#a78bfa"
          />
        </Canvas>
      </div>

      <div className="orbit orbit-one"></div>
      <div className="orbit orbit-two"></div>

      <div className="portrait-wrapper">
        <div className="portrait-glow"></div>
        <img
          src="/keerthana.png"
          alt="Keerthana Sanga"
          className="hero-portrait"
        />
      </div>

      <div className="floating-tech tech-react">⚛️ <span>React</span></div>
      <div className="floating-tech tech-java">☕ <span>Java</span></div>
      <div className="floating-tech tech-ai">✨ <span>AI</span></div>
      <div className="floating-tech tech-code">{'</>'} <span>Code</span></div>
    </div>
  );
}

export default Hero3D;
