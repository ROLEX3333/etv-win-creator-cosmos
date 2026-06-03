'use client'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useScrollStore } from '@/lib/scrollStore'

/* ---------- Galaxy Particles ---------- */
function Galaxy({ count = 60000 }) {
  const ref = useRef()
  const matRef = useRef()

  const [positions, colors, sizes, seeds] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const seeds = new Float32Array(count)

    const colA = new THREE.Color('#6FE3FF')
    const colB = new THREE.Color('#8B5CF6')
    const colC = new THREE.Color('#FF3DCB')
    const colD = new THREE.Color('#FFB547')

    for (let i = 0; i < count; i++) {
      // Distribute in a spiral galaxy + halo
      const branch = i % 5
      const radius = Math.pow(Math.random(), 0.7) * 28 + 0.5
      const spinAngle = radius * 0.35
      const branchAngle = (branch / 5) * Math.PI * 2
      const randomness = 0.6
      const rx = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * randomness * radius
      const ry = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * randomness * 0.5
      const rz = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * randomness * radius

      positions[i * 3]     = Math.cos(branchAngle + spinAngle) * radius + rx
      positions[i * 3 + 1] = ry * 2.2
      positions[i * 3 + 2] = Math.sin(branchAngle + spinAngle) * radius + rz

      const mix = Math.random()
      const c1 = new THREE.Color().lerpColors(colA, colB, Math.random())
      const c2 = new THREE.Color().lerpColors(colC, colD, Math.random())
      const c = c1.lerp(c2, mix * 0.6)
      colors[i * 3]     = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b

      sizes[i] = Math.random() * 2.4 + 0.2
      seeds[i] = Math.random() * 1000
    }
    return [positions, colors, sizes, seeds]
  }, [count])

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uProgress: { value: 0 },
    uSize: { value: 28.0 },
    uPixelRatio: { value: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio, 2) : 1 },
  }), [])

  useFrame((state, dt) => {
    if (!matRef.current) return
    matRef.current.uniforms.uTime.value += dt
    const p = useScrollStore.getState().progress
    matRef.current.uniforms.uProgress.value += (p - matRef.current.uniforms.uProgress.value) * 0.06
    if (ref.current) {
      ref.current.rotation.y += dt * 0.02
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexColors
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexShader={`
          attribute float aSize;
          attribute float aSeed;
          uniform float uTime;
          uniform float uProgress;
          uniform float uSize;
          uniform float uPixelRatio;
          varying vec3 vColor;
          varying float vAlpha;

          // Hash noise
          float hash(float n) { return fract(sin(n)*43758.5453); }

          void main(){
            vColor = color;
            vec3 p = position;

            // Slow swirl based on time
            float angle = uTime * 0.08 + length(p.xz) * 0.06;
            float c = cos(angle), s = sin(angle);
            p.xz = mat2(c,-s,s,c) * p.xz;

            // Breathing / pulse based on scroll progress
            float pulse = sin(uTime*0.6 + aSeed) * 0.5 + 0.5;
            p *= 1.0 + uProgress * 0.25 * (pulse - 0.5);

            // Section 6 -> collapse to core
            float collapse = smoothstep(0.82, 1.0, uProgress);
            p = mix(p, normalize(p+vec3(0.001))*0.6, collapse);

            // Explosion burst at very end
            float burst = smoothstep(0.93, 1.0, uProgress);
            p += normalize(p+vec3(0.0001)) * burst * 14.0 * (0.5 + hash(aSeed));

            vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mvPosition;
            gl_PointSize = aSize * uSize * uPixelRatio / -mvPosition.z;
            vAlpha = clamp(1.0 - length(p) * 0.025, 0.05, 1.0);
          }
        `}
        fragmentShader={`
          varying vec3 vColor;
          varying float vAlpha;
          void main(){
            vec2 uv = gl_PointCoord - 0.5;
            float d = length(uv);
            float a = smoothstep(0.5, 0.0, d);
            a *= a;
            gl_FragColor = vec4(vColor, a * vAlpha);
            if (gl_FragColor.a < 0.01) discard;
          }
        `}
      />
    </points>
  )
}

/* ---------- Energy Streams (lines) ---------- */
function EnergyStreams() {
  const groupRef = useRef()

  const lines = useMemo(() => {
    const arr = []
    for (let i = 0; i < 26; i++) {
      const points = []
      const radius = 4 + Math.random() * 8
      const yBase = (Math.random() - 0.5) * 6
      const turns = 1 + Math.random() * 2
      const segs = 80
      const phase = Math.random() * Math.PI * 2
      for (let j = 0; j <= segs; j++) {
        const t = j / segs
        const angle = phase + t * Math.PI * 2 * turns
        points.push(new THREE.Vector3(
          Math.cos(angle) * radius * (0.5 + 0.5 * t),
          yBase + Math.sin(t * Math.PI) * 2.5,
          Math.sin(angle) * radius * (0.5 + 0.5 * t),
        ))
      }
      arr.push({ points, color: i % 3 === 0 ? '#6FE3FF' : (i % 3 === 1 ? '#8B5CF6' : '#FF3DCB') })
    }
    return arr
  }, [])

  useFrame((state, dt) => {
    if (groupRef.current) groupRef.current.rotation.y += dt * 0.04
    const p = useScrollStore.getState().progress
    // Show streams strongest during sections 1-2, then hide them so they don't overlap stages
    const visible = THREE.MathUtils.smoothstep(p, 0.05, 0.10) * (1 - THREE.MathUtils.smoothstep(p, 0.15, 0.22))
    if (groupRef.current) groupRef.current.visible = visible > 0.02
    if (groupRef.current) groupRef.current.scale.setScalar(0.6 + visible * 0.8)
  })

  return (
    <group ref={groupRef}>
      {lines.map((ln, i) => {
        const geo = new THREE.BufferGeometry().setFromPoints(ln.points)
        return (
          <line key={i} geometry={geo}>
            <lineBasicMaterial color={ln.color} transparent opacity={0.35} blending={THREE.AdditiveBlending} depthWrite={false} />
          </line>
        )
      })}
    </group>
  )
}

/* ---------- Portal ring ---------- */
function Portal() {
  const ref = useRef()
  const matRef = useRef()

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uProgress: { value: 0 },
  }), [])

  useFrame((state, dt) => {
    if (matRef.current) matRef.current.uniforms.uTime.value += dt
    const p = useScrollStore.getState().progress
    // Portal visible during sections 3-5 (roughly 0.40 - 0.70)
    const v = THREE.MathUtils.smoothstep(p, 0.36, 0.46) * (1 - THREE.MathUtils.smoothstep(p, 0.66, 0.76))
    if (matRef.current) matRef.current.uniforms.uProgress.value = v
    if (ref.current) {
      ref.current.visible = v > 0.02
      ref.current.rotation.z += dt * 0.15
      ref.current.scale.setScalar(2.4 + v * 1.6)
    }
  })

  return (
    <mesh ref={ref} position={[0, 0, -2]}>
      <ringGeometry args={[1.0, 1.05, 256]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
        vertexShader={`
          varying vec2 vUv;
          void main(){
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
          }
        `}
        fragmentShader={`
          varying vec2 vUv;
          uniform float uTime;
          uniform float uProgress;
          void main(){
            float t = uTime;
            float angle = atan(vUv.y-0.5, vUv.x-0.5);
            float wave = 0.5 + 0.5 * sin(angle*12.0 + t*2.0);
            vec3 col = mix(vec3(0.43,0.89,1.0), vec3(0.55,0.36,0.96), wave);
            col = mix(col, vec3(1.0,0.24,0.8), 0.4 * sin(t + angle*4.0));
            float a = uProgress * (0.8 + 0.2 * wave);
            gl_FragColor = vec4(col * 1.6, a);
          }
        `}
      />
    </mesh>
  )
}

/* ---------- Camera Rig ---------- */
function CameraRig() {
  const { camera } = useThree()
  const target = useRef(new THREE.Vector3(0,0,0))

  useFrame((state, dt) => {
    const p = useScrollStore.getState().progress

    // Path: pull back, fly forward, dive into portal, then pull back for final
    // Sample positions along a curve based on p
    const t = p
    const pathX = Math.sin(t * Math.PI * 2) * 6 * (1 - t*0.4)
    const pathY = Math.sin(t * Math.PI * 3) * 2.4
    const pathZ = 28 - t * 38 + Math.sin(t * Math.PI * 4) * 3

    // Final reveal: zoom back out
    const final = THREE.MathUtils.smoothstep(t, 0.9, 1.0)
    const fz = THREE.MathUtils.lerp(pathZ, 22, final)
    const fx = THREE.MathUtils.lerp(pathX, 0, final)
    const fy = THREE.MathUtils.lerp(pathY, 0, final)

    // mouse parallax
    const mx = (state.mouse.x) * 1.2
    const my = (state.mouse.y) * 0.7

    camera.position.x += ((fx + mx) - camera.position.x) * 0.05
    camera.position.y += ((fy + my) - camera.position.y) * 0.05
    camera.position.z += (fz - camera.position.z) * 0.05

    camera.lookAt(target.current)
  })
  return null
}

export default function UniverseCanvas() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 28], fov: 55, near: 0.1, far: 200 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={[ '#03050B' ]} />
        <fog attach="fog" args={[ '#03050B', 14, 60 ]} />
        <Suspense fallback={null}>
          <Galaxy count={60000} />
          <EnergyStreams />
          <Portal />
        </Suspense>
        <CameraRig />
      </Canvas>
    </div>
  )
}
