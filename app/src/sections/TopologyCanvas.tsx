import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const TRAIL_COUNT = 3
const TRAIL_LENGTH = 30

const vertexShader = `
uniform float time;
varying float vAlpha;

attribute float vertexIndex;
attribute float trailLength;
attribute float lineIndex;

void main() {
  float idx = mod(lineIndex, 3.0);
  float fadeOut = 1.0 - (idx / 3.0);
  float headTailFade = vertexIndex / trailLength;
  headTailFade *= headTailFade;
  float alpha = fadeOut * headTailFade;
  alpha = clamp(alpha, 0.3, 0.7);
  vAlpha = alpha;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const fragmentShader = `
uniform float time;
uniform vec2 resolution;
varying float vAlpha;

const vec3 lineColor = vec3(1.0, 0.5, 0.1);

void main() {
  float normalizedAlpha = vAlpha / 0.7;
  normalizedAlpha *= (0.7 + 0.3 * sin(time * 0.001));
  vec3 finalColor = lineColor * normalizedAlpha;
  float vignette = 1.0 - (gl_FragCoord.y / resolution.y);
  vignette *= vignette;
  finalColor *= vignette;
  gl_FragColor = vec4(finalColor, 1.0);
}
`

function mod289Vec3(x: THREE.Vector3): THREE.Vector3 {
  return x.sub(
    new THREE.Vector3(
      Math.floor(x.x * (1.0 / 289.0)) * 289.0,
      Math.floor(x.y * (1.0 / 289.0)) * 289.0,
      Math.floor(x.z * (1.0 / 289.0)) * 289.0
    )
  )
}

export default function TopologyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 })
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      75,
      container.offsetWidth / container.offsetHeight,
      0.1,
      1000
    )
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(container.offsetWidth, container.offsetHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    container.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Build buffers
    const totalPoints = TRAIL_COUNT * TRAIL_LENGTH
    const positions = new Float32Array(totalPoints * 3)
    const lineIndices = new Float32Array(totalPoints)
    const vertexIndices = new Float32Array(totalPoints)
    const trailLengths = new Float32Array(totalPoints)

    for (let i = 0; i < totalPoints; i++) {
      lineIndices[i] = i % 3
      vertexIndices[i] = i % TRAIL_LENGTH
      trailLengths[i] = TRAIL_LENGTH
      positions[i * 3] = 0
      positions[i * 3 + 1] = 0
      positions[i * 3 + 2] = 0
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('lineIndex', new THREE.BufferAttribute(lineIndices, 1))
    geometry.setAttribute('vertexIndex', new THREE.BufferAttribute(vertexIndices, 1))
    geometry.setAttribute('trailLength', new THREE.BufferAttribute(trailLengths, 1))

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        time: { value: 0 },
        resolution: {
          value: new THREE.Vector2(container.offsetWidth, container.offsetHeight),
        },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })

    const lines: THREE.Line[] = []
    for (let t = 0; t < TRAIL_COUNT; t++) {
      const lineGeo = new THREE.BufferGeometry()
      const linePos = new Float32Array(TRAIL_LENGTH * 3)
      for (let i = 0; i < TRAIL_LENGTH; i++) {
        const idx = t * TRAIL_LENGTH + i
        linePos[i * 3] = positions[idx * 3]
        linePos[i * 3 + 1] = positions[idx * 3 + 1]
        linePos[i * 3 + 2] = positions[idx * 3 + 2]
      }
      lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3))
      lineGeo.setAttribute(
        'lineIndex',
        new THREE.BufferAttribute(
          new Float32Array(Array(TRAIL_LENGTH).fill(0).map((_, i) => lineIndices[t * TRAIL_LENGTH + i])),
          1
        )
      )
      lineGeo.setAttribute(
        'vertexIndex',
        new THREE.BufferAttribute(
          new Float32Array(Array(TRAIL_LENGTH).fill(0).map((_, i) => vertexIndices[t * TRAIL_LENGTH + i])),
          1
        )
      )
      lineGeo.setAttribute(
        'trailLength',
        new THREE.BufferAttribute(
          new Float32Array(Array(TRAIL_LENGTH).fill(0).map((_, i) => trailLengths[t * TRAIL_LENGTH + i])),
          1
        )
      )
      const lineMat = material.clone()
      lineMat.uniforms = {
        time: material.uniforms.time,
        resolution: material.uniforms.resolution,
      }
      const line = new THREE.Line(lineGeo, lineMat)
      scene.add(line)
      lines.push(line)
    }

    // Trail point history
    const trailHistory: THREE.Vector3[][] = []
    for (let t = 0; t < TRAIL_COUNT; t++) {
      trailHistory.push([])
      for (let i = 0; i < TRAIL_LENGTH; i++) {
        trailHistory[t].push(new THREE.Vector3(0, 0, 0))
      }
    }

    let time = 0
    const clock = new THREE.Clock()

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.targetY = -(e.clientY / window.innerHeight) * 2 + 1
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current.targetX = (e.touches[0].clientX / window.innerWidth) * 2 - 1
        mouseRef.current.targetY = -(e.touches[0].clientY / window.innerHeight) * 2 + 1
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('touchmove', handleTouchMove, { passive: true })

    const animate = () => {
      clock.getDelta()
      time = performance.now()

      material.uniforms.time.value = time

      // Smooth mouse lerp
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05

      // Update trail points using mod289 spatial folding
      for (let t = 0; t < TRAIL_COUNT; t++) {
        const offset = t * 0.8
        const mx = mouseRef.current.x * 3 + Math.sin(time * 0.001 + offset) * 0.5
        const my = mouseRef.current.y * 3 + Math.cos(time * 0.001 + offset * 0.7) * 0.5
        const mz = Math.sin(time * 0.002 + t) * 0.3

        const point = new THREE.Vector3(mx, my, mz)
        const folded = mod289Vec3(point.clone().multiplyScalar(50)).multiplyScalar(1 / 50)

        // Shift history
        for (let i = TRAIL_LENGTH - 1; i > 0; i--) {
          trailHistory[t][i].copy(trailHistory[t][i - 1])
        }
        trailHistory[t][0].copy(folded)

        // Update line geometry
        const lineGeo = lines[t].geometry
        const posAttr = lineGeo.attributes.position as THREE.BufferAttribute
        for (let i = 0; i < TRAIL_LENGTH; i++) {
          posAttr.setXYZ(i, trailHistory[t][i].x, trailHistory[t][i].y, trailHistory[t][i].z)
        }
        posAttr.needsUpdate = true
      }

      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      if (!container) return
      const w = container.offsetWidth
      const h = container.offsetHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      material.uniforms.resolution.value.set(w, h)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      geometry.dispose()
      material.dispose()
      lines.forEach((l) => {
        l.geometry.dispose()
        ;(l.material as THREE.ShaderMaterial).dispose()
      })
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <section
      id="topology"
      className="relative w-full"
      style={{ height: '100vh', background: '#0a1a12' }}
    >
      {/* Three.js Canvas Container */}
      <div
        ref={containerRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
        }}
      />

      {/* Overlay Text Labels */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{ padding: '4rem 2rem' }}
      >
        <div className="relative w-full h-full max-w-[1440px] mx-auto">
          {/* Top-left label */}
          <div
            className="absolute top-0 left-0"
            style={{ textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}
          >
            <p className="text-xs uppercase tracking-widest text-white/50 mb-2">
              AI AUTO STRUCTURE
            </p>
            <p className="text-xl md:text-2xl text-white font-light">
              语音胶囊
            </p>
            <p className="text-white/40 text-sm mt-1">↓</p>
            <p className="text-lg md:text-xl text-white font-light mt-1">
              语义节点
            </p>
            <p className="text-white/40 text-sm mt-1">↓</p>
            <p className="text-lg md:text-xl text-white font-light mt-1">
              空间拓扑
            </p>
          </div>

          {/* Bottom-right interaction hint */}
          <div
            className="absolute bottom-0 right-0 flex items-center gap-2"
            style={{ textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}
          >
            <span
              className="inline-block w-2 h-2 rounded-full bg-[#ffb84d]"
              style={{
                animation: 'pulse 2s ease-in-out infinite',
              }}
            />
            <p className="text-sm text-white/60">在此处滑动</p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </section>
  )
}
