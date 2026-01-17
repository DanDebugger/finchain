import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh, Group } from 'three';
import { Float, OrbitControls, Text } from '@react-three/drei';

// Bitcoin Block (orange/gold cube representing blockchain blocks)
function BitcoinBlock({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.008;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group ref={meshRef} position={position}>
        {/* Main Bitcoin block */}
        <mesh>
          <boxGeometry args={[0.8, 0.8, 0.8]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={0.6}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
        {/* Inner detail lines (blockchain pattern) */}
        <mesh position={[0, 0, 0.41]}>
          <boxGeometry args={[0.7, 0.7, 0.05]} />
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
          position={[0, 0, 0.43]}
          fontSize={0.4}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#000000"
        >
          ₿
        </Text>
      </group>
    </Float>
  );
}

// Ethereum Coin (blue/purple hexagonal cylinder)
function EthereumCoin({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.015;
      meshRef.current.position.y = position[1] + Math.cos(state.clock.elapsedTime + position[0]) * 0.25;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.4}>
      <group ref={meshRef} position={position}>
        {/* Ethereum coin (hexagonal) */}
        <mesh>
          <cylinderGeometry args={[0.7, 0.7, 0.15, 6]} />
          <meshStandardMaterial
            color="#3b82f6"
            emissive="#3b82f6"
            emissiveIntensity={0.6}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
        {/* Inner hexagon detail */}
        <mesh position={[0, 0, 0.08]}>
          <cylinderGeometry args={[0.5, 0.5, 0.03, 6]} />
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
          position={[0, 0, 0.1]}
          fontSize={0.35}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#000000"
        >
          Ξ
        </Text>
      </group>
    </Float>
  );
}

// Connected Chain Link (represents blockchain connections)
function ChainLink({ position, rotation, color }: { position: [number, number, number]; rotation: [number, number, number]; color: string }) {
  const meshRef = useRef<Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.005;
      meshRef.current.rotation.y += 0.008;
      meshRef.current.rotation.z += 0.003;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.2}>
      <mesh ref={meshRef} position={position} rotation={rotation}>
        <torusGeometry args={[0.3, 0.08, 16, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          metalness={0.8}
          roughness={0.2}
          transparent
          opacity={0.7}
        />
      </mesh>
    </Float>
  );
}

// Connecting line between blocks (blockchain connection)
function BlockchainConnection({ 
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
      <cylinderGeometry args={[0.02, 0.02, distance, 8]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        metalness={0.7}
        roughness={0.3}
        transparent
        opacity={0.6}
      />
    </mesh>
  );
}

export function Hero3D() {
  const bitcoinPos1: [number, number, number] = [-2, 1, 0];
  const ethereumPos1: [number, number, number] = [2, -1, 0];
  const bitcoinPos2: [number, number, number] = [-1, -1.5, 1];
  const ethereumPos2: [number, number, number] = [1.5, 1.5, -0.5];

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#f59e0b" />
      <pointLight position={[10, 10, -5]} intensity={0.5} color="#3b82f6" />
      
      {/* Bitcoin blocks */}
      <BitcoinBlock position={bitcoinPos1} />
      <BitcoinBlock position={bitcoinPos2} />
      
      {/* Ethereum coins */}
      <EthereumCoin position={ethereumPos1} />
      <EthereumCoin position={ethereumPos2} />
      
      {/* Chain links representing connections */}
      <ChainLink position={[0, 0, -0.5]} rotation={[0, 0, 0]} color="#10b981" />
      <ChainLink position={[-0.5, -0.5, 0.5]} rotation={[Math.PI / 4, Math.PI / 4, 0]} color="#10b981" />
      
      {/* Blockchain connections */}
      <BlockchainConnection start={bitcoinPos1} end={ethereumPos1} color="#10b981" />
      <BlockchainConnection start={bitcoinPos2} end={ethereumPos2} color="#10b981" />
      <BlockchainConnection start={bitcoinPos1} end={bitcoinPos2} color="#f59e0b" />
      <BlockchainConnection start={ethereumPos1} end={ethereumPos2} color="#3b82f6" />
      
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.5}
      />
    </>
  );
}
