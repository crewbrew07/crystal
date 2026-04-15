import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

const vertexShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec2 vUv;
  varying float vElevation;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+10.0)*x); }
  vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2  C = vec2(1.0/6.0, 1.0/3.0);
    const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_*ns.x + ns.yyyy;
    vec4 y = y_*ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy,h.x);
    vec3 p1 = vec3(a0.zw,h.y);
    vec3 p2 = vec3(a1.xy,h.z);
    vec3 p3 = vec3(a1.zw,h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    float n1 = snoise(vec3(pos.x * 0.4, pos.y * 0.4, uTime * 0.35)) * 0.45;
    float n2 = snoise(vec3(pos.x * 0.9 + 1.5, pos.y * 0.9 + 0.5, uTime * 0.55)) * 0.22;
    float n3 = snoise(vec3(pos.x * 1.8, pos.y * 1.8 + 3.0, uTime * 0.75)) * 0.11;
    float n4 = snoise(vec3(pos.x * 3.5, pos.y * 3.5, uTime * 1.1)) * 0.05;

    float mouseRipple = 0.0;
    vec2 mousePos = uMouse * 12.0;
    float dist = distance(pos.xy, mousePos);
    mouseRipple = sin(dist * 2.0 - uTime * 5.0) * exp(-dist * 0.5) * 0.25;

    pos.z = n1 + n2 + n3 + n4 + mouseRipple;
    vElevation = pos.z;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec3 uColorDeep;
  uniform vec3 uColorMid;
  uniform vec3 uColorShallow;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    float e = vElevation;
    vec3 col = mix(uColorDeep, uColorMid, clamp((e + 0.5) * 1.2, 0.0, 1.0));
    col = mix(col, uColorShallow, clamp((e + 0.1) * 2.5, 0.0, 1.0));

    // Caustic shimmer
    float c1 = sin(vUv.x * 25.0 + uTime * 1.5) * sin(vUv.y * 25.0 + uTime * 1.2) * 0.5 + 0.5;
    float c2 = sin(vUv.x * 40.0 - uTime * 2.0) * sin(vUv.y * 15.0 + uTime * 0.8) * 0.5 + 0.5;
    float caustic = pow(c1 * c2, 2.0) * 0.18;
    col += caustic * vec3(0.6, 0.95, 1.0);

    // Highlight peaks
    float foam = smoothstep(0.28, 0.45, e) * 0.35;
    col = mix(col, vec3(0.9, 0.97, 1.0), foam);

    // Vignette
    vec2 uv2 = vUv * 2.0 - 1.0;
    float vig = 1.0 - dot(uv2 * 0.5, uv2 * 0.5);
    col *= 0.6 + vig * 0.5;

    gl_FragColor = vec4(col, 0.92);
  }
`;

function WaterMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const mouseRef = useRef(new THREE.Vector2(0, 0));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColorDeep: { value: new THREE.Color("#040e22") },
      uColorMid: { value: new THREE.Color("#0a2a5e") },
      uColorShallow: { value: new THREE.Color("#00CFFF") },
    }),
    []
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -((e.clientY / window.innerHeight) * 2 - 1)
      );
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame(({ clock }) => {
    uniforms.uTime.value = clock.getElapsedTime();
    uniforms.uMouse.value.lerp(mouseRef.current, 0.04);
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2.3, 0, 0]} position={[0, -0.5, 0]}>
      <planeGeometry args={[22, 22, 180, 180]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function Particles() {
  const count = 80;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 3;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, []);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.03;
      const posArr = pointsRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        posArr[i * 3 + 1] += Math.sin(clock.getElapsedTime() * 0.5 + i) * 0.002;
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#00CFFF" size={0.06} transparent opacity={0.55} sizeAttenuation />
    </points>
  );
}

function CameraRig() {
  const { camera } = useThree();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    camera.position.x = Math.sin(t * 0.08) * 1.5;
    camera.position.y = 5 + Math.sin(t * 0.12) * 0.3;
    camera.position.z = 9 + Math.cos(t * 0.07) * 0.5;
    camera.lookAt(0, -0.5, 0);
  });
  return null;
}

export function WaterCanvas() {
  return (
    <Canvas
      className="absolute inset-0 w-full h-full"
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={Math.min(window.devicePixelRatio, 2)}
    >
      <PerspectiveCamera makeDefault position={[0, 5, 9]} fov={55} />
      <ambientLight intensity={0.3} color="#1a4080" />
      <directionalLight position={[5, 8, 3]} intensity={1.2} color="#ffffff" />
      <pointLight position={[0, 3, 0]} intensity={1.8} color="#00CFFF" distance={12} />
      <pointLight position={[-6, 2, -4]} intensity={0.8} color="#4DE8FF" distance={10} />
      <WaterMesh />
      <Particles />
      <CameraRig />
    </Canvas>
  );
}
