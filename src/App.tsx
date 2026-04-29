import LightPillar from './components/LightPillar';
import Worksheet from './components/Worksheet';

function App() {
  return (
    <div className="relative w-full min-h-screen bg-slate-900 overflow-hidden font-sans text-slate-800">
      {/* Fondo Animado */}
      <div className="absolute inset-0 z-0">
        <LightPillar
          topColor="#FF0000"
          bottomColor="#FF9FFC"
          intensity={2.5}
          rotationSpeed={2.5}
          glowAmount={0.002}
          pillarWidth={3}
          pillarHeight={0.4}
          noiseIntensity={0.2}
          pillarRotation={25}
          interactive={false}
          mixBlendMode="screen"
          quality="high"
        />
      </div>

      {/* Contenido de la Ficha superpuesto */}
      <div className="relative z-10 container mx-auto px-4 py-10">
        <Worksheet />
      </div>
    </div>
  );
}

export default App;