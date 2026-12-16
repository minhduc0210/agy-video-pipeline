import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import * as THREE from "three";

const ImpactDust: React.FC<{ progress: number }> = ({ progress }) => {
  const puffs = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        return { angle, speed: 2.8 + (i % 3) * 0.9, size: 0.45 + (i % 2) * 0.25 };
      }),
    []
  );
  if (progress <= 0 || progress >= 1) return null;
  const opacity = interpolate(progress, [0, 0.2, 1], [0.9, 0.75, 0]);
  return (
    <group position={[0, 0.25, 0]}>
      {puffs.map((p, idx) => {
        const r = progress * p.speed;
        const y = Math.sin(progress * Math.PI) * 0.6;
        const s = p.size * (0.6 + progress * 1.4);
        return (
          <mesh key={idx} position={[Math.cos(p.angle) * r, y, Math.sin(p.angle) * r]} scale={[s, s * 0.7, s]}>
            <sphereGeometry args={[1, 10, 10]} />
            <meshStandardMaterial color="#e2e8f0" transparent opacity={opacity} roughness={1} />
          </mesh>
        );
      })}
    </group>
  );
};

const Hero2DIn3D: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  // Beat 1 (0-75): Fall from y=18 to y=0
  // Beat 2 (75-95): Superhero landing crouch
  // Beat 3 (95-240): 3-beat stand up + continuous breathing & blinking
  const fallY = frame < 75 ? interpolate(frame, [0, 75], [18, 0], { extrapolateRight: "clamp" }) : 0;

  const crouchAmt =
    frame < 75
      ? 0.2
      : frame < 95
      ? interpolate(frame, [75, 82, 95], [0.2, 0.85, 0.85], { extrapolateRight: "clamp" })
      : interpolate(frame, [95, 110, 122], [0.85, -0.08, 0], { extrapolateRight: "clamp" });

  // Continuous alive motion (never still > 12 frames)
  const breathe = Math.sin(frame * 0.14) * 0.03;
  const sway = Math.sin(frame * 0.08) * 0.04;
  const blink = frame % 90 > 85 ? 0.1 : 1.0;

  const bodyY = fallY + 1.05 - crouchAmt * 0.45 + breathe;
  const legScaleY = Math.max(0.45, 1 - crouchAmt * 0.45);
  const armAngle = frame < 75 ? -2.4 : crouchAmt > 0.3 ? 0.8 : 0.2 + sway;

  return (
    <group position={[0, bodyY, 0]} rotation={[0, sway, 0]}>
      {/* Head (flat 2D-style sphere with bold rim feel) */}
      <group position={[0, 1.05, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.38, 24, 24]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.6} />
        </mesh>
        {/* Single curly ahoge */}
        <mesh position={[0.02, 0.42, 0]} rotation={[0, 0, -0.3 + Math.sin(frame * 0.25) * 0.12]}>
          <torusGeometry args={[0.08, 0.025, 8, 16, Math.PI * 1.4]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        {/* Minimalist dot eyes */}
        <mesh position={[-0.12, 0.04, 0.35]} scale={[1, blink, 1]}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshBasicMaterial color="#0f172a" />
        </mesh>
        <mesh position={[0.12, 0.04, 0.35]} scale={[1, blink, 1]}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshBasicMaterial color="#0f172a" />
        </mesh>
        {/* Stoic flat mouth */}
        <mesh position={[0, -0.1, 0.36]}>
          <boxGeometry args={[0.14, 0.025, 0.02]} />
          <meshBasicMaterial color="#0f172a" />
        </mesh>
      </group>

      {/* Torso (Yellow tank top) */}
      <mesh position={[0, 0.32, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.2, 0.72, 16]} />
        <meshStandardMaterial color="#eab308" roughness={0.7} />
      </mesh>

      {/* Arms + 1000 LB Cuffs */}
      <group position={[-0.3, 0.58, 0]} rotation={[0, 0, armAngle]}>
        <mesh position={[0, -0.28, 0]} castShadow>
          <capsuleGeometry args={[0.07, 0.45, 8, 8]} />
          <meshStandardMaterial color="#f1f5f9" />
        </mesh>
        <mesh position={[0, -0.45, 0]} castShadow>
          <cylinderGeometry args={[0.11, 0.11, 0.16, 12]} />
          <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.4} />
        </mesh>
      </group>
      <group position={[0.3, 0.58, 0]} rotation={[0, 0, -armAngle]}>
        <mesh position={[0, -0.28, 0]} castShadow>
          <capsuleGeometry args={[0.07, 0.45, 8, 8]} />
          <meshStandardMaterial color="#f1f5f9" />
        </mesh>
        <mesh position={[0, -0.45, 0]} castShadow>
          <cylinderGeometry args={[0.11, 0.11, 0.16, 12]} />
          <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.4} />
        </mesh>
      </group>

      {/* Legs + 1000 LB Ankle Cuffs */}
      <group position={[-0.12, -0.1, 0]} scale={[1, legScaleY, 1]}>
        <mesh position={[0, -0.38, 0]} castShadow>
          <capsuleGeometry args={[0.085, 0.58, 8, 8]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0, -0.62, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.12, 0.16, 12]} />
          <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.4} />
        </mesh>
      </group>
      <group position={[0.12, -0.1, 0]} scale={[1, legScaleY, 1]}>
        <mesh position={[0, -0.38, 0]} castShadow>
          <capsuleGeometry args={[0.085, 0.58, 8, 8]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0, -0.62, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.12, 0.16, 12]} />
          <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
};

const CameraRig: React.FC<{ frame: number }> = ({ frame }) => {
  // Smooth camera tracking + gentle orbit (< 2 deg/frame)
  const targetY = frame < 75 ? interpolate(frame, [0, 75], [18.5, 1.2]) : 1.3;
  const camY = frame < 75 ? targetY + 2.5 : interpolate(frame, [75, 120, 240], [3.5, 2.0, 2.4]);
  const angle = interpolate(frame, [75, 240], [0, 0.7], { extrapolateLeft: "clamp" });
  const radius = frame < 75 ? 6.5 : interpolate(frame, [75, 140], [6.5, 4.2], { extrapolateRight: "clamp" });

  // Micro shake on impact (frames 75-88)
  const shake = frame >= 75 && frame <= 88 ? Math.sin(frame * 2.5) * 0.22 : 0;

  return (
    <perspectiveCamera
      position={[Math.sin(angle) * radius + shake, camY + shake, Math.cos(angle) * radius]}
      rotation={[-0.22, angle, 0]}
    />
  );
};

export const SpaceDrop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dustProgress = frame >= 75 ? interpolate(frame, [75, 125], [0, 1], { extrapolateRight: "clamp" }) : 0;
  const flashOpacity = frame >= 74 && frame <= 77 ? 0.75 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#38bdf8" }}>
      <ThreeCanvas width={1920} height={1080} camera={{ position: [0, 4, 6.5], fov: 45 }}>
        <color attach="background" args={[frame < 40 ? "#0f172a" : "#7dd3fc"]} />
        <hemisphereLight args={["#bae6fd", "#15803d", 0.85]} />
        <directionalLight position={[10, 18, 8]} intensity={1.8} />

        <CameraRig frame={frame} />

        {/* 3D Stadium Ground */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[80, 80]} />
          <meshStandardMaterial color="#16a34a" roughness={0.9} />
        </mesh>
        {/* Red running track ring */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -4]} receiveShadow>
          <ringGeometry args={[7, 11, 48]} />
          <meshStandardMaterial color="#b91c1c" roughness={0.85} />
        </mesh>

        <Hero2DIn3D frame={frame} fps={fps} />
        <ImpactDust progress={dustProgress} />
      </ThreeCanvas>

      {/* Impact Flash */}
      {flashOpacity > 0 && (
        <AbsoluteFill style={{ backgroundColor: "#fef08a", opacity: flashOpacity, pointerEvents: "none" }} />
      )}
    </AbsoluteFill>
  );
};
