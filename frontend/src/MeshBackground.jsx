import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";

function Particles() {
  const pointsRef = useRef();

  const particles = useMemo(() => {
    const positions = [];

    const width = 100;
    const depth = 50;

    for (let x = -width / 2; x < width / 2; x++) {
      for (let z = -depth / 2; z < depth / 2; z++) {
        positions.push(
          x * 0.1,
          0,
          z * 0.1
        );
      }
    }

    return new Float32Array(positions);
  }, []);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();

    const positions =
      pointsRef.current.geometry.attributes.position.array;

    for (let i = 0; i < positions.length; i += 3) {
      const x = positions[i];
      const z = positions[i + 2];

      positions[i + 1] =
        Math.sin(x * 2 + time) * 0.15 +
        Math.cos(z * 2 + time) * 0.15;
    }

    pointsRef.current.rotation.y = time * 0.03;

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>

      <pointsMaterial
        color="white"
        size={0.015}
      />
    </points>
  );
}

function MeshBackground() {
  return (
    <Canvas
      camera={{
        position: [0, 2, 5],
        fov: 75,
      }}
      style={{
        position: "absolute",
        inset: 0,
      }}
    >
      <Particles />
    </Canvas>
  );
}

export default MeshBackground;