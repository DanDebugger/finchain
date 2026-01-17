import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh, Group } from 'three';
import { Float, Text } from '@react-three/drei';

// Bitcoin themed coin (orange/gold)
function BitcoinCoin({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime + position[0]) * 0.002;
      meshRef.current.position.x += Math.cos(state.clock.elapsedTime + position[1]) * 0.001;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={meshRef} position={position}>
        {/* Bitcoin coin (cylinder with B symbol effect) */}
        <mesh>
          <cylinderGeometry args={[0.12, 0.12, 0.04, 32]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.6}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
        {/* Inner detail */}
        <mesh position={[0, 0.03, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.01, 32]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={0.3}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        {/* Bitcoin icon */}
        <Text
          position={[0, 0, 0.03]}
          fontSize={0.08}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          ₿
        </Text>
      </group>
    </Float>
  );
}

// Ethereum themed coin (blue/purple)
function EthereumCoin({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.015;
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime + position[0]) * 0.002;
      meshRef.current.position.x += Math.cos(state.clock.elapsedTime + position[1]) * 0.001;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.3}>
      <group ref={meshRef} position={position}>
        {/* Ethereum coin (hexagonal shape effect) */}
        <mesh>
          <cylinderGeometry args={[0.12, 0.12, 0.04, 6]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.6}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
        {/* Inner hexagon */}
        <mesh position={[0, 0.03, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.01, 6]} />
          <meshStandardMaterial
            color="#3b82f6"
            emissive="#3b82f6"
            emissiveIntensity={0.4}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        {/* Ethereum icon */}
        <Text
          position={[0, 0, 0.03]}
          fontSize={0.08}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          Ξ
        </Text>
      </group>
    </Float>
  );
}

// Blockchain block
function BlockchainBlock({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.005;
      meshRef.current.rotation.y += 0.005;
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.001;
    }
  });

  return (
    <Float speed={0.8} rotationIntensity={0.1} floatIntensity={0.2}>
      <mesh ref={meshRef} position={position}>
        <boxGeometry args={[0.15, 0.15, 0.15]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
    </Float>
  );
}

export function Background3D() {
  const particles = Array.from({ length: 25 }, () => {
    const type = Math.floor(Math.random() * 3);
    const colors = {
      bitcoin: ['#f59e0b', '#d97706', '#fbbf24', '#fcd34d'],
      ethereum: ['#3b82f6', '#2563eb', '#6366f1', '#8b5cf6'],
      block: ['#10b981', '#059669', '#34d399']
    };
    
    let color = '#10b981';
    if (type === 0) color = colors.bitcoin[Math.floor(Math.random() * colors.bitcoin.length)];
    else if (type === 1) color = colors.ethereum[Math.floor(Math.random() * colors.ethereum.length)];
    else color = colors.block[Math.floor(Math.random() * colors.block.length)];
    
    return {
      position: [
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 6,
      ] as [number, number, number],
      color,
      type,
    };
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} />
      <pointLight position={[-5, -5, -5]} intensity={0.3} color="#f59e0b" />
      <pointLight position={[5, 5, -5]} intensity={0.3} color="#3b82f6" />
      
      {particles.map((particle) => {
        if (particle.type === 0) {
          return (
            <BitcoinCoin
              key={`bitcoin-${particle.position.join('-')}`}
              position={particle.position}
              color={particle.color}
            />
          );
        } else if (particle.type === 1) {
          return (
            <EthereumCoin
              key={`ethereum-${particle.position.join('-')}`}
              position={particle.position}
              color={particle.color}
            />
          );
        } else {
          return (
            <BlockchainBlock
              key={`block-${particle.position.join('-')}`}
              position={particle.position}
              color={particle.color}
            />
          );
        }
      })}
    </>
  );
}
