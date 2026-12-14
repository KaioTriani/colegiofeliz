'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

/**
 * Hero 3D: torre de blocos de brinquedo F-E-L-I-Z (lida de cima para baixo).
 * Física leve feita à mão (gravidade, chão, paredes, colisão entre blocos e arremesso),
 * bem mais barata que um motor completo no celular. Depois de um tempo parados,
 * os blocos voltam sozinhos para a torre, de baixo para cima.
 */

type Bloco = {
  letra: string
  cor: string
  corLetra: string
  alvo: THREE.Vector3
  alvoRot: THREE.Euler
  p: THREE.Vector3
  v: THREE.Vector3
  r: THREE.Euler
  w: THREE.Vector3
  acordado: boolean
  pego: boolean
  de?: { p: THREE.Vector3; r: THREE.Euler }
}

// de baixo para cima: lido de cima para baixo forma FELIZ
const DEF = [
  { letra: 'Z', cor: '#2bb6e8', corLetra: '#0b2d6b' },
  { letra: 'I', cor: '#2db34a', corLetra: '#ffffff' },
  { letra: 'L', cor: '#ffc928', corLetra: '#0b2d6b' },
  { letra: 'E', cor: '#1f63d6', corLetra: '#ffffff' },
  { letra: 'F', cor: '#e3262b', corLetra: '#ffffff' },
]
const TAM = 1
const MEIO = TAM / 2
const G = -22
const LIM_X = 3.4
const LIM_Z = 1.6

function criarBlocos(): Bloco[] {
  const jit = [0.06, -0.1, 0.12, -0.05, 0.08]
  const rot = [0.08, -0.12, 0.16, -0.08, 0.1]
  return DEF.map((d, i) => {
    const alvo = new THREE.Vector3(jit[i], MEIO + i * TAM, 0)
    const alvoRot = new THREE.Euler(0, rot[i], 0)
    return {
      ...d,
      alvo,
      alvoRot,
      p: alvo.clone(),
      v: new THREE.Vector3(),
      r: alvoRot.clone(),
      w: new THREE.Vector3(),
      acordado: false,
      pego: false,
    }
  })
}

function texturaLetra(letra: string, cor: string, corLetra: string) {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')!
  g.fillStyle = cor
  g.fillRect(0, 0, 256, 256)
  // moldura em relevo, como bloco de madeira pintado
  g.strokeStyle = 'rgba(255,255,255,0.35)'
  g.lineWidth = 14
  g.strokeRect(22, 22, 212, 212)
  g.fillStyle = 'rgba(0,0,0,0.18)'
  g.font = '800 190px "Baloo 2", system-ui, sans-serif'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.fillText(letra, 128, 152)
  g.fillStyle = corLetra
  g.fillText(letra, 128, 144)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

function geometriaEstrela() {
  const s = new THREE.Shape()
  const k = 0.18
  s.moveTo(0, 1)
  s.bezierCurveTo(k, k, k, k, 1, 0)
  s.bezierCurveTo(k, -k, k, -k, 0, -1)
  s.bezierCurveTo(-k, -k, -k, -k, -1, 0)
  s.bezierCurveTo(-k, k, -k, k, 0, 1)
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 2, curveSegments: 10 })
  g.center()
  return g
}

type Entrada = { inclinacao: number; mouseX: number; mouseY: number }

function Mundo({ entrada, aoInteragir }: { entrada: React.RefObject<Entrada>; aoInteragir: () => void }) {
  const blocos = useMemo(criarBlocos, [])
  const meshes = useRef<(THREE.Mesh | null)[]>([])
  const sombras = useRef<(THREE.Mesh | null)[]>([])
  const { camera, gl, size } = useThree()
  const texturas = useMemo(() => DEF.map((d) => texturaLetra(d.letra, d.cor, d.corLetra)), [])
  const ultimoToque = useRef(-10)
  const voltando = useRef<number | null>(null)
  const arraste = useRef<{ i: number; z: number; x0: number; y0: number; t0: number; ultimo: THREE.Vector3; tUlt: number } | null>(null)
  const raycaster = useMemo(() => new THREE.Raycaster(), [])
  const relogio = useRef(0)

  useEffect(() => () => texturas.forEach((t) => t.dispose()), [texturas])

  // câmera enquadra a torre; no celular fica um pouco mais longe
  useEffect(() => {
    const retrato = size.width < size.height * 0.9
    camera.position.set(retrato ? 0.3 : 0.8, 3.4, retrato ? 12 : 11.5)
    camera.lookAt(0, 2.6, 0)
  }, [camera, size])

  const acordarAcima = (i: number, impulso = 0) => {
    blocos.forEach((b, j) => {
      if (j > i && !b.acordado) {
        b.acordado = true
        b.v.set((Math.random() - 0.5) * 2 * impulso, 0, (Math.random() - 0.5) * impulso)
        b.w.set((Math.random() - 0.5) * 3, 0, (Math.random() - 0.5) * 3)
      }
    })
  }

  const pontoNoPlano = (cx: number, cy: number, z: number) => {
    const r = gl.domElement.getBoundingClientRect()
    const ndc = new THREE.Vector2(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1)
    raycaster.setFromCamera(ndc, camera)
    const plano = new THREE.Plane(new THREE.Vector3(0, 0, 1), -z)
    const p = new THREE.Vector3()
    return raycaster.ray.intersectPlane(plano, p) ? p : null
  }

  const pegar = (i: number, e: { clientX: number; clientY: number; pointerId: number; pointerType: string }) => {
    voltando.current = null
    const b = blocos[i]
    b.de = undefined
    b.acordado = true
    b.pego = true
    acordarAcima(i, 0.6)
    ultimoToque.current = relogio.current
    aoInteragir()
    arraste.current = { i, z: b.p.z, x0: e.clientX, y0: e.clientY, t0: performance.now(), ultimo: b.p.clone(), tUlt: performance.now() }

    const mover = (ev: PointerEvent) => {
      const a = arraste.current
      if (!a || ev.pointerId !== e.pointerId) return
      const pt = pontoNoPlano(ev.clientX, ev.clientY, a.z)
      if (!pt) return
      pt.y = Math.max(MEIO, pt.y)
      pt.x = THREE.MathUtils.clamp(pt.x, -LIM_X, LIM_X)
      const agora = performance.now()
      const dt = Math.max(8, agora - a.tUlt) / 1000
      b.v.copy(pt).sub(a.ultimo).divideScalar(dt).clampLength(0, 14)
      a.ultimo.copy(pt)
      a.tUlt = agora
      b.p.copy(pt)
      b.w.set(-b.v.y * 0.3, 0, -b.v.x * 0.4)
      ultimoToque.current = relogio.current
    }
    const soltar = (ev: PointerEvent) => {
      const a = arraste.current
      if (!a || ev.pointerId !== e.pointerId) return
      const toque = performance.now() - a.t0 < 260 && Math.hypot(ev.clientX - a.x0, ev.clientY - a.y0) < 10
      if (toque) {
        // "boop": pulinho com giro
        b.v.set((Math.random() - 0.5) * 3, 7 + Math.random() * 2, (Math.random() - 0.5) * 1.5)
        b.w.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 10)
      }
      b.pego = false
      arraste.current = null
      ultimoToque.current = relogio.current
      window.removeEventListener('pointermove', mover)
      window.removeEventListener('pointerup', soltar)
      window.removeEventListener('pointercancel', soltar)
    }
    window.addEventListener('pointermove', mover)
    window.addEventListener('pointerup', soltar)
    window.addEventListener('pointercancel', soltar)
  }

  useFrame((state, dtBruto) => {
    const dt = Math.min(dtBruto, 1 / 30)
    relogio.current += dt
    const t = relogio.current
    const ent = entrada.current
    const tilt = THREE.MathUtils.clamp(ent?.inclinacao ?? 0, -45, 45) / 45

    // inclinação forte derruba o topo
    if (Math.abs(tilt) > 0.6 && voltando.current === null && !blocos[4].acordado) {
      acordarAcima(2, 1.5)
      ultimoToque.current = t
    }

    const acordados = blocos.filter((b) => b.acordado)

    // volta para a torre
    if (voltando.current !== null) {
      const t0 = voltando.current
      let fim = true
      blocos.forEach((b, i) => {
        if (!b.de) return
        const k = THREE.MathUtils.clamp((t - t0 - i * 0.13) / 0.6, 0, 1)
        if (k < 1) fim = false
        const e = k < 1 ? 1 - Math.pow(1 - k, 3) : 1
        b.p.lerpVectors(b.de.p, b.alvo, e)
        b.p.y += Math.sin(Math.PI * e) * 1.4
        b.r.set(
          THREE.MathUtils.lerp(b.de.r.x, b.alvoRot.x, e),
          THREE.MathUtils.lerp(b.de.r.y, b.alvoRot.y, e),
          THREE.MathUtils.lerp(b.de.r.z, b.alvoRot.z, e),
        )
      })
      if (fim) {
        voltando.current = null
        blocos.forEach((b) => {
          b.acordado = false
          b.de = undefined
          b.v.set(0, 0, 0)
          b.w.set(0, 0, 0)
        })
      }
    } else if (acordados.length) {
      for (const b of acordados) {
        if (b.pego) continue
        b.v.y += G * dt
        b.v.x += tilt * 9 * dt
        b.p.addScaledVector(b.v, dt)
        b.r.x += b.w.x * dt
        b.r.y += b.w.y * dt
        b.r.z += b.w.z * dt
        if (b.p.y < MEIO) {
          b.p.y = MEIO
          if (b.v.y < -1.2) b.v.y *= -0.32
          else b.v.y = 0
          b.v.x *= 0.86
          b.v.z *= 0.86
          b.w.multiplyScalar(0.82)
          // assenta numa face ao parar
          b.r.x += (Math.round(b.r.x / (Math.PI / 2)) * (Math.PI / 2) - b.r.x) * 0.2
          b.r.z += (Math.round(b.r.z / (Math.PI / 2)) * (Math.PI / 2) - b.r.z) * 0.2
        }
        if (Math.abs(b.p.x) > LIM_X) {
          b.p.x = Math.sign(b.p.x) * LIM_X
          b.v.x *= -0.5
        }
        if (Math.abs(b.p.z) > LIM_Z) {
          b.p.z = Math.sign(b.p.z) * LIM_Z
          b.v.z *= -0.5
        }
      }
      // colisão entre blocos (esferas, separação + troca de velocidade amortecida)
      for (let i = 0; i < blocos.length; i++) {
        for (let j = i + 1; j < blocos.length; j++) {
          const a = blocos[i]
          const c = blocos[j]
          if (!a.acordado && !c.acordado) continue
          const d = c.p.clone().sub(a.p)
          const dist = d.length()
          if (dist > 0 && dist < TAM * 0.98) {
            const n = d.divideScalar(dist)
            const sobra = TAM * 0.98 - dist
            const ma = a.acordado && !a.pego ? 1 : 0
            const mc = c.acordado && !c.pego ? 1 : 0
            const tot = ma + mc || 1
            a.p.addScaledVector(n, (-sobra * ma) / tot)
            c.p.addScaledVector(n, (sobra * mc) / tot)
            const rel = c.v.clone().sub(a.v).dot(n)
            if (rel < 0) {
              const e = 0.3
              if (ma && mc) {
                const j = (-(1 + e) * rel) / 2
                a.v.addScaledVector(n, -j)
                c.v.addScaledVector(n, j)
              } else if (mc) c.v.addScaledVector(n, -(1 + e) * rel)
              else if (ma) a.v.addScaledVector(n, (1 + e) * rel)
            }
          }
        }
      }
      const parados = acordados.every((b) => !b.pego && b.v.lengthSq() < 0.04 && b.p.y < MEIO + 0.05)
      const esperou = t - ultimoToque.current > 2.4
      if ((parados && esperou) || t - ultimoToque.current > 6) {
        if (!arraste.current) {
          voltando.current = t
          blocos.forEach((b) => (b.de = { p: b.p.clone(), r: b.r.clone() }))
        }
      }
    }

    // torre dormindo balança de leve com a inclinação e respira
    blocos.forEach((b, i) => {
      const m = meshes.current[i]
      const sh = sombras.current[i]
      if (!m) return
      if (!b.acordado && voltando.current === null) {
        m.position.set(b.alvo.x + tilt * i * 0.05, b.alvo.y + Math.sin(t * 1.6 + i) * 0.015, b.alvo.z)
        m.rotation.set(0, b.alvoRot.y + Math.sin(t * 0.8 + i * 0.7) * 0.04, -tilt * i * 0.03)
      } else {
        m.position.copy(b.p)
        m.rotation.copy(b.r)
      }
      if (sh) {
        sh.position.set(m.position.x, 0.01, m.position.z)
        const h = Math.max(0, m.position.y - MEIO)
        const s = THREE.MathUtils.clamp(1.4 - h * 0.12, 0.5, 1.4)
        sh.scale.setScalar(s)
        ;(sh.material as THREE.MeshBasicMaterial).opacity = i === 0 || b.acordado || h < 0.1 ? 0.35 * s : 0
      }
    })

    // câmera segue o mouse de leve
    const cam = state.camera
    const mx = ent?.mouseX ?? 0
    const my = ent?.mouseY ?? 0
    cam.position.x += ((size.width < size.height * 0.9 ? 0.3 : 0.8) + mx * 0.8 + tilt * 0.8 - cam.position.x) * 0.05
    cam.position.y += (3.4 + my * 0.5 - cam.position.y) * 0.05
    cam.lookAt(0, 2.6, 0)
  })

  return (
    <group>
      {blocos.map((b, i) => (
        <group key={b.letra}>
          <RoundedBox
            ref={(m: THREE.Mesh | null) => {
              meshes.current[i] = m
            }}
            args={[TAM, TAM, TAM]}
            radius={0.12}
            smoothness={3}
            position={b.alvo.toArray()}
            rotation={b.alvoRot}
            onPointerDown={(e) => {
              e.stopPropagation()
              pegar(i, e.nativeEvent)
            }}
            onPointerOver={() => (gl.domElement.style.cursor = 'grab')}
            onPointerOut={() => (gl.domElement.style.cursor = '')}
          >
            <meshStandardMaterial map={texturas[i]} roughness={0.55} metalness={0} />
          </RoundedBox>
          <mesh
            ref={(m) => {
              sombras.current[i] = m
            }}
            rotation-x={-Math.PI / 2}
          >
            <circleGeometry args={[0.62, 24]} />
            <meshBasicMaterial color="#020c24" transparent opacity={0.35} depthWrite={false} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function Estrelas() {
  const geo = useMemo(geometriaEstrela, [])
  const grupo = useRef<THREE.Group>(null)
  const dados = useMemo(
    () =>
      [
        [-3.4, 4.6, -1.5, 0.32],
        [3.1, 5.2, -2, 0.26],
        [-2.6, 1.6, -2.5, 0.2],
        [2.7, 1.9, -1, 0.22],
        [-1.4, 6.3, -3, 0.18],
        [1.8, 6.8, -2.5, 0.3],
        [4.2, 3.6, -3.5, 0.2],
        [-4.4, 3, -3.2, 0.24],
      ] as const,
    [],
  )
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    grupo.current?.children.forEach((c, i) => {
      c.position.y = dados[i][1] + Math.sin(t * 0.9 + i * 1.7) * 0.25
      c.rotation.z = t * 0.4 + i
      c.rotation.y = Math.sin(t * 0.7 + i) * 0.6
    })
  })
  useEffect(() => () => geo.dispose(), [geo])
  return (
    <group ref={grupo}>
      {dados.map(([x, y, z, s], i) => (
        <mesh key={i} geometry={geo} position={[x, y, z]} scale={s}>
          <meshStandardMaterial color="#ffc928" emissive="#ffb000" emissiveIntensity={0.35} roughness={0.4} />
        </mesh>
      ))}
    </group>
  )
}

function OndaCiano() {
  const ref = useRef<THREE.Mesh>(null)
  const geo = useMemo(() => new THREE.PlaneGeometry(26, 1.6, 140, 1), [])
  const base = useMemo(() => Float32Array.from(geo.attributes.position.array), [geo])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const pos = geo.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < pos.count; i++) {
      const x = base[i * 3]
      const y = base[i * 3 + 1]
      pos.setY(i, y + Math.sin(x * 0.42 + t * 0.9) * 0.9 + Math.sin(x * 0.17 - t * 0.5) * 0.6)
      pos.setZ(i, Math.cos(x * 0.3 + t * 0.7) * 0.6)
    }
    pos.needsUpdate = true
  })
  useEffect(() => () => geo.dispose(), [geo])
  return (
    <mesh ref={ref} geometry={geo} position={[0, 2.6, -4.5]} rotation={[0, 0, -0.12]}>
      <meshStandardMaterial color="#2bb6e8" emissive="#1593c4" emissiveIntensity={0.35} side={THREE.DoubleSide} roughness={0.6} />
    </mesh>
  )
}

export default function HeroCena({ aoPronto }: { aoPronto?: () => void }) {
  const caixa = useRef<HTMLDivElement>(null)
  const entrada = useRef<Entrada>({ inclinacao: 0, mouseX: 0, mouseY: 0 })
  const [visivel, setVisivel] = useState(true)
  const [interagiu, setInteragiu] = useState(false)
  const celular = typeof window !== 'undefined' && window.matchMedia('(max-width: 899px)').matches

  // pausa fora da tela
  useEffect(() => {
    const el = caixa.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.02 })
    io.observe(el)
    const vis = () => setVisivel(!document.hidden)
    document.addEventListener('visibilitychange', vis)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', vis)
    }
  }, [])

  // mouse e inclinação do celular
  useEffect(() => {
    const mouse = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      entrada.current.mouseX = (e.clientX / window.innerWidth) * 2 - 1
      entrada.current.mouseY = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    const incl = (e: DeviceOrientationEvent) => {
      if (e.gamma == null) return
      entrada.current.inclinacao += (e.gamma - entrada.current.inclinacao) * 0.2
    }
    window.addEventListener('pointermove', mouse, { passive: true })
    window.addEventListener('deviceorientation', incl, { passive: true })
    return () => {
      window.removeEventListener('pointermove', mouse)
      window.removeEventListener('deviceorientation', incl)
    }
  }, [])

  return (
    <div ref={caixa} style={{ position: 'absolute', inset: 0, touchAction: 'pan-y' }} data-interagiu={interagiu || undefined}>
      <Canvas
        frameloop={visivel ? 'always' : 'never'}
        dpr={celular ? [1, 1.5] : [1, 1.75]}
        gl={{ antialias: !celular, alpha: true, powerPreference: 'high-performance' }}
        camera={{ fov: 42, near: 0.1, far: 60, position: [1.2, 3.2, 10] }}
        onCreated={() => aoPronto?.()}
        aria-hidden="true"
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[4, 8, 6]} intensity={1.6} />
        <directionalLight position={[-5, 3, 2]} intensity={0.5} color="#9fe0f7" />
        <OndaCiano />
        <Estrelas />
        <Mundo entrada={entrada} aoInteragir={() => setInteragiu(true)} />
      </Canvas>
    </div>
  )
}
