'use client'
import { useRef, useState, useCallback, useEffect, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  Environment,
  useTexture,
  MeshReflectorMaterial,
  ContactShadows,
  Float,
  Preload,
} from '@react-three/drei'
import * as THREE from 'three'
import { PRODUCTS, Product } from '@/lib/products'
import gsap from 'gsap'

// ─── Furniture Meshes ────────────────────────────────────────────────────────

function SofaMesh({ product, onClick }: { product: Product; onClick: () => void }) {
  const ref = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  document.body.style.cursor = hovered ? 'pointer' : ''

  return (
    <group
      ref={ref}
      position={product.position}
      rotation={product.rotation}
      scale={product.scale}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => { e.stopPropagation(); onClick() }}
    >
      {/* Body */}
      <mesh castShadow receiveShadow position={[0, 0.42, 0]}>
        <boxGeometry args={[2.4, 0.72, 0.95]} />
        <meshStandardMaterial color={product.color} roughness={product.roughness} metalness={product.metalness} />
      </mesh>
      {/* Back */}
      <mesh castShadow position={[0, 0.9, -0.42]}>
        <boxGeometry args={[2.4, 0.6, 0.12]} />
        <meshStandardMaterial color={product.color} roughness={product.roughness} metalness={product.metalness} />
      </mesh>
      {/* Arms */}
      {[-1.14, 1.14].map((x, i) => (
        <mesh castShadow key={i} position={[x, 0.62, -0.05]}>
          <boxGeometry args={[0.12, 0.4, 0.85]} />
          <meshStandardMaterial color={product.color} roughness={product.roughness} metalness={product.metalness} />
        </mesh>
      ))}
      {/* Legs */}
      {[[-1.05, -0.45], [-1.05, 0.45], [1.05, -0.45], [1.05, 0.45]].map(([x, z], i) => (
        <mesh castShadow key={i} position={[x, 0.07, z]}>
          <boxGeometry args={[0.06, 0.14, 0.06]} />
          <meshStandardMaterial color="#1a1008" roughness={0.5} metalness={0.2} />
        </mesh>
      ))}
      {/* Cushions */}
      {[-0.7, 0, 0.7].map((x, i) => (
        <mesh castShadow key={i} position={[x, 0.85, 0.02]}>
          <boxGeometry args={[0.65, 0.38, 0.52]} />
          <meshStandardMaterial color={new THREE.Color(product.color).multiplyScalar(0.9)} roughness={0.95} />
        </mesh>
      ))}
      {hovered && (
        <mesh position={[0, 0.01, 0]}>
          <planeGeometry args={[2.6, 1.1]} />
          <meshBasicMaterial color={0xd4a96a} transparent opacity={0.08} />
        </mesh>
      )}
    </group>
  )
}

function ArmchairMesh({ product, onClick }: { product: Product; onClick: () => void }) {
  const [hovered, setHovered] = useState(false)
  return (
    <group
      position={product.position}
      rotation={product.rotation}
      scale={product.scale}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => { e.stopPropagation(); onClick() }}
    >
      {/* Seat */}
      <mesh castShadow receiveShadow position={[0, 0.38, 0]}>
        <boxGeometry args={[0.88, 0.15, 0.82]} />
        <meshStandardMaterial color={product.color} roughness={product.roughness} />
      </mesh>
      {/* Cushion */}
      <mesh castShadow position={[0, 0.48, 0.02]}>
        <boxGeometry args={[0.84, 0.12, 0.76]} />
        <meshStandardMaterial color={new THREE.Color(product.color).multiplyScalar(1.1).getHex()} roughness={0.92} />
      </mesh>
      {/* Back frame */}
      <mesh castShadow position={[0, 0.72, -0.36]}>
        <boxGeometry args={[0.88, 0.58, 0.1]} />
        <meshStandardMaterial color={product.color} roughness={product.roughness} />
      </mesh>
      {/* Back cushion */}
      <mesh castShadow position={[0, 0.72, -0.3]}>
        <boxGeometry args={[0.78, 0.48, 0.08]} />
        <meshStandardMaterial color={new THREE.Color(product.color).multiplyScalar(1.05).getHex()} roughness={0.92} />
      </mesh>
      {/* Arms */}
      {[-0.42, 0.42].map((x, i) => (
        <group key={i}>
          <mesh castShadow position={[x, 0.56, 0]}>
            <boxGeometry args={[0.1, 0.38, 0.82]} />
            <meshStandardMaterial color="#3a2818" roughness={0.65} />
          </mesh>
          {/* Arm top */}
          <mesh castShadow position={[x, 0.76, 0.04]}>
            <boxGeometry args={[0.1, 0.05, 0.75]} />
            <meshStandardMaterial color="#2e2010" roughness={0.55} />
          </mesh>
        </group>
      ))}
      {/* Legs — blackened steel sled */}
      {[[-0.35, -0.38], [0.35, -0.38], [-0.35, 0.38], [0.35, 0.38]].map(([x, z], i) => (
        <mesh castShadow key={i} position={[x, 0.1, z]}>
          <boxGeometry args={[0.04, 0.2, 0.04]} />
          <meshStandardMaterial color="#111" roughness={0.4} metalness={0.6} />
        </mesh>
      ))}
      {/* Sled runners */}
      {[-0.35, 0.35].map((x, i) => (
        <mesh castShadow key={i} position={[x, 0.02, 0]}>
          <boxGeometry args={[0.04, 0.02, 0.8]} />
          <meshStandardMaterial color="#111" roughness={0.4} metalness={0.6} />
        </mesh>
      ))}
      {hovered && (
        <mesh position={[0, 0.01, 0]}>
          <planeGeometry args={[1.0, 0.9]} />
          <meshBasicMaterial color={0xd4a96a} transparent opacity={0.1} />
        </mesh>
      )}
    </group>
  )
}

function CoffeeTableMesh({ product, small, onClick }: { product: Product; small?: boolean; onClick: () => void }) {
  const [hovered, setHovered] = useState(false)
  const r = small ? 0.48 : 0.68
  const h = small ? 0.32 : 0.38

  return (
    <group
      position={product.position}
      rotation={product.rotation}
      scale={product.scale}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => { e.stopPropagation(); onClick() }}
    >
      {/* Marble top — pill/round shape via cylinder */}
      <mesh castShadow receiveShadow position={[0, h, 0]}>
        <cylinderGeometry args={[r, r, 0.06, 48]} />
        <meshStandardMaterial
          color={product.color}
          roughness={0.2}
          metalness={0.05}
          envMapIntensity={1.2}
        />
      </mesh>
      {/* Timber plinth */}
      <mesh castShadow position={[0, h / 2, 0]}>
        <cylinderGeometry args={[0.12, 0.14, h, 8]} />
        <meshStandardMaterial color="#5c3c1e" roughness={0.7} />
      </mesh>
      {/* Base plate */}
      <mesh castShadow position={[0, 0.04, 0]}>
        <cylinderGeometry args={[r * 0.55, r * 0.55, 0.05, 8]} />
        <meshStandardMaterial color="#4a2e14" roughness={0.75} />
      </mesh>
      {hovered && (
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[r + 0.1, 32]} />
          <meshBasicMaterial color={0xd4a96a} transparent opacity={0.1} />
        </mesh>
      )}
    </group>
  )
}

function ServerMesh({ product, onClick }: { product: Product; onClick: () => void }) {
  const [hovered, setHovered] = useState(false)
  return (
    <group
      position={product.position}
      rotation={product.rotation}
      scale={product.scale}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => { e.stopPropagation(); onClick() }}
    >
      {/* Main body */}
      <mesh castShadow receiveShadow position={[0, 0.42, 0]}>
        <boxGeometry args={[1.6, 0.75, 0.48]} />
        <meshStandardMaterial color={product.color} roughness={product.roughness} metalness={product.metalness} />
      </mesh>
      {/* Top surface */}
      <mesh castShadow position={[0, 0.82, 0]}>
        <boxGeometry args={[1.62, 0.04, 0.5]} />
        <meshStandardMaterial color={new THREE.Color(product.color).multiplyScalar(0.85).getHex()} roughness={product.roughness * 0.5} metalness={0.1} />
      </mesh>
      {/* Door panels */}
      {[-0.42, 0.42].map((x, i) => (
        <mesh key={i} position={[x, 0.42, 0.245]}>
          <boxGeometry args={[0.72, 0.65, 0.02]} />
          <meshStandardMaterial color={new THREE.Color(product.color).multiplyScalar(1.05).getHex()} roughness={product.roughness} metalness={product.metalness} />
        </mesh>
      ))}
      {/* Brass handles */}
      {[-0.42, 0.42].map((x, i) => (
        <mesh key={i} position={[x, 0.42, 0.265]}>
          <boxGeometry args={[0.18, 0.018, 0.018]} />
          <meshStandardMaterial color="#c8a030" roughness={0.25} metalness={0.9} />
        </mesh>
      ))}
      {/* Legs */}
      {[[-0.72, -0.2], [-0.72, 0.2], [0.72, -0.2], [0.72, 0.2]].map(([x, z], i) => (
        <mesh castShadow key={i} position={[x, 0.06, z]}>
          <cylinderGeometry args={[0.018, 0.018, 0.12, 8]} />
          <meshStandardMaterial color="#c8a030" roughness={0.2} metalness={0.9} />
        </mesh>
      ))}
      {hovered && (
        <mesh position={[0, 0.01, 0]}>
          <planeGeometry args={[1.7, 0.55]} />
          <meshBasicMaterial color={0xd4a96a} transparent opacity={0.1} />
        </mesh>
      )}
    </group>
  )
}

function SideTableMesh({ product, onClick }: { product: Product; onClick: () => void }) {
  const [hovered, setHovered] = useState(false)
  return (
    <group
      position={product.position}
      rotation={product.rotation}
      scale={product.scale}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => { e.stopPropagation(); onClick() }}
    >
      {product.type === 'nest-table' ? (
        <>
          {/* Larger table */}
          <mesh castShadow position={[0.18, 0.52, 0]}>
            <cylinderGeometry args={[0.28, 0.28, 0.03, 32]} />
            <meshStandardMaterial color={product.color} roughness={product.roughness} metalness={product.metalness} />
          </mesh>
          <mesh castShadow position={[0.18, 0.26, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.52, 8]} />
            <meshStandardMaterial color={product.color} roughness={product.roughness} metalness={product.metalness} />
          </mesh>
          <mesh castShadow position={[0.18, 0.01, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.02, 16]} />
            <meshStandardMaterial color={product.color} roughness={product.roughness} metalness={product.metalness} />
          </mesh>
          {/* Smaller nested table */}
          <mesh castShadow position={[-0.2, 0.4, 0.05]}>
            <cylinderGeometry args={[0.2, 0.2, 0.03, 32]} />
            <meshStandardMaterial color={product.color} roughness={product.roughness} metalness={product.metalness} />
          </mesh>
          <mesh castShadow position={[-0.2, 0.2, 0.05]}>
            <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
            <meshStandardMaterial color={product.color} roughness={product.roughness} metalness={product.metalness} />
          </mesh>
        </>
      ) : (
        <>
          {/* Simple round side table */}
          <mesh castShadow position={[0, 0.58, 0]}>
            <cylinderGeometry args={[0.26, 0.26, 0.03, 32]} />
            <meshStandardMaterial color={product.color} roughness={product.roughness} metalness={product.metalness} />
          </mesh>
          <mesh castShadow position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 0.58, 8]} />
            <meshStandardMaterial color={product.color} roughness={product.roughness} metalness={product.metalness} />
          </mesh>
          <mesh castShadow position={[0, 0.01, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 0.02, 16]} />
            <meshStandardMaterial color={product.color} roughness={product.roughness} metalness={product.metalness} />
          </mesh>
        </>
      )}
      {hovered && (
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.35, 32]} />
          <meshBasicMaterial color={0xd4a96a} transparent opacity={0.12} />
        </mesh>
      )}
    </group>
  )
}

function DiningChairMesh({ product, onClick }: { product: Product; onClick: () => void }) {
  const [hovered, setHovered] = useState(false)
  return (
    <group
      position={product.position}
      rotation={product.rotation}
      scale={product.scale}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => { e.stopPropagation(); onClick() }}
    >
      {/* Seat — woven */}
      <mesh castShadow receiveShadow position={[0, 0.45, 0]}>
        <boxGeometry args={[0.46, 0.04, 0.44]} />
        <meshStandardMaterial color="#b8956a" roughness={0.95} />
      </mesh>
      {/* Back rails */}
      {[0, 0.12, 0.24].map((y, i) => (
        <mesh castShadow key={i} position={[0, 0.62 + y * 1.5, -0.2]}>
          <boxGeometry args={[0.38, 0.028, 0.028]} />
          <meshStandardMaterial color={product.color} roughness={0.65} />
        </mesh>
      ))}
      {/* Back posts */}
      {[-0.18, 0.18].map((x, i) => (
        <mesh castShadow key={i} position={[x, 0.72, -0.2]}>
          <boxGeometry args={[0.03, 0.54, 0.03]} />
          <meshStandardMaterial color={product.color} roughness={0.65} />
        </mesh>
      ))}
      {/* Legs */}
      {[[-0.2, -0.18], [-0.2, 0.18], [0.2, -0.18], [0.2, 0.18]].map(([x, z], i) => (
        <mesh castShadow key={i} position={[x, 0.22, z]}>
          <boxGeometry args={[0.03, 0.44, 0.03]} />
          <meshStandardMaterial color={product.color} roughness={0.65} />
        </mesh>
      ))}
      {hovered && (
        <mesh position={[0, 0.01, 0]}>
          <planeGeometry args={[0.55, 0.55]} />
          <meshBasicMaterial color={0xd4a96a} transparent opacity={0.1} />
        </mesh>
      )}
    </group>
  )
}

// ─── Room ────────────────────────────────────────────────────────────────────

function OakFloor() {
  return (
    <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[14, 12]} />
      <meshStandardMaterial
        color="#c8a06e"
        roughness={0.55}
        metalness={0.0}
        envMapIntensity={0.4}
      />
    </mesh>
  )
}

function Room() {
  const terracotta = '#b8705a'
  const wallMat = <meshStandardMaterial color={terracotta} roughness={0.88} metalness={0.0} />
  const ceilMat = <meshStandardMaterial color="#c07060" roughness={0.92} />

  return (
    <group>
      {/* Ceiling */}
      <mesh receiveShadow position={[0, 3.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[14, 12]} />
        {ceilMat}
      </mesh>

      {/* Back wall */}
      <mesh castShadow receiveShadow position={[0, 1.6, -6]}>
        <boxGeometry args={[14, 3.2, 0.12]} />
        {wallMat}
      </mesh>

      {/* Front wall (behind camera start) */}
      <mesh receiveShadow position={[0, 1.6, 6]}>
        <boxGeometry args={[14, 3.2, 0.12]} />
        {wallMat}
      </mesh>

      {/* Left wall */}
      <mesh castShadow receiveShadow position={[-7, 1.6, 0]}>
        <boxGeometry args={[0.12, 3.2, 12]} />
        {wallMat}
      </mesh>

      {/* Right wall */}
      <mesh castShadow receiveShadow position={[7, 1.6, 0]}>
        <boxGeometry args={[0.12, 3.2, 12]} />
        {wallMat}
      </mesh>

      {/* ── Arch opening to second room (left side) ── */}
      {/* Left of arch */}
      <mesh castShadow receiveShadow position={[-5.5, 1.6, 0.6]}>
        <boxGeometry args={[2.0, 3.2, 0.25]} />
        {wallMat}
      </mesh>
      {/* Right of arch */}
      <mesh castShadow receiveShadow position={[-2.2, 1.6, 0.6]}>
        <boxGeometry args={[1.2, 3.2, 0.25]} />
        {wallMat}
      </mesh>
      {/* Above arch — lintel */}
      <mesh castShadow receiveShadow position={[-3.85, 2.7, 0.6]}>
        <boxGeometry args={[2.8, 0.5, 0.25]} />
        {wallMat}
      </mesh>
      {/* Arch soffit — curved top */}
      <mesh castShadow position={[-3.85, 2.45, 0.62]}>
        <torusGeometry args={[1.1, 0.12, 8, 24, Math.PI]} />
        <meshStandardMaterial color={terracotta} roughness={0.88} />
      </mesh>

      {/* ── Second room (visible through arch) ── */}
      <SecondRoom />

      {/* ── Art on wall ── */}
      <ArtPiece />

      {/* ── Floor lamp ── */}
      <FloorLamp />

      {/* ── Decorative plant ── */}
      <Plant position={[5.2, 0, -3.2]} />

      {/* ── Rug ── */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[-0.5, 0.005, -0.2]}>
        <planeGeometry args={[3.5, 2.8]} />
        <meshStandardMaterial color="#8a7060" roughness={0.98} />
      </mesh>
    </group>
  )
}

function SecondRoom() {
  const wallColor = '#a06850'
  return (
    <group position={[-3.85, 0, -3.2]}>
      {/* Back */}
      <mesh receiveShadow position={[0, 1.6, -2.8]}>
        <boxGeometry args={[6, 3.2, 0.12]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>
      {/* Left */}
      <mesh receiveShadow position={[-3, 1.6, 0]}>
        <boxGeometry args={[0.12, 3.2, 5.6]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>
      {/* Right */}
      <mesh receiveShadow position={[3, 1.6, 0]}>
        <boxGeometry args={[0.12, 3.2, 5.6]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>
      {/* Sofa in second room */}
      <mesh castShadow position={[0, 0.4, -2]}>
        <boxGeometry args={[2.0, 0.6, 0.85]} />
        <meshStandardMaterial color="#e8ddd0" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0, 0.82, -2.38]}>
        <boxGeometry args={[2.0, 0.5, 0.1]} />
        <meshStandardMaterial color="#e0d5c5" roughness={0.9} />
      </mesh>
      {/* Cushions */}
      {[-0.6, 0, 0.6].map((x, i) => (
        <mesh castShadow key={i} position={[x, 0.75, -1.9]}>
          <boxGeometry args={[0.5, 0.3, 0.44]} />
          <meshStandardMaterial color={i === 1 ? '#8a9a6a' : '#b09878'} roughness={0.92} />
        </mesh>
      ))}
      {/* Plant in second room */}
      <Plant position={[-2.0, 0, -2.4]} small />
    </group>
  )
}

function ArtPiece() {
  return (
    <group position={[3.8, 2.1, -5.9]}>
      {/* Frame */}
      <mesh castShadow>
        <boxGeometry args={[1.15, 0.95, 0.04]} />
        <meshStandardMaterial color="#e8e0d5" roughness={0.6} />
      </mesh>
      {/* Canvas — abstract dark */}
      <mesh position={[0, 0, 0.025]}>
        <boxGeometry args={[1.05, 0.85, 0.01]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.9} />
      </mesh>
      {/* Abstract lines */}
      {Array.from({ length: 18 }).map((_, i) => (
        <mesh key={i} position={[
          (Math.random() - 0.5) * 0.9,
          (Math.random() - 0.5) * 0.7,
          0.032
        ]} rotation={[0, 0, (Math.random() - 0.5) * Math.PI]}>
          <boxGeometry args={[0.35 + Math.random() * 0.45, 0.008, 0.005]} />
          <meshStandardMaterial color="#e8e0d0" roughness={0.8} />
        </mesh>
      ))}
    </group>
  )
}

function FloorLamp() {
  return (
    <group position={[-6.2, 0, -1.5]}>
      {/* Pole */}
      <mesh castShadow position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 1.8, 8]} />
        <meshStandardMaterial color="#111" roughness={0.4} metalness={0.7} />
      </mesh>
      {/* Arm */}
      <mesh castShadow position={[0.25, 1.72, 0]} rotation={[0, 0, -Math.PI / 6]}>
        <cylinderGeometry args={[0.012, 0.012, 0.5, 8]} />
        <meshStandardMaterial color="#111" roughness={0.4} metalness={0.7} />
      </mesh>
      {/* Shade */}
      <mesh castShadow position={[0.42, 1.82, 0]}>
        <cylinderGeometry args={[0.04, 0.08, 0.12, 12, 1, true]} />
        <meshStandardMaterial color="#111" roughness={0.3} metalness={0.6} side={THREE.DoubleSide} />
      </mesh>
      {/* Light source */}
      <pointLight position={[0.42, 1.72, 0]} intensity={1.2} color="#ffcc88" distance={4} decay={2} castShadow />
    </group>
  )
}

function Plant({ position, small }: { position: [number, number, number]; small?: boolean }) {
  const s = small ? 0.6 : 1
  return (
    <group position={position} scale={[s, s, s]}>
      {/* Basket */}
      <mesh castShadow position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.22, 0.18, 0.42, 12]} />
        <meshStandardMaterial color="#c8a87a" roughness={0.95} />
      </mesh>
      {/* Soil */}
      <mesh position={[0, 0.44, 0]}>
        <cylinderGeometry args={[0.21, 0.21, 0.04, 12]} />
        <meshStandardMaterial color="#3a2810" roughness={1} />
      </mesh>
      {/* Leaves */}
      {[0, 60, 120, 180, 240, 300].map((deg, i) => {
        const angle = (deg * Math.PI) / 180
        return (
          <mesh key={i} castShadow
            position={[Math.sin(angle) * 0.15, 0.55 + i * 0.08, Math.cos(angle) * 0.15]}
            rotation={[Math.PI / 2 - 0.4, angle, 0]}
          >
            <planeGeometry args={[0.22, 0.55]} />
            <meshStandardMaterial color="#2d6040" roughness={0.8} side={THREE.DoubleSide} />
          </mesh>
        )
      })}
    </group>
  )
}

// ─── Scene Lighting ───────────────────────────────────────────────────────────

function Lighting() {
  return (
    <>
      <ambientLight intensity={0.35} color="#f5e5d0" />
      {/* Main warm directional — simulates window from right */}
      <directionalLight
        position={[6, 5, 2]}
        intensity={2.2}
        color="#ffddaa"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={30}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        shadow-bias={-0.001}
      />
      {/* Fill from left — cooler */}
      <directionalLight position={[-5, 3, 1]} intensity={0.5} color="#c0d8f0" />
      {/* Ceiling bounce */}
      <pointLight position={[0, 3.0, -1]} intensity={0.8} color="#f0dcc0" distance={12} decay={2} />
      {/* Second room ambient */}
      <pointLight position={[-4, 2, -5]} intensity={0.9} color="#d4b898" distance={8} decay={2} />
    </>
  )
}

// ─── Camera Controller ────────────────────────────────────────────────────────

function CameraController({
  targetRef,
}: {
  targetRef: React.MutableRefObject<THREE.Vector3>
}) {
  const { camera } = useThree()
  const look = useRef(new THREE.Vector3(0, 1.1, 0))
  const yaw = useRef(0)
  const pitch = useRef(-0.08)
  const dragging = useRef(false)
  const last = useRef({ x: 0, y: 0 })

  useEffect(() => {
    camera.position.set(0, 1.55, 4.5)
    if ('fov' in camera) {
      (camera as THREE.PerspectiveCamera).fov = 70
      camera.updateProjectionMatrix()
    }
  }, [camera])

  useEffect(() => {
    const onDown = (e: MouseEvent | TouchEvent) => {
      dragging.current = true
      const x = 'touches' in e ? e.touches[0].clientX : e.clientX
      const y = 'touches' in e ? e.touches[0].clientY : e.clientY
      last.current = { x, y }
    }
    const onUp = () => { dragging.current = false }
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!dragging.current) return
      const x = 'touches' in e ? e.touches[0].clientX : e.clientX
      const y = 'touches' in e ? e.touches[0].clientY : e.clientY
      const dx = x - last.current.x
      const dy = y - last.current.y
      yaw.current -= dx * 0.003
      pitch.current = Math.max(-0.4, Math.min(0.3, pitch.current - dy * 0.003))
      last.current = { x, y }
    }

    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('touchstart', onDown)
    window.addEventListener('touchend', onUp)
    window.addEventListener('touchmove', onMove)
    return () => {
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('touchstart', onDown)
      window.removeEventListener('touchend', onUp)
      window.removeEventListener('touchmove', onMove)
    }
  }, [])

  useFrame((_, delta) => {
    // Smooth move toward target
    camera.position.lerp(targetRef.current, delta * 2.5)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 1.55, delta * 3)

    // Look direction
    const dir = new THREE.Vector3(
      Math.sin(yaw.current) * Math.cos(pitch.current),
      Math.sin(pitch.current),
      -Math.cos(yaw.current) * Math.cos(pitch.current)
    )
    look.current.lerp(camera.position.clone().add(dir), delta * 8)
    camera.lookAt(look.current)
  })

  return null
}

// ─── Click-to-move floor plane ────────────────────────────────────────────────

function FloorClickPlane({
  onMove,
}: {
  onMove: (pt: THREE.Vector3) => void
}) {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0.001, 0]}
      onClick={(e) => {
        e.stopPropagation()
        onMove(e.point)
      }}
    >
      <planeGeometry args={[14, 12]} />
      <meshBasicMaterial visible={false} />
    </mesh>
  )
}

// ─── Main Scene ───────────────────────────────────────────────────────────────

export default function ShowroomScene({
  onSelect,
  onDeselect,
}: {
  onSelect: (p: Product) => void
  onDeselect: () => void
}) {
  const targetPos = useRef(new THREE.Vector3(0, 1.55, 4.5))

  const handleMove = useCallback((pt: THREE.Vector3) => {
    // Clamp within room bounds
    const x = Math.max(-6.2, Math.min(6.2, pt.x))
    const z = Math.max(-5.5, Math.min(5.5, pt.z))
    targetPos.current.set(x, 1.55, z)
  }, [])

  const renderProduct = (p: Product) => {
    const key = p.id
    const props = { product: p, onClick: () => onSelect(p) }
    switch (p.type) {
      case 'sofa': return <SofaMesh key={key} {...props} />
      case 'armchair': return <ArmchairMesh key={key} {...props} />
      case 'coffee-table': return <CoffeeTableMesh key={key} {...props} small={p.id.includes('small')} />
      case 'server': return <ServerMesh key={key} {...props} />
      case 'side-table':
      case 'nest-table': return <SideTableMesh key={key} {...props} />
      case 'dining-chair': return <DiningChairMesh key={key} {...props} />
      default: return null
    }
  }

  return (
    <Canvas
      id="canvas-container"
      shadows
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}
      camera={{ fov: 70, near: 0.1, far: 60 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onDeselect()
      }}
    >
      <Suspense fallback={null}>
        <Lighting />
        <OakFloor />
        <Room />
        <FloorClickPlane onMove={handleMove} />
        {PRODUCTS.map(renderProduct)}
        <ContactShadows
          position={[0, 0.002, 0]}
          opacity={0.55}
          scale={18}
          blur={2.5}
          far={1.5}
          color="#3a1800"
        />
        <Environment preset="apartment" />
        <CameraController targetRef={targetPos} />
        <Preload all />
      </Suspense>
    </Canvas>
  )
}
