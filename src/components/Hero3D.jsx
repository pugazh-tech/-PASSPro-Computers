
import { useRef, useState, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Center,
  Float,
  Line,
  RoundedBox,
  Sparkles,
  Text3D,
} from "@react-three/drei";

import "./Hero3D.css";

// ======================================
// 1. BRAND COLOURS
// ======================================

const NAVY = "#111B46";
const ORANGE = "#F15A36";
const GREEN = "#003D2D";
const LIGHT = "#DCE6F5";
const DARK = "#080F22";

// ======================================
// 2. ANIMATED INTERACTIVE WORKSTATION
// ======================================

function Workstation() {
  const groupRef = useRef(null);
  const monitorRef = useRef(null);
  const fanRef = useRef(null);

  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });

  const [monitorHovered, setMonitorHovered] = useState(false);
  const [cpuHovered, setCpuHovered] = useState(false);
  const [keyboardHovered, setKeyboardHovered] = useState(false);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    // MOUSE CONTROLLED ROTATION
    if (groupRef.current) {
      const targetY =
        Math.sin(t * 0.3) * 0.08 + mousePosition.x * 0.18;

      const targetX = mousePosition.y * 0.12;

      groupRef.current.rotation.y +=
        (targetY - groupRef.current.rotation.y) * 0.04;

      groupRef.current.rotation.x +=
        (targetX - groupRef.current.rotation.x) * 0.04;
    }

    // MONITOR FLOATING ANIMATION
    if (monitorRef.current) {
      monitorRef.current.position.y =
        0.55 + Math.sin(t) * 0.035;
    }

    // CPU FAN ROTATION
    if (fanRef.current) {
      fanRef.current.rotation.z = t * 2;
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerMove={(event) => {
        setMousePosition({
          x: Math.max(-1, Math.min(1, event.point.x / 3)),
          y: Math.max(-1, Math.min(1, event.point.y / 2)),
        });
      }}
      onPointerLeave={() => {
        setMousePosition({ x: 0, y: 0 });
      }}
    >
      {/* =================================
          MONITOR
      ================================= */}

      <group
        ref={monitorRef}
        position={[-0.35, 0.55, 0]}
        onPointerOver={() => setMonitorHovered(true)}
        onPointerOut={() => setMonitorHovered(false)}
      >
        {/* MONITOR FRAME */}
        <RoundedBox
          args={[2.65, 1.72, 0.16]}
          radius={0.09}
          smoothness={4}
        >
          <meshStandardMaterial
            color="#27334E"
            metalness={0.8}
            roughness={0.25}
            emissive={monitorHovered ? ORANGE : "#000000"}
            emissiveIntensity={monitorHovered ? 0.65 : 0}
          />
        </RoundedBox>

        {/* SCREEN */}
        <mesh position={[0, 0, 0.09]}>
          <planeGeometry args={[2.48, 1.55]} />
          <meshBasicMaterial color={DARK} />
        </mesh>

        {/* SCREEN HEADER */}
        <mesh position={[-0.75, 0.62, 0.105]}>
          <boxGeometry args={[0.65, 0.045, 0.01]} />
          <meshBasicMaterial color={ORANGE} />
        </mesh>

        <mesh position={[0.55, 0.62, 0.105]}>
          <boxGeometry args={[0.45, 0.035, 0.01]} />
          <meshBasicMaterial color={GREEN} />
        </mesh>

        {/* DASHBOARD CARDS */}
        {[-0.65, 0, 0.65].map((x, i) => (
          <mesh key={i} position={[x, 0.25, 0.11]}>
            <planeGeometry args={[0.55, 0.35]} />
            <meshBasicMaterial
              color={i === 1 ? "#173D37" : "#17233F"}
            />
          </mesh>
        ))}

        {/* DASHBOARD DATA LINES */}
        {[-0.65, 0, 0.65].map((x, i) => (
          <mesh key={i} position={[x, 0.23, 0.12]}>
            <boxGeometry args={[0.25, 0.025, 0.01]} />
            <meshBasicMaterial color={ORANGE} />
          </mesh>
        ))}

        {/* CHART AREA */}
        <mesh position={[-0.48, -0.28, 0.11]}>
          <planeGeometry args={[1.05, 0.55]} />
          <meshBasicMaterial color="#101A31" />
        </mesh>

        {/* CHART BARS */}
        {[0.2, 0.38, 0.28, 0.48, 0.35, 0.55].map((h, i) => (
          <mesh
            key={i}
            position={[-0.88 + i * 0.16, -0.49 + h / 2, 0.13]}
          >
            <boxGeometry args={[0.07, h, 0.02]} />
            <meshBasicMaterial color={i % 2 === 0 ? ORANGE : GREEN} />
          </mesh>
        ))}

        {/* RIGHT SIDE DATA */}
        {[0.45, 0.3, 0.55, 0.35].map((h, i) => (
          <mesh
            key={i}
            position={[0.75, 0.05 - i * 0.15, 0.12]}
          >
            <boxGeometry args={[h, 0.025, 0.01]} />
            <meshBasicMaterial color={i === 0 ? ORANGE : LIGHT} />
          </mesh>
        ))}

        {/* MONITOR STAND */}
        <mesh position={[0, -1.02, -0.02]}>
          <boxGeometry args={[0.18, 0.42, 0.18]} />
          <meshStandardMaterial color="#78859A" metalness={0.8} />
        </mesh>

        <RoundedBox
          args={[0.85, 0.09, 0.4]}
          radius={0.04}
          position={[0, -1.24, 0]}
        >
          <meshStandardMaterial color="#526078" metalness={0.8} />
        </RoundedBox>
      </group>

      {/* =================================
          CPU CABINET
      ================================= */}

      <group position={[2.05, -0.35, 0.15]}>
        <RoundedBox
          args={[0.85, 1.75, 0.95]}
          radius={0.08}
          onPointerOver={() => setCpuHovered(true)}
          onPointerOut={() => setCpuHovered(false)}
        >
          <meshStandardMaterial
            color="#17233F"
            metalness={0.75}
            roughness={0.3}
            emissive={cpuHovered ? ORANGE : "#000000"}
            emissiveIntensity={cpuHovered ? 0.65 : 0}
          />
        </RoundedBox>

        {/* FRONT PANEL */}
        <mesh position={[0, 0, 0.49]}>
          <planeGeometry args={[0.72, 1.58]} />
          <meshStandardMaterial
            color="#0B1228"
            metalness={0.3}
            roughness={0.4}
          />
        </mesh>

        {/* RGB LIGHT STRIP */}
        <mesh position={[-0.31, 0, 0.51]}>
          <boxGeometry args={[0.025, 1.35, 0.015]} />
          <meshBasicMaterial color={ORANGE} />
        </mesh>

        {/* POWER BUTTON */}
        <mesh position={[0.25, 0.68, 0.52]}>
          <cylinderGeometry args={[0.045, 0.045, 0.025, 24]} />
          <meshBasicMaterial color={GREEN} />
        </mesh>

        {/* CPU FAN */}
        <group ref={fanRef} position={[0, 0.15, 0.525]}>
          <mesh>
            <ringGeometry args={[0.16, 0.21, 32]} />
            <meshBasicMaterial color={ORANGE} />
          </mesh>

          {[0, 1, 2, 3].map((i) => (
            <mesh
              key={i}
              rotation={[0, 0, (Math.PI / 2) * i]}
            >
              <boxGeometry args={[0.055, 0.3, 0.015]} />
              <meshBasicMaterial color="#FF8756" />
            </mesh>
          ))}

          <mesh>
            <circleGeometry args={[0.065, 24]} />
            <meshBasicMaterial color={GREEN} />
          </mesh>
        </group>

        {/* CPU LOWER VENTS */}
        {[-0.3, -0.2, -0.1, 0].map((y, i) => (
          <mesh key={i} position={[0.17, y - 0.5, 0.52]}>
            <boxGeometry args={[0.25, 0.018, 0.015]} />
            <meshBasicMaterial color="#64748B" />
          </mesh>
        ))}
      </group>

      {/* =================================
          KEYBOARD - INTERACTIVE HOVER
      ================================= */}

      <group
        position={[-0.3, -1.38, 0.75]}
        rotation={[-0.12, 0, 0]}
        onPointerOver={() => setKeyboardHovered(true)}
        onPointerOut={() => setKeyboardHovered(false)}
      >
        {/* KEYBOARD BODY */}
        <RoundedBox args={[1.9, 0.16, 0.62]} radius={0.06}>
          <meshStandardMaterial
            color="#26324F"
            metalness={0.65}
            roughness={0.35}
            emissive={keyboardHovered ? ORANGE : "#000000"}
            emissiveIntensity={keyboardHovered ? 0.65 : 0}
          />
        </RoundedBox>

        {/* KEYBOARD BUTTONS */}
        {Array.from({ length: 4 }).map((_, row) =>
          Array.from({ length: 13 }).map((__, col) => (
            <mesh
              key={`${row}-${col}`}
              position={[
                -0.82 + col * 0.135,
                0.09,
                -0.21 + row * 0.125,
              ]}
            >
              <boxGeometry args={[0.095, 0.035, 0.075]} />
              <meshStandardMaterial
                color={(row + col) % 5 === 0 ? ORANGE : "#8290A8"}
                metalness={0.35}
                roughness={0.4}
              />
            </mesh>
          ))
        )}

        {/* SPACE BAR */}
        <mesh position={[0, 0.105, 0.29]}>
          <boxGeometry args={[0.62, 0.035, 0.06]} />
          <meshStandardMaterial color="#8290A8" />
        </mesh>
      </group>

      {/* =================================
          MOUSE
      ================================= */}

      <group position={[1.05, -1.32, 0.82]} rotation={[0.1, -0.2, 0]}>
        <mesh scale={[0.23, 0.11, 0.34]}>
          <sphereGeometry args={[1, 32, 24]} />
          <meshStandardMaterial color="#26324F" metalness={0.7} />
        </mesh>

        <mesh position={[0, 0.1, -0.08]}>
          <boxGeometry args={[0.025, 0.015, 0.12]} />
          <meshBasicMaterial color={ORANGE} />
        </mesh>
      </group>

      {/* =================================
          DESK SURFACE
      ================================= */}

      <RoundedBox
        args={[5.7, 0.12, 2.3]}
        radius={0.08}
        position={[0, -1.72, 0.3]}
      >
        <meshStandardMaterial
          color="#17233F"
          metalness={0.45}
          roughness={0.35}
        />
      </RoundedBox>

      {/* DESK FRONT LIGHT */}
      <mesh position={[0, -1.66, 1.46]}>
        <boxGeometry args={[4.8, 0.025, 0.025]} />
        <meshBasicMaterial color={ORANGE} />
      </mesh>
    </group>
  );
}

// ======================================
// 3. SERVER RACK
// ======================================

function ServerRack() {
  const lights = Array.from({ length: 4 });

  return (
    <group position={[-2.65, -0.45, -0.4]} scale={0.85}>
      <RoundedBox args={[0.85, 2.15, 0.75]} radius={0.05}>
        <meshStandardMaterial color="#111B35" metalness={0.75} />
      </RoundedBox>

      {lights.map((_, i) => (
        <group key={i} position={[0, 0.68 - i * 0.45, 0.39]}>
          <mesh>
            <boxGeometry args={[0.69, 0.32, 0.06]} />
            <meshStandardMaterial color="#26324F" metalness={0.7} />
          </mesh>

          <mesh position={[-0.24, 0, 0.04]}>
            <boxGeometry args={[0.035, 0.18, 0.02]} />
            <meshBasicMaterial color={ORANGE} />
          </mesh>

          {[0, 1, 2].map((j) => (
            <mesh key={j} position={[0.08 + j * 0.12, 0, 0.05]}>
              <circleGeometry args={[0.025, 16]} />
              <meshBasicMaterial color={j === 1 ? GREEN : "#94A3B8"} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

// ======================================
// 4. AI HOLOGRAM
// ======================================

function AIHologram() {
  const ref = useRef(null);

  const nodes = [
    [-0.35, 0.3, 0],
    [0, 0.48, 0],
    [0.35, 0.3, 0],
    [-0.3, -0.12, 0],
    [0, -0.3, 0],
    [0.3, -0.12, 0],
  ];

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.6) * 0.12;
    }
  });

  return (
    <Float speed={1.4} floatIntensity={0.15}>
      <group ref={ref} position={[1.25, 1.8, -0.5]}>
        <mesh>
          <planeGeometry args={[1.25, 1.25]} />
          <meshBasicMaterial
            color={NAVY}
            transparent
            opacity={0.3}
            depthWrite={false}
          />
        </mesh>

        <Line
          points={[
            nodes[0],
            nodes[1],
            nodes[2],
            nodes[5],
            nodes[4],
            nodes[3],
            nodes[0],
          ]}
          color={ORANGE}
          lineWidth={2}
        />

        {nodes.map((position, i) => (
          <mesh key={i} position={position}>
            <sphereGeometry args={[0.075, 20, 20]} />
            <meshBasicMaterial color={i % 2 === 0 ? ORANGE : GREEN} />
          </mesh>
        ))}

        <mesh position={[0, 0.02, 0.05]}>
          <sphereGeometry args={[0.16, 24, 24]} />
          <meshBasicMaterial color="#FF8756" />
        </mesh>
      </group>
    </Float>
  );
}

// ======================================
// 5. CLOUD HOLOGRAM
// ======================================

function CloudHologram() {
  return (
    <Float speed={1.8} floatIntensity={0.2}>
      <group position={[-2.1, 1.55, -0.5]}>
        {[
          [-0.25, 0, 0],
          [0, 0.16, 0],
          [0.25, 0, 0],
          [0, -0.08, 0],
        ].map((position, i) => (
          <mesh key={i} position={position}>
            <sphereGeometry args={[0.2, 24, 24]} />
            <meshStandardMaterial
              color={i === 1 ? ORANGE : GREEN}
              emissive={i === 1 ? ORANGE : GREEN}
              emissiveIntensity={0.4}
              metalness={0.5}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

// ======================================
// 6. NETWORK CONNECTIONS
// ======================================

function NetworkConnections() {
  return (
    <group>
      <Line
        points={[
          [-2.4, 1.1, -0.2],
          [-1.5, 1.3, -0.2],
          [-0.8, 1.4, -0.2],
        ]}
        color={GREEN}
        lineWidth={2}
      />

      <Line
        points={[
          [0.8, 1.5, -0.2],
          [1.5, 1.3, -0.2],
          [2.3, 1.1, -0.2],
        ]}
        color={ORANGE}
        lineWidth={2}
      />

      {[
        [-2.4, 1.1, -0.15],
        [-1.5, 1.3, -0.15],
        [0.8, 1.5, -0.15],
        [2.3, 1.1, -0.15],
      ].map((position, i) => (
        <mesh key={i} position={position}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial color={ORANGE} />
        </mesh>
      ))}
    </group>
  );
}

// ======================================
// 7. BRAND NAME
// ======================================

function BrandName() {
  return (
    <group position={[0, 2.7, 0]}>
      <Float speed={1} floatIntensity={0.05}>
        <Center>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.34}
            height={0.06}
            bevelEnabled
            bevelThickness={0.008}
            bevelSize={0.006}
            bevelSegments={2}
          >
            PASSPro
            <meshStandardMaterial
              color="#FFFFFF"
              metalness={0.5}
              roughness={0.25}
              emissive={ORANGE}
              emissiveIntensity={0.12}
            />
          </Text3D>
        </Center>
      </Float>

      <Line
        points={[[-0.85, -0.3, 0], [0.85, -0.3, 0]]}
        color={ORANGE}
        lineWidth={2}
      />
    </group>
  );
}

// ======================================
// 8. COMPLETE SCENE
// ======================================

function InnovationScene() {
  return (
    <>
      <BrandName />
      <Workstation />
      <ServerRack />
      <AIHologram />
      <CloudHologram />
      <NetworkConnections />

      <Sparkles
        count={65}
        scale={[7, 5, 3]}
        size={1.6}
        speed={0.25}
        color="#FF8756"
      />
    </>
  );
}

// ======================================
// 9. CAMERA ZOOM CONTROLLER
// ======================================

function CameraZoom({ targetRef }) {
  const { camera } = useThree();

  useFrame(() => {
    const targetZoom = targetRef.current;

    camera.position.z +=
      (targetZoom - camera.position.z) * 0.08;
  });

  return null;
}

// ======================================
// 10. MAIN HERO COMPONENT
// ======================================

function Hero3D() {
  const zoomTarget = useRef(10);

  function handleZoom(event) {
    event.preventDefault();

    zoomTarget.current = Math.max(
      7.5,
      Math.min(
        13.5,
        zoomTarget.current + event.deltaY * 0.008
      )
    );
  }

  return (
    <div className="hero-3d" onWheel={handleZoom}>
      <Canvas
        camera={{
          position: [0, 0.4, 10],
          fov: 42,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
        }}
        fallback={
          <div style={{ color: "white", padding: "20px" }}>
            3D graphics are not supported by this browser.
          </div>
        }
      >
        <CameraZoom targetRef={zoomTarget} />

        <ambientLight intensity={1.2} />

        <directionalLight
          position={[4, 6, 5]}
          intensity={2}
          color="#FFFFFF"
        />

        <pointLight
          position={[-3, 2, 4]}
          intensity={18}
          color={ORANGE}
        />

        <pointLight
          position={[3, 2, -2]}
          intensity={12}
          color={GREEN}
        />

        <Suspense fallback={null}>
          <InnovationScene />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default Hero3D;
