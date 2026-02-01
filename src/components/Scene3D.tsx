"use client";

import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera, Float, MeshDistortMaterial, Environment, ContactShadows, useCursor, Text, MeshWobbleMaterial } from '@react-three/drei';
import { EffectComposer, Noise, Scanline, ChromaticAberration, Bloom, Glitch } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import { useScrollStore } from '@/lib/store';
import gsap from 'gsap';

const DataDebris = () => {
  const count = 60;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const t = Math.random() * 100;
      const factor = 20 + Math.random() * 100;
      const speed = 0.01 + Math.random() / 200;
      const xFactor = -50 + Math.random() * 100;
      const yFactor = -50 + Math.random() * 100;
      const zFactor = -200 + Math.random() * 200;
      temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 });
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current) return;
    particles.forEach((particle, i) => {
      let { t, factor, speed, xFactor, yFactor, zFactor } = particle;
      t = particle.t += speed / 2;
      const a = Math.cos(t) + Math.sin(t * 1) / 10;
      const b = Math.sin(t) + Math.cos(t * 2) / 10;
      const s = Math.cos(t);
      dummy.position.set(
        xFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
        yFactor + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
        zFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
      );
      dummy.scale.set(s * 0.5, s * 0.5, s * 0.5);
      dummy.rotation.set(s * 5, s * 5, s * 5);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <octahedronGeometry args={[0.2, 0]} />
      <meshStandardMaterial color="#ffffff" transparent opacity={0.1} wireframe />
    </instancedMesh>
  );
};

const DeconstructableCore = () => {
  const meshRef = useRef<THREE.Group>(null);
  const solidMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const wireMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const [hovered, setHovered] = useState(false);
  const scrollProgress = useScrollStore((state) => state.scrollProgress);
  const isLocked = useScrollStore((state) => state.isLocked);
  useCursor(hovered);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    
    // Smooth scroll-driven rotation
    meshRef.current.rotation.y = t * 0.1 + scrollProgress * Math.PI * 4;
    meshRef.current.rotation.x = Math.sin(t * 0.2) * 0.2;
    
    // Scale and position shift based on progress
    const sectionFactor = scrollProgress < 0.1 ? 0 : scrollProgress < 0.8 ? 1 : scrollProgress < 0.92 ? 2 : 3;
    
    if (solidMatRef.current && wireMatRef.current) {
      const targetOpacity = isLocked ? 0.05 : (sectionFactor === 1 ? 0.2 : 0.8);
      const targetWireOpacity = isLocked ? 1 : (sectionFactor === 1 ? 0.8 : 0.3);
      
      solidMatRef.current.opacity = THREE.MathUtils.lerp(solidMatRef.current.opacity, targetOpacity, 0.05);
      wireMatRef.current.opacity = THREE.MathUtils.lerp(wireMatRef.current.opacity, targetWireOpacity, 0.05);
      
      const targetScale = isLocked ? 1.8 : (sectionFactor === 1 ? 1.4 : 1);
      meshRef.current.scale.setScalar(THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.05));
    }
  });

  return (
    <group 
      ref={meshRef} 
      onPointerEnter={() => setHovered(true)} 
      onPointerLeave={() => setHovered(false)}
    >
      <mesh>
        <octahedronGeometry args={[1, 2]} />
        <meshStandardMaterial 
          ref={solidMatRef}
          color="#ffffff" 
          metalness={1} 
          roughness={0} 
          transparent 
          opacity={1} 
        />
      </mesh>
      <mesh>
        <octahedronGeometry args={[1.1, 2]} />
        <meshStandardMaterial 
          ref={wireMatRef}
          color="#ffffff" 
          wireframe 
          transparent 
          opacity={0.3} 
          emissive="#ffffff"
          emissiveIntensity={1}
        />
      </mesh>
      {/* Floating Rings */}
      {[1.5, 2, 2.5].map((radius, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.005, 16, 100]} />
          <meshStandardMaterial color="#ffffff" transparent opacity={0.1} />
        </mesh>
      ))}
    </group>
  );
};

const CameraRig = () => {
  const { camera } = useThree();
  const scrollProgress = useScrollStore((state) => state.scrollProgress);
  const isLocked = useScrollStore((state) => state.isLocked);
  const mouse = useRef(new THREE.Vector2());

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame(() => {
    if (isLocked) return;

    let targetZ = 5;
    let targetX = 0;
    let targetY = 0;
    let lookAtZ = -10;
    let targetRotX = 0;
    let targetRotY = 0;

    if (scrollProgress < 0.1) {
      targetZ = 5 - scrollProgress * 10;
      targetRotX = scrollProgress * 0.5;
    } else if (scrollProgress < 0.8) {
      const p = (scrollProgress - 0.1) / 0.7;
      targetZ = 4 - p * 20;
      targetX = Math.sin(p * Math.PI * 2) * 5;
      targetY = Math.cos(p * Math.PI) * 2;
      lookAtZ = targetZ - 15;
      targetRotY = p * Math.PI;
    } else if (scrollProgress < 0.92) {
      const p = (scrollProgress - 0.8) / 0.12;
      targetZ = -16 - p * 10;
      targetX = 3 + Math.sin(p * Math.PI) * 2;
      targetY = 1;
      targetRotX = -0.5;
    } else {
      const p = (scrollProgress - 0.92) / 0.08;
      targetZ = -26 - p * 100;
      targetX = 0;
      targetY = 0;
      targetRotX = p * Math.PI * 2;
    }
    
    const mouseLerp = 0.05;
    const camLerp = 0.03;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX + mouse.current.x * 2, camLerp);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY + mouse.current.y * 1, camLerp);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, camLerp);
    
    const targetLookAt = new THREE.Vector3(0, 0, lookAtZ);
    camera.lookAt(targetLookAt);
    
    camera.rotation.x += targetRotX * 0.1;
    camera.rotation.y += targetRotY * 0.1;
  });

  return null;
};

const Starfield = () => {
  const count = 3000;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 200 - 100;
    }
    return pos;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
          args={[positions as any, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#ffffff" transparent opacity={0.3} sizeAttenuation />
    </points>
  );
};

const SceneLights = () => {
  const scrollProgress = useScrollStore((state) => state.scrollProgress);
  const lightRef = useRef<THREE.PointLight>(null);
  const backLightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (!lightRef.current || !backLightRef.current) return;
    const t = state.clock.getElapsedTime();
    
    // Shift light color from white to cool blue in Projects and About
    const colorVal = THREE.MathUtils.lerp(1, 0.8, Math.max(0, Math.min(1, (scrollProgress - 0.1) * 2)));
    lightRef.current.color.setRGB(colorVal, colorVal, 1);
    
    // Pulsing intensity
    lightRef.current.intensity = 1.5 + Math.sin(t) * 0.5;
    
    // Rotating back light for depth
    backLightRef.current.position.x = Math.cos(t * 0.5) * 10;
    backLightRef.current.position.z = Math.sin(t * 0.5) * 10;
  });

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight ref={lightRef} position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
      <pointLight ref={backLightRef} position={[-10, -5, -10]} intensity={2} color="#4444ff" />
      <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
    </>
  );
};

const SignalWaves = () => {
  const scrollProgress = useScrollStore((state) => state.scrollProgress);
  const pointsRef = useRef<THREE.Points>(null);
  const count = 1000;
  
  const particles = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 2 + Math.random() * 2;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = Math.sin(angle) * radius;
      pos[i * 3 + 2] = -50;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current || scrollProgress < 0.9) return;
    const t = state.clock.getElapsedTime();
    const p = (scrollProgress - 0.9) / 0.1;
    
    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const angle = (i / count) * Math.PI * 2 + t * 0.2;
      const radius = (2 + Math.sin(t * 2 + i) * 0.5) * (1 + p * 5);
      positions[i3] = Math.cos(angle) * radius;
      positions[i3 + 1] = Math.sin(angle) * radius;
      positions[i3 + 2] = -26 - p * 30 + Math.sin(t * 5 + i) * 2;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    pointsRef.current.visible = true;
  });

  return (
    <points ref={pointsRef} visible={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles}
          itemSize={3}
          args={[particles as any, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#ffffff" transparent opacity={0.4} blending={THREE.AdditiveBlending} />
    </points>
  );
};

const DataStream = ({ position, rotation }: { position: [number, number, number], rotation: [number, number, number] }) => {
  const points = useMemo(() => {
    const p = [];
    for (let i = 0; i < 20; i++) {
      p.push(new THREE.Vector3(0, i * 0.5, 0));
    }
    return p;
  }, []);

  const lineRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!lineRef.current) return;
    lineRef.current.position.y -= 0.1;
    if (lineRef.current.position.y < -10) lineRef.current.position.y = 10;
  });

  return (
    <group position={position} rotation={rotation}>
      <group ref={lineRef}>
        {points.map((p, i) => (
          <mesh key={i} position={[p.x, p.y, p.z]}>
            <boxGeometry args={[0.02, 0.2, 0.02]} />
            <meshStandardMaterial color="#ffffff" transparent opacity={0.2} emissive="#ffffff" emissiveIntensity={2} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

const WireframeGrid = () => {
  return (
    <group rotation={[Math.PI / 2, 0, 0]} position={[0, -5, 0]}>
      <gridHelper args={[100, 50, 0x444444, 0x222222]} />
    </group>
  );
};

const Scene3D = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas dpr={[1, 2]} gl={{ antialias: false }}>
        <color attach="background" args={['#000000']} />
        <PerspectiveCamera makeDefault fov={75} position={[0, 0, 5]} />
        <CameraRig />
        
        <SceneLights />

        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <DeconstructableCore />
        </Float>
        
        <SignalWaves />
        <DataDebris />
        <Starfield />
        <WireframeGrid />

        {/* Distributed Data Streams */}
        <DataStream position={[-15, 0, -20]} rotation={[0, 0, 0]} />
        <DataStream position={[15, 5, -25]} rotation={[0, 0.5, 0]} />
        <DataStream position={[-5, 10, -30]} rotation={[0.2, 0, 0]} />
        <DataStream position={[10, -10, -15]} rotation={[-0.2, -0.3, 0]} />

        <Environment preset="night" />
        <fog attach="fog" args={['#000000', 5, 100]} />

        <EffectComposer enableNormalPass={false}>
          <Bloom luminanceThreshold={1} intensity={1.5} levels={9} mipmapBlur />
          <Noise opacity={0.05} blendFunction={BlendFunction.SOFT_LIGHT} />
          <Scanline density={1.5} opacity={0.03} />
          <ChromaticAberration offset={new THREE.Vector2(0.001, 0.001)} />
          <Glitch 
            delay={new THREE.Vector2(1.5, 3.5)} 
            duration={new THREE.Vector2(0.1, 0.3)} 
            strength={new THREE.Vector2(0.02, 0.05)} 
            mode={1}
            active={true}
            ratio={0.85}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
};

export default Scene3D;