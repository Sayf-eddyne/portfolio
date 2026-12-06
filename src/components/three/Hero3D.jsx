import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Html, Lightformer, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import useInView, { prefersReducedMotion } from './useInView';

const YELLOW = '#FF2D95';
const CYAN = '#007BA7';
const VIOLET = '#4FB3DB';

// Position de la souris partagée (normalisée -1..1), alimentée par un listener global
// pour que la scène réagisse même quand le curseur survole le texte du hero.
const pointer = { x: 0, y: 0 };

/* ─────────────────────────────────────────────
   Écran du téléphone : une mini-app dessinée sur
   un <canvas> 2D puis utilisée comme texture 3D.
   ───────────────────────────────────────────── */
function createScreen() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1060;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return { canvas, ctx: canvas.getContext('2d'), texture };
}

function drawScreen({ canvas, ctx, texture }, time) {
    const W = canvas.width;
    const H = canvas.height;
    const font = (w, s) => `${w} ${s}px Montserrat, system-ui, sans-serif`;
    const rr = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
    };

    // Fond
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#101010');
    bg.addColorStop(1, '#070707');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Barre de statut
    ctx.fillStyle = '#EAEAEA';
    ctx.font = font(600, 22);
    ctx.fillText('9:41', 40, 58);
    ctx.fillRect(W - 92, 42, 44, 18);
    ctx.fillStyle = YELLOW;
    ctx.fillRect(W - 90, 44, 30, 14);

    // En-tête
    ctx.fillStyle = '#8E8E93';
    ctx.font = font(500, 22);
    ctx.fillText('Bonjour,', 40, 140);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = font(800, 44);
    ctx.fillText('Saif Eddine', 40, 192);
    ctx.fillStyle = YELLOW;
    ctx.beginPath();
    ctx.arc(W - 72, 160, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0A0A0A';
    ctx.font = font(800, 24);
    ctx.fillText('SEB', W - 96, 169);

    // Carte principale jaune
    rr(32, 236, W - 64, 210, 28);
    ctx.fillStyle = YELLOW;
    ctx.fill();
    ctx.fillStyle = '#0A0A0A';
    ctx.font = font(600, 22);
    ctx.fillText('Build mobile', 64, 290);
    ctx.font = font(800, 64);
    ctx.fillText('v2.4.0', 64, 368);
    ctx.font = font(600, 20);
    ctx.fillText('Kotlin · Flutter · React', 64, 414);

    // Graphique animé
    ctx.fillStyle = '#FFFFFF';
    ctx.font = font(700, 26);
    ctx.fillText('Activité', 40, 512);
    rr(32, 532, W - 64, 230, 24);
    ctx.fillStyle = '#161616';
    ctx.fill();
    const bars = 9;
    const bw = (W - 64 - 40) / bars;
    for (let i = 0; i < bars; i++) {
      const v = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(time * 1.6 + i * 0.75));
      const h = 170 * v;
      const x = 52 + i * bw;
      rr(x, 742 - h, bw - 14, h, 8);
      ctx.fillStyle = i === bars - 3 ? YELLOW : 'rgba(0, 123, 167, 0.55)';
      ctx.fill();
    }

    // Liste
    const rows = [
      ['Supply Chain', 'Blockchain · Web3', YELLOW],
      ['Freelance TN', 'Flutter · Firebase', CYAN],
    ];
    rows.forEach(([title, sub, color], i) => {
      const y = 790 + i * 92;
      rr(32, y, W - 64, 76, 20);
      ctx.fillStyle = '#121212';
      ctx.fill();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(76, y + 38, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = font(700, 22);
      ctx.fillText(title, 112, y + 34);
      ctx.fillStyle = '#8E8E93';
      ctx.font = font(500, 18);
      ctx.fillText(sub, 112, y + 60);
    });

    // Barre de navigation
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    rr(W / 2 - 70, H - 28, 140, 8, 4);
    ctx.fill();

    texture.needsUpdate = true;
}

/* ─────────────────────────────
   Smartphone modélisé en 3D
   ───────────────────────────── */
function Phone() {
  const screen = useMemo(() => createScreen(), []);
  const frame = useRef(0);

  useEffect(() => {
    drawScreen(screen, 0);
    // Redessine quand la police Montserrat est chargée
    document.fonts?.ready.then(() => drawScreen(screen, 0));
    return () => screen.texture.dispose();
  }, [screen]);

  useFrame(({ clock }) => {
    frame.current += 1;
    if (frame.current % 4 === 0) drawScreen(screen, clock.elapsedTime);
  });

  const W = 1.62;
  const H = 3.36;
  const D = 0.17;

  return (
    <group>
      {/* Châssis */}
      <RoundedBox args={[W, H, D]} radius={0.2} smoothness={6}>
        <meshPhysicalMaterial
          color="#1A1A1A"
          metalness={0.9}
          roughness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </RoundedBox>

      {/* Bordure noire de l'écran */}
      <RoundedBox args={[W - 0.06, H - 0.06, 0.02]} radius={0.17} smoothness={4} position={[0, 0, D / 2 - 0.004]}>
        <meshStandardMaterial color="#050608" roughness={0.3} />
      </RoundedBox>

      {/* Écran (texture vivante) */}
      <mesh position={[0, 0, D / 2 + 0.008]}>
        <planeGeometry args={[W - 0.16, H - 0.16]} />
        <meshBasicMaterial map={screen.texture} toneMapped={false} />
      </mesh>

      {/* Reflet vitre */}
      <mesh position={[0, 0, D / 2 + 0.012]}>
        <planeGeometry args={[W - 0.12, H - 0.12]} />
        <meshPhysicalMaterial transparent opacity={0.08} roughness={0} metalness={0} clearcoat={1} color="#ffffff" />
      </mesh>

      {/* Dynamic island */}
      <RoundedBox args={[0.42, 0.11, 0.01]} radius={0.05} position={[0, H / 2 - 0.2, D / 2 + 0.015]}>
        <meshBasicMaterial color="#000000" />
      </RoundedBox>

      {/* Boutons latéraux */}
      {[0.75, 0.35].map((y) => (
        <RoundedBox key={y} args={[0.04, 0.28, 0.08]} radius={0.015} position={[-W / 2 - 0.01, y, 0]}>
          <meshStandardMaterial color="#2A2A2A" metalness={0.9} roughness={0.3} />
        </RoundedBox>
      ))}
      <RoundedBox args={[0.04, 0.45, 0.08]} radius={0.015} position={[W / 2 + 0.01, 0.6, 0]}>
        <meshStandardMaterial color="#2A2A2A" metalness={0.9} roughness={0.3} />
      </RoundedBox>

      {/* Module caméra au dos */}
      <group position={[-0.38, H / 2 - 0.5, -D / 2 - 0.03]}>
        <RoundedBox args={[0.62, 0.62, 0.06]} radius={0.14}>
          <meshPhysicalMaterial color="#222222" metalness={0.8} roughness={0.25} clearcoat={1} />
        </RoundedBox>
        {[[-0.14, 0.14], [0.14, -0.14], [-0.14, -0.14]].map(([x, y]) => (
          <mesh key={`${x}${y}`} position={[x, y, -0.04]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.04, 32]} />
            <meshStandardMaterial color="#050608" metalness={1} roughness={0.05} emissive={YELLOW} emissiveIntensity={0.05} />
          </mesh>
        ))}
      </group>

      {/* Halo lumineux derrière l'écran */}
      <pointLight position={[0, 0, 1.2]} intensity={1.2} distance={4} color={YELLOW} />
    </group>
  );
}

/* ─────────────────────────────────────────
   Anneaux orbitaux avec badges de technos
   ───────────────────────────────────────── */
function OrbitRing({ radius, tilt, speed, color, labels, offset = 0 }) {
  const spin = useRef();
  const labelRefs = useRef([]);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const reduced = useMemo(() => prefersReducedMotion(), []);

  useFrame(({ camera }, delta) => {
    if (spin.current && !reduced) spin.current.rotation.z += delta * speed;
    // Les badges situés derrière le téléphone s'estompent (profondeur réelle)
    labelRefs.current.forEach((el, i) => {
      const anchor = spin.current?.children[i + 2];
      if (!el || !anchor) return;
      anchor.getWorldPosition(tmp);
      tmp.applyMatrix4(camera.matrixWorldInverse);
      const depth = THREE.MathUtils.clamp((tmp.z + 9 + radius) / (2 * radius), 0, 1);
      el.style.opacity = (0.15 + depth * 0.85).toFixed(2);
      el.style.transform = `scale(${(0.8 + depth * 0.25).toFixed(3)})`;
      el.style.zIndex = depth > 0.5 ? '2' : '0';
    });
  });

  return (
    <group rotation={tilt}>
      <group ref={spin} rotation={[0, 0, offset]}>
        <mesh>
          <torusGeometry args={[radius, 0.006, 8, 200]} />
          <meshBasicMaterial color={color} transparent opacity={0.45} toneMapped={false} />
        </mesh>
        {/* Comète qui parcourt l'orbite */}
        <mesh position={[radius, 0, 0]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
        {labels.map((label, i) => {
          const a = ((i + 0.5) / labels.length) * Math.PI * 2;
          return (
            <group key={label} position={[Math.cos(a) * radius, Math.sin(a) * radius, 0]}>
              <Html center pointerEvents="none" zIndexRange={[5, 0]}>
                <span
                  ref={(el) => (labelRefs.current[i] = el)}
                  className="hero3d-chip"
                  style={{ '--chip': color }}
                >
                  {label}
                </span>
              </Html>
            </group>
          );
        })}
      </group>
    </group>
  );
}

/* ─────────────────────────────
   Composition de la scène
   ───────────────────────────── */
function Scene() {
  const rig = useRef();
  const { size, viewport } = useThree();
  const reduced = useMemo(() => prefersReducedMotion(), []);

  const wide = size.width > 900;
  // Mise à l'échelle selon le ratio de l'écran pour que tout reste dans le cadre
  const fit = wide ? Math.min(0.95, viewport.width / 12.5) : Math.min(0.85, viewport.width / 6.2);
  const baseX = wide ? viewport.width * 0.18 : 0;
  const baseY = wide ? -0.1 : viewport.height * 0.22;

  useFrame((state, delta) => {
    const g = rig.current;
    if (!g) return;
    const scroll = Math.min(window.scrollY / window.innerHeight, 1.2);
    const px = reduced ? 0 : pointer.x;
    const py = reduced ? 0 : pointer.y;
    const ease = 1 - Math.pow(0.001, delta);

    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, -0.35 + px * 0.45 + scroll * 1.4, ease);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.08 - py * 0.25 + scroll * 0.2, ease);
    g.position.x = THREE.MathUtils.lerp(g.position.x, baseX, ease);
    g.position.y = THREE.MathUtils.lerp(g.position.y, baseY + scroll * 1.8, ease);

    // Légère parallaxe caméra
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, px * 0.4, ease);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, py * 0.25, ease);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} />
      <pointLight position={[-5, -2, 3]} intensity={30} color={CYAN} distance={14} />
      <pointLight position={[5, 3, -2]} intensity={40} color={VIOLET} distance={14} />

      {/* Reflets studio générés localement (aucun HDR téléchargé) */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 5]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={2} color={YELLOW} position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={2} color={CYAN} position={[6, -1, 2]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="ring" intensity={2} position={[0, 0, -6]} scale={4} />
      </Environment>

      <group ref={rig} scale={fit}>
        <Float speed={reduced ? 0 : 1.6} rotationIntensity={0.35} floatIntensity={0.9}>
          <group rotation={[0, 0, -0.08]}>
            <Phone />
          </group>
        </Float>

        <OrbitRing
          radius={2.55}
          tilt={[1.25, 0.15, 0]}
          speed={0.22}
          color={YELLOW}
          labels={['Kotlin', 'Flutter', 'React', 'Firebase']}
        />
        <OrbitRing
          radius={3.0}
          tilt={[1.05, -0.4, 0.2]}
          speed={-0.14}
          color={CYAN}
          labels={['Java', 'Android', 'SQLite', 'Git', 'MVVM']}
          offset={0.7}
        />

        {/* Formes géométriques flottantes */}
        <Float speed={2} floatIntensity={2} rotationIntensity={2}>
          <mesh position={[-2.3, 1.7, -1]}>
            <icosahedronGeometry args={[0.32, 0]} />
            <meshStandardMaterial color={YELLOW} wireframe emissive={YELLOW} emissiveIntensity={0.6} />
          </mesh>
        </Float>
        <Float speed={1.4} floatIntensity={1.5} rotationIntensity={3}>
          <mesh position={[2.1, -1.9, 0.5]}>
            <torusKnotGeometry args={[0.22, 0.07, 100, 12]} />
            <meshPhysicalMaterial color={VIOLET} metalness={0.6} roughness={0.15} clearcoat={1} />
          </mesh>
        </Float>
        <Float speed={1.8} floatIntensity={1.8}>
          <mesh position={[1.9, 2.1, -1.5]}>
            <octahedronGeometry args={[0.24, 0]} />
            <meshPhysicalMaterial color={CYAN} metalness={0.5} roughness={0.1} clearcoat={1} />
          </mesh>
        </Float>
      </group>

      <Sparkles count={70} scale={[16, 9, 6]} size={2.2} speed={reduced ? 0 : 0.35} color={YELLOW} opacity={0.6} />
      <fog attach="fog" args={['#0A0A0A', 9, 20]} />
    </>
  );
}

export default function Hero3D() {
  const [ref, inView] = useInView();

  useEffect(() => {
    const onMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div ref={ref} className="hero3d-canvas" aria-hidden="true">
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 9], fov: 35 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
