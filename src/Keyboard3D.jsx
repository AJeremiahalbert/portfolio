import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { RoundedBox, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import { skills } from './data.js'

const COLS = 5
const STEP = 1.18 // distance between key centres
const KEY_TOP = 0.25

// Draws an SVG logo onto a canvas and turns it into a texture.
// Mono logos are recoloured to `ink` so they stay visible on dark keys.
function useLogoTextures(dark) {
  const textures = useMemo(() => skills.map(s => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 256
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    const img = new Image()
    img.onload = () => {
      const ctx = canvas.getContext('2d')
      ctx.clearRect(0, 0, 256, 256)
      ctx.drawImage(img, 28, 28, 200, 200)
      if (s.mono) {
        ctx.globalCompositeOperation = 'source-in'
        ctx.fillStyle = dark ? '#f4f4f5' : '#18181b'
        ctx.fillRect(0, 0, 256, 256)
      }
      tex.needsUpdate = true
    }
    img.src = s.logo
    return tex
  }), [dark])
  useEffect(() => () => textures.forEach(t => t.dispose()), [textures])
  return textures
}

function Key({ index, texture, selected, hovered, onHover, onSelect, colors }) {
  const group = useRef()
  const mat = useRef()
  const col = index % COLS
  const row = Math.floor(index / COLS)
  const x = (col - (COLS - 1) / 2) * STEP
  const z = (row - 1) * STEP

  useFrame((_, dt) => {
    const target = selected ? -0.16 : hovered ? -0.07 : 0
    const k = 1 - Math.exp(-dt * 18)
    group.current.position.y += (target - group.current.position.y) * k
    const glow = selected ? 0.35 : hovered ? 0.12 : 0
    mat.current.emissiveIntensity += (glow - mat.current.emissiveIntensity) * k
  })

  return (
    <group ref={group} position={[x, 0, z]}>
      <RoundedBox
        args={[1, 0.5, 1]}
        radius={0.13}
        smoothness={4}
        castShadow
        onPointerOver={e => { e.stopPropagation(); onHover(index) }}
        onPointerOut={() => onHover(null)}
        onClick={e => { e.stopPropagation(); onSelect(index) }}
      >
        <meshStandardMaterial ref={mat} color={colors.key} roughness={0.55} metalness={0.05} emissive={colors.accent} emissiveIntensity={0} />
      </RoundedBox>
      <mesh position={[0, KEY_TOP + 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.64, 0.64]} />
        <meshBasicMaterial map={texture} transparent toneMapped={false} />
      </mesh>
    </group>
  )
}

// Moves the camera gently with the pointer, so the keyboard feels three-dimensional.
function CameraRig({ still }) {
  const { camera, pointer, size } = useThree()
  useFrame((_, dt) => {
    // Pull the camera back on narrow screens so the whole board stays in view.
    const fit = Math.max(1, 1.17 / (size.width / size.height))
    const k = 1 - Math.exp(-dt * 3)
    const tx = still ? 0 : pointer.x * 1.1
    const ty = 6.4 * fit + (still ? 0 : pointer.y * 0.6)
    const tz = 6.2 * fit
    camera.position.x += (tx - camera.position.x) * k
    camera.position.y += (ty - camera.position.y) * k
    camera.position.z += (tz - camera.position.z) * k
    camera.lookAt(0, -0.2, 0.2)
  })
  return null
}

function Board({ selected, onSelect, dark, still }) {
  const [hovered, setHovered] = useState(null)
  const textures = useLogoTextures(dark)
  const colors = dark
    ? { key: '#2b2b31', base: '#141417', accent: '#60a5fa' }
    : { key: '#ffffff', base: '#d9d9e0', accent: '#2563eb' }
  const rows = Math.ceil(skills.length / COLS)

  useEffect(() => {
    document.body.style.cursor = hovered === null ? '' : 'pointer'
    return () => { document.body.style.cursor = '' }
  }, [hovered])

  return (
    <group rotation={[0, -0.18, 0]}>
      <RoundedBox args={[COLS * STEP + 0.45, 0.42, rows * STEP + 0.45]} radius={0.2} smoothness={4} position={[0, -0.36, 0]} receiveShadow>
        <meshStandardMaterial color={colors.base} roughness={0.7} />
      </RoundedBox>
      {skills.map((s, i) => (
        <Key key={s.name} index={i} texture={textures[i]} selected={selected === i} hovered={hovered === i}
          onHover={setHovered} onSelect={onSelect} colors={colors} />
      ))}
    </group>
  )
}

export default function Keyboard3D({ selected, onSelect, dark, still }) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 6.4, 6.2], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
      style={{ touchAction: 'pan-y' }}
      aria-hidden="true"
    >
      <ambientLight intensity={dark ? 0.55 : 0.85} />
      <directionalLight position={[4, 9, 5]} intensity={dark ? 1.4 : 1.7} castShadow
        shadow-mapSize={[1024, 1024]} shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5} />
      <directionalLight position={[-5, 4, -3]} intensity={0.35} color={dark ? '#93c5fd' : '#ffffff'} />
      <Board selected={selected} onSelect={onSelect} dark={dark} still={still} />
      <ContactShadows position={[0, -0.58, 0]} opacity={dark ? 0.6 : 0.35} scale={12} blur={2.6} far={2} />
      <CameraRig still={still} />
    </Canvas>
  )
}
