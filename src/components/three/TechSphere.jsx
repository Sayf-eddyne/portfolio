import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, MeshDistortMaterial, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import useInView, { prefersReducedMotion } from './useInView';

const SKILLS = [
  { name: 'Kotlin', tone: 'y' },
  { name: 'Flutter', tone: 'c' },
  { name: 'Dart', tone: 'c' },
  { name: 'Java', tone: 'y' },
  { name: 'Android', tone: 'y' },
  { name: 'React', tone: 'c' },
  { name: 'React Native', tone: 'c' },
  { name: 'Firebase', tone: 'v' },
  { name: 'SQLite', tone: 'v' },
  { name: 'MySQL', tone: 'v' },
  { name: 'Room', tone: 'y' },
  { name: 'REST API', tone: 'v' },
  { name: 'Retrofit', tone: 'y' },
  { name: 'Git', tone: 'w' },
  { name: 'MVVM', tone: 'w' },
  { name: 'Clean Archi', tone: 'w' },
  { name: 'Jetpack', tone: 'y' },
  { name: 'Blockchain', tone: 'v' },
  { name: 'Figma', tone: 'c' },
  { name: 'UI / UX', tone: 'w' },
];

const RADIUS = 2.35;

// Répartition homogène des étiquettes sur la sphère (spirale de Fibonacci)
function fibonacciSphere(n, r) {
  const pts = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const theta = golden * i;
    pts.push([Math.cos(theta) * rad * r, y * r, Math.sin(theta) * rad * r]);
  }
  return pts;
}

function Cloud() {
  const points = useMemo(() => fibonacciSphere(SKILLS.length, RADIUS), []);
  const refs = useRef([]);
  const anchors = useRef([]);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ camera }) => {
    anchors.current.forEach((anchor, i) => {
      const el = refs.current[i];
      if (!anchor || !el) return;
      anchor.getWorldPosition(tmp);
      tmp.applyMatrix4(camera.matrixWorldInverse);
      const dist = camera.position.length();
      const depth = THREE.MathUtils.clamp((tmp.z + dist + RADIUS) / (2 * RADIUS), 0, 1);
      el.style.opacity = (0.12 + depth * 0.88).toFixed(2);
      el.style.transform = `scale(${(0.7 + depth * 0.45).toFixed(3)})`;
      el.style.filter = depth < 0.35 ? 'blur(1px)' : 'none';
    });
  });

  return points.map((p, i) => (
    <group key={SKILLS[i].name} position={p} ref={(g) => (anchors.current[i] = g)}>
      <Html center pointerEvents="none" zIndexRange={[10, 0]}>
        <span ref={(el) => (refs.current[i] = el)} className={`tech-chip tech-chip--${SKILLS[i].tone}`}>
          {SKILLS[i].name}
        </span>
      </Html>
    </group>
  ));
}

function Core() {
  const wire = useRef();
  useFrame((_, delta) => {
    if (wire.current) {
      wire.current.rotation.y -= delta * 0.08;
      wire.current.rotation.x += delta * 0.03;
    }
  });
  return (
    <>
      <mesh ref={wire}>
        <icosahedronGeometry args={[RADIUS * 0.96, 2]} />
        <meshBasicMaterial color="#FF2D95" wireframe transparent opacity={0.07} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.85, 64, 64]} />
        <MeshDistortMaterial
          color="#FF2D95"
          emissive="#B3005F"
          emissiveIntensity={0.35}
          roughness={0.15}
          metalness={0.4}
          distort={0.38}
          speed={prefersReducedMotion() ? 0 : 2}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.25, 32, 32]} />
        <meshBasicMaterial color="#FF2D95" transparent opacity={0.05} />
      </mesh>
    </>
  );
}

export default function TechSphere() {
  const [ref, inView] = useInView();
  const reduced = useMemo(() => prefersReducedMotion(), []);

  return (
    <div ref={ref} className="tech-sphere-canvas">
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 7.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[4, 4, 4]} intensity={60} color="#ffffff" />
        <pointLight position={[-4, -3, 2]} intensity={40} color="#007BA7" />
        <pointLight position={[0, 4, -4]} intensity={40} color="#4FB3DB" />
        <Core />
        <Cloud />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate={!reduced}
          autoRotateSpeed={0.9}
          enableDamping
          dampingFactor={0.06}
          rotateSpeed={0.6}
        />
      </Canvas>
    </div>
  );
}
