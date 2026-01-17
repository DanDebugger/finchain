import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';
import { Float, Text } from '@react-three/drei';

// Blockchain Block (connected blocks)
function BlockchainBlock({ position, color, delay }: { position: [number, number, number]; color: string; delay: number }) {
  const meshRef = useRef<Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8 + delay) * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.2}>
      <group ref={meshRef} position={position}>
        {/* Main block */}
        <mesh>
          <boxGeometry args={[0.4, 0.4, 0.4]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        {/* Blockchain detail lines */}
        <mesh position={[0, 0, 0.21]}>
          <boxGeometry args={[0.35, 0.35, 0.05]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.2}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      </group>
    </Float>
  );
}

// Bitcoin Coin (spinning coin)
function BitcoinCoin({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.02;
      meshRef.current.position.y = position[1] + Math.cos(state.clock.elapsedTime * 0.8 + position[0]) * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.3}>
      <group ref={meshRef} position={position}>
        {/* Bitcoin coin (orange/gold) */}
        <mesh>
          <cylinderGeometry args={[0.5, 0.5, 0.1, 32]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={0.6}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
        {/* Inner detail */}
        <mesh position={[0, 0, 0.06]}>
          <cylinderGeometry args={[0.35, 0.35, 0.02, 32]} />
          <meshStandardMaterial
            color="#d97706"
            emissive="#d97706"
            emissiveIntensity={0.3}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        {/* Bitcoin icon */}
        <Text
          position={[0, 0, 0.07]}
          fontSize={0.25}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.015}
          outlineColor="#000000"
        >
          ₿
        </Text>
      </group>
    </Float>
  );
}

// Ethereum Coin (hexagonal)
function EthereumCoin({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.025;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.9 + position[0]) * 0.3;
    }
  });

  return (
    <Float speed={2.2} rotationIntensity={0.4} floatIntensity={0.3}>
      <group ref={meshRef} position={position}>
        {/* Ethereum coin (blue/purple hexagonal) */}
        <mesh>
          <cylinderGeometry args={[0.5, 0.5, 0.1, 6]} />
          <meshStandardMaterial
            color="#3b82f6"
            emissive="#3b82f6"
            emissiveIntensity={0.6}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
        {/* Inner hexagon */}
        <mesh position={[0, 0, 0.06]}>
          <cylinderGeometry args={[0.35, 0.35, 0.02, 6]} />
          <meshStandardMaterial
            color="#6366f1"
            emissive="#6366f1"
            emissiveIntensity={0.4}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        {/* Ethereum icon */}
        <Text
          position={[0, 0, 0.07]}
          fontSize={0.25}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.015}
          outlineColor="#000000"
        >
          Ξ
        </Text>
      </group>
    </Float>
  );
}

// Connecting chain between blocks
function ChainConnection({ 
  start, 
  end, 
  color 
}: { 
  start: [number, number, number]; 
  end: [number, number, number]; 
  color: string 
}) {
  const midPoint: [number, number, number] = [
    (start[0] + end[0]) / 2,
    (start[1] + end[1]) / 2,
    (start[2] + end[2]) / 2,
  ];
  
  const distance = Math.sqrt(
    Math.pow(end[0] - start[0], 2) +
    Math.pow(end[1] - start[1], 2) +
    Math.pow(end[2] - start[2], 2)
  );
  
  const direction: [number, number, number] = [
    end[0] - start[0],
    end[1] - start[1],
    end[2] - start[2],
  ];
  
  const rotationY = Math.atan2(direction[0], direction[2]);
  const rotationX = -Math.asin(direction[1] / distance);

  return (
    <mesh position={midPoint} rotation={[rotationX, rotationY, 0]}>
      <cylinderGeometry args={[0.03, 0.03, distance, 8]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.6}
        metalness={0.8}
        roughness={0.2}
        transparent
        opacity={0.7}
      />
    </mesh>
  );
}

export function Section3D() {
  // Block positions
  const block1: [number, number, number] = [-1.5, 0, 0];
  const block2: [number, number, number] = [0, 0, 0];
  const block3: [number, number, number] = [1.5, 0, 0];
  const coinPos1: [number, number, number] = [0, 1.2, 0];
  const coinPos2: [number, number, number] = [-0.8, -1, 0.5];
  const coinPos3: [number, number, number] = [0.8, -1, -0.5];

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.6} />
      <pointLight position={[-5, -5, -5]} intensity={0.3} color="#f59e0b" />
      <pointLight position={[5, 5, -5]} intensity={0.3} color="#3b82f6" />
      
      {/* Connected blockchain blocks */}
      <BlockchainBlock position={block1} color="#10b981" delay={0} />
      <BlockchainBlock position={block2} color="#10b981" delay={1} />
      <BlockchainBlock position={block3} color="#10b981" delay={2} />
      
      {/* Connections between blocks (blockchain chain) */}
      <ChainConnection start={block1} end={block2} color="#10b981" />
      <ChainConnection start={block2} end={block3} color="#10b981" />
      
      {/* Bitcoin and Ethereum coins */}
      <BitcoinCoin position={coinPos1} />
      <EthereumCoin position={coinPos2} />
      <BitcoinCoin position={coinPos3} />
      
      {/* Additional connections from coins to blocks */}
      <ChainConnection start={coinPos1} end={block2} color="#f59e0b" />
      <ChainConnection start={coinPos2} end={block1} color="#3b82f6" />
      <ChainConnection start={coinPos3} end={block3} color="#f59e0b" />
    </>
  );
}
