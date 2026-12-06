'use client'

import { useEffect, useRef } from 'react'

interface CosmosGlobeProps
{
  variant?: 'home' | 'subpage'
}

const NEBULA_VS = `
  attribute vec2 aPos;
  varying vec2 vUv;

  void main()
  {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.9999, 1.0);
  }
`

const NEBULA_FS = `
  precision mediump float;

  uniform vec2 uParallax;
  uniform sampler2D uNebulaMap;
  varying vec2 vUv;

  void main()
  {
    gl_FragColor = texture2D(uNebulaMap, clamp(vUv + uParallax * 0.015, 0.0, 1.0));
  }
`

const STARS_VS = `
  attribute vec2 aPos;
  attribute vec4 aMeta; // x: sizePx, y: phase, z: speed, w: temp
  uniform float uTime;
  uniform float uDpr;
  uniform vec2 uParallax;

  varying float vTwinkle;
  varying float vTemp;
  varying float vSize;

  void main()
  {
    vec2 pos = aPos + uParallax * (0.02 + aMeta.x * 0.004);
    gl_Position = vec4(pos, 0.999, 1.0);
    float tw = aMeta.z > 0.0 ? (0.52 + 0.48 * cos(uTime * aMeta.z + aMeta.y) * cos(uTime * aMeta.z * 0.61)) : 1.0;
    // Start at full 1.0 brightness when uTime == 0 so initial paint & reduced-motion stay crisp
    vTwinkle = mix(1.0, tw, clamp(uTime * 1.5, 0.0, 1.0));
    vTemp = aMeta.w;
    vSize = aMeta.x;
    gl_PointSize = aMeta.x * uDpr * (0.88 + 0.12 * vTwinkle);
  }
`

const STARS_FS = `
  precision mediump float;

  varying float vTwinkle;
  varying float vTemp;
  varying float vSize;

  void main()
  {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c) * 2.0;
    if (d > 1.0) discard;

    float core = smoothstep(0.55, 0.08, d);
    float halo = exp(-d * 3.4) * smoothstep(2.0, 6.0, vSize) * 0.65;
    vec3 tint = mix(vec3(0.72, 0.88, 1.0), vec3(1.0, 0.96, 0.88), vTemp);
    float alpha = clamp((core + halo) * vTwinkle, 0.0, 1.0);
    gl_FragColor = vec4(tint * alpha, alpha);
  }
`

const SPHERE_VS = `
  attribute vec3 aPos;
  attribute vec3 aNorm;
  attribute vec2 aUv;

  uniform mat4 uProj;
  uniform mat4 uModelView;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main()
  {
    vUv = aUv;
    vec4 mvPos = uModelView * vec4(aPos, 1.0);
    vNormal = normalize((uModelView * vec4(aNorm, 0.0)).xyz);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = uProj * mvPos;
  }
`

const EARTH_FS = `
  precision highp float;

  uniform sampler2D uDayMap;
  uniform sampler2D uCloudsMap;
  uniform vec3 uSunDir;
  uniform float uCloudOffset;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main()
  {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewDir);
    vec3 sunDir = normalize(uSunDir);

    vec3 dayColor = texture2D(uDayMap, vUv).rgb;
    float specMask = smoothstep(0.02, 0.16, dayColor.b - max(dayColor.r, dayColor.g) * 0.85);

    vec2 cloudUv = vec2(fract(vUv.x + uCloudOffset), vUv.y);
    float rawCloud = texture2D(uCloudsMap, cloudUv).a;
    float cloudAlpha = smoothstep(0.08, 0.92, rawCloud) * 0.70;

    float luma = dot(dayColor, vec3(0.299, 0.587, 0.114));
    vec3 richEarth = mix(vec3(luma), dayColor, 1.50);
    richEarth = pow(max(richEarth, 0.0), vec3(0.84));
    float landGreen = smoothstep(0.0, 0.08, dayColor.g - dayColor.b * 0.82) * (1.0 - smoothstep(0.36, 0.62, luma));
    richEarth *= mix(vec3(0.84, 1.04, 1.06), vec3(0.80, 1.32, 0.90), landGreen);

    vec3 surface = mix(richEarth, vec3(0.92, 0.96, 1.0), cloudAlpha);

    float sunDot = dot(normal, sunDir);
    float diffuse = smoothstep(-0.14, 0.44, sunDot);
    diffuse = pow(diffuse, 1.12);

    vec3 halfVec = normalize(sunDir + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 40.0) * specMask * 0.14 * diffuse * (1.0 - cloudAlpha);

    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 4.6);
    float rimLight = smoothstep(-0.12, 0.52, sunDot);
    vec3 atmoRim = vec3(0.24, 0.76, 1.0) * fresnel * (0.03 + 1.18 * rimLight);

    vec3 nightBase = surface * 0.0015;
    vec3 rawLit = nightBase + surface * (diffuse * 1.10) + vec3(0.75, 0.92, 1.0) * spec + atmoRim;
    vec3 litColor = rawLit / (vec3(1.0) + max(rawLit - vec3(0.55), vec3(0.0)) * 0.42);

    gl_FragColor = vec4(litColor, 1.0);
  }
`

const HALO_FS = `
  precision mediump float;

  varying vec3 vNormal;
  varying vec3 vViewDir;
  uniform vec3 uSunDir;

  void main()
  {
    float inward = clamp(dot(-normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);
    float glow = pow(inward * 1.38, 4.2);
    float sunFactor = smoothstep(-0.18, 0.75, dot(-normalize(vNormal), normalize(uSunDir)));
    float alpha = clamp(glow, 0.0, 1.0) * 0.62 * (0.06 + 0.94 * sunFactor);
    gl_FragColor = vec4(0.28, 0.78, 1.0, alpha);
  }
`

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null
{
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
  {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

function linkProgram(gl: WebGLRenderingContext, vsSrc: string, fsSrc: string): WebGLProgram | null
{
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc)
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc)
  if (!vs || !fs) return null
  const prog = gl.createProgram()
  if (!prog) return null
  gl.attachShader(prog, vs)
  gl.attachShader(prog, fs)
  gl.linkProgram(prog)
  gl.deleteShader(vs)
  gl.deleteShader(fs)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS))
  {
    gl.deleteProgram(prog)
    return null
  }
  return prog
}

function buildStarBuffers(count: number)
{
  const positions = new Float32Array(count * 2)
  const meta = new Float32Array(count * 4)
  let s = 1337
  const rand = () =>
  {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }

  for (let i = 0; i < count; i++)
  {
    positions[i * 2] = rand() * 2.1 - 1.05
    positions[i * 2 + 1] = rand() * 2.1 - 1.05
    const rSize = rand()
    const sizePx = rSize > 0.93 ? 4.8 + rand() * 2.2 : rSize > 0.7 ? 2.6 + rand() * 1.6 : 1.4 + rand() * 1.1
    const isTwinkler = rand() > 0.55
    meta[i * 4] = sizePx
    meta[i * 4 + 1] = rand() * 6.28318
    meta[i * 4 + 2] = isTwinkler ? 1.4 + rand() * 2.1 : 0
    meta[i * 4 + 3] = rand()
  }

  return { positions, meta, count }
}

function buildSphereData(radius: number, segs: number)
{
  const positions: number[] = []
  const normals: number[] = []
  const uvs: number[] = []
  const indices: number[] = []

  for (let iy = 0; iy <= segs; iy++)
  {
    const v = iy / segs
    const theta = v * Math.PI
    const sinT = Math.sin(theta)
    const cosT = Math.cos(theta)

    for (let ix = 0; ix <= segs; ix++)
    {
      const u = ix / segs
      const phi = u * Math.PI * 2
      const nx = -Math.cos(phi) * sinT
      const ny = cosT
      const nz = Math.sin(phi) * sinT

      positions.push(nx * radius, ny * radius, nz * radius)
      normals.push(nx, ny, nz)
      uvs.push(u, 1 - v)
    }
  }

  const row = segs + 1
  for (let iy = 0; iy < segs; iy++)
  {
    for (let ix = 0; ix < segs; ix++)
    {
      const a = iy * row + ix
      const b = a + 1
      const c = a + row
      const d = c + 1
      indices.push(a, c, b, b, c, d)
    }
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices),
  }
}

function mat4Perspective(out: Float32Array, fovRad: number, aspect: number, near: number, far: number)
{
  const f = 1 / Math.tan(fovRad / 2)
  const nf = 1 / (near - far)
  out.fill(0)
  out[0] = f / Math.max(aspect, 0.01)
  out[5] = f
  out[10] = (far + near) * nf
  out[11] = -1
  out[14] = 2 * far * near * nf
}

function mat4Multiply(out: Float32Array, a: Float32Array, b: Float32Array)
{
  for (let c = 0; c < 4; c++)
  {
    const b0 = b[c * 4]
    const b1 = b[c * 4 + 1]
    const b2 = b[c * 4 + 2]
    const b3 = b[c * 4 + 3]
    out[c * 4] = a[0] * b0 + a[4] * b1 + a[8] * b2 + a[12] * b3
    out[c * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9] * b2 + a[13] * b3
    out[c * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3
    out[c * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3
  }
}

function mat4RotX(out: Float32Array, rad: number)
{
  const c = Math.cos(rad)
  const s = Math.sin(rad)
  out.set([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1])
}

function mat4RotY(out: Float32Array, rad: number)
{
  const c = Math.cos(rad)
  const s = Math.sin(rad)
  out.set([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1])
}

function mat4RotZ(out: Float32Array, rad: number)
{
  const c = Math.cos(rad)
  const s = Math.sin(rad)
  out.set([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1])
}

export default function CosmosGlobe({ variant = 'home' }: CosmosGlobeProps)
{
  const mountRef = useRef<HTMLDivElement | null>(null)

  useEffect(() =>
  {
    const container = mountRef.current
    if (!container) return

    const isMobile = window.matchMedia('(max-width: 768px)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (variant === 'subpage' && (isMobile || reducedMotion))
    {
      return
    }

    let disposed = false
    let rafId = 0
    let t1 = 0
    let t2 = 0
    let t3 = 0
    let canvas: HTMLCanvasElement | null = null
    let gl: WebGLRenderingContext | null = null
    let nebProg: WebGLProgram | null = null
    let starsProg: WebGLProgram | null = null
    let earthProg: WebGLProgram | null = null
    let haloProg: WebGLProgram | null = null
    let quadBuf: WebGLBuffer | null = null
    let starPosBuf: WebGLBuffer | null = null
    let starMetaBuf: WebGLBuffer | null = null
    let earthBufs: ReturnType<typeof createSphereBuffers> | null = null
    let haloBufs: ReturnType<typeof createSphereBuffers> | null = null
    let nebulaTex: WebGLTexture | null = null
    let dayTex: WebGLTexture | null = null
    let cloudsTex: WebGLTexture | null = null

    function createSphereBuffers(context: WebGLRenderingContext, radius: number, segs: number)
    {
      const data = buildSphereData(radius, segs)
      const posBuf = context.createBuffer()
      context.bindBuffer(context.ARRAY_BUFFER, posBuf)
      context.bufferData(context.ARRAY_BUFFER, data.positions, context.STATIC_DRAW)

      const normBuf = context.createBuffer()
      context.bindBuffer(context.ARRAY_BUFFER, normBuf)
      context.bufferData(context.ARRAY_BUFFER, data.normals, context.STATIC_DRAW)

      const uvBuf = context.createBuffer()
      context.bindBuffer(context.ARRAY_BUFFER, uvBuf)
      context.bufferData(context.ARRAY_BUFFER, data.uvs, context.STATIC_DRAW)

      const idxBuf = context.createBuffer()
      context.bindBuffer(context.ELEMENT_ARRAY_BUFFER, idxBuf)
      context.bufferData(context.ELEMENT_ARRAY_BUFFER, data.indices, context.STATIC_DRAW)

      return { posBuf, normBuf, uvBuf, idxBuf, count: data.indices.length }
    }

    let isDragging = false
    let prevX = 0
    let prevY = 0
    let velocityX = 0
    let velocityY = 0
    let targetTiltX = 0
    let targetTiltY = 0

    const onPointerDown = (e: PointerEvent) =>
    {
      if (variant !== 'home') return
      isDragging = true
      prevX = e.clientX
      prevY = e.clientY
    }

    const onPointerMove = (e: PointerEvent) =>
    {
      if (variant !== 'home') return
      const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2
      const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2
      targetTiltY = nx * 0.06
      targetTiltX = ny * 0.035

      if (isDragging)
      {
        const dx = e.clientX - prevX
        const dy = e.clientY - prevY
        velocityY = dx * 0.0045
        velocityX = dy * 0.0022
        prevX = e.clientX
        prevY = e.clientY
      }
    }

    const onPointerUp = () =>
    {
      isDragging = false
    }

    let syncSize = () => {}

    // Stage 1: defer WebGL context setup cleanly past first paint
    t1 = window.setTimeout(() =>
    {
      if (disposed || !container) return

      canvas = document.createElement('canvas')
      gl = canvas.getContext('webgl',
      {
        alpha: variant !== 'home',
        antialias: true,
        powerPreference: 'high-performance',
      })
      if (!gl) return

      container.appendChild(canvas)

      nebProg = linkProgram(gl, NEBULA_VS, NEBULA_FS)
      starsProg = linkProgram(gl, STARS_VS, STARS_FS)
      if (!nebProg || !starsProg) return

      quadBuf = gl.createBuffer()
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf)
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)

      const starCount = isMobile ? 180 : 280
      const starsData = buildStarBuffers(starCount)
      starPosBuf = gl.createBuffer()
      gl.bindBuffer(gl.ARRAY_BUFFER, starPosBuf)
      gl.bufferData(gl.ARRAY_BUFFER, starsData.positions, gl.STATIC_DRAW)

      starMetaBuf = gl.createBuffer()
      gl.bindBuffer(gl.ARRAY_BUFFER, starMetaBuf)
      gl.bufferData(gl.ARRAY_BUFFER, starsData.meta, gl.STATIC_DRAW)

      if (variant === 'home')
      {
        canvas.addEventListener('pointerdown', onPointerDown)
        window.addEventListener('pointermove', onPointerMove, { passive: true })
        window.addEventListener('pointerup', onPointerUp)
      }

      // Stage 2: compile Earth shader & build geometry on separate microtask tick
      t2 = window.setTimeout(() =>
      {
        if (disposed || !gl || !canvas || !nebProg || !starsProg) return

        earthProg = linkProgram(gl, SPHERE_VS, EARTH_FS)
        if (!earthProg) return

        const segs = isMobile ? 32 : 64
        const haloSegs = isMobile ? 24 : 48
        const earthRadius = 1.46
        earthBufs = createSphereBuffers(gl, earthRadius, segs)
        haloBufs = createSphereBuffers(gl, earthRadius * 1.1, haloSegs)

        const makePlaceholderTex = (r: number, g: number, b: number, a: number) =>
        {
          if (!gl) return null
          const tex = gl.createTexture()
          gl.bindTexture(gl.TEXTURE_2D, tex)
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([r, g, b, a]))
          return tex
        }

        nebulaTex = makePlaceholderTex(3, 8, 16, 255)
        dayTex = makePlaceholderTex(10, 24, 48, 255)
        cloudsTex = makePlaceholderTex(255, 255, 255, 0)

        let earthLoaded = 0
        let loopStarted = false
        let drawFrame = (_dt: number) => {}

        const maybeStartEarth = () =>
        {
          if (disposed || loopStarted || earthLoaded < 2 || !haloProg) return
          loopStarted = true
          drawFrame(0)
          if (!reducedMotion && !rafId)
          {
            lastTime = performance.now()
            lastRender = lastTime
            rafId = window.requestAnimationFrame(animate)
          }
        }

        const loadImageTex = (url: string, tex: WebGLTexture | null, wrapS: number, isEarthTex: boolean) =>
        {
          const img = new Image()
          img.decoding = 'async'
          img.onload = () =>
          {
            if (disposed || !gl || !tex) return
            gl.bindTexture(gl.TEXTURE_2D, tex)
            gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1)
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrapS)
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
            if (isEarthTex)
            {
              earthLoaded += 1
              maybeStartEarth()
            }
          }
          img.src = url
        }

        loadImageTex('/textures/space_nebula.webp', nebulaTex, gl.CLAMP_TO_EDGE, false)
        loadImageTex('/textures/earth_day.webp', dayTex, gl.REPEAT, true)
        loadImageTex('/textures/earth_clouds.webp', cloudsTex, gl.REPEAT, true)

        const nebAttrPos = gl.getAttribLocation(nebProg, 'aPos')
        const nebUniParallax = gl.getUniformLocation(nebProg, 'uParallax')
        const nebUniMap = gl.getUniformLocation(nebProg, 'uNebulaMap')

        const starAttrPos = gl.getAttribLocation(starsProg, 'aPos')
        const starAttrMeta = gl.getAttribLocation(starsProg, 'aMeta')
        const starUniTime = gl.getUniformLocation(starsProg, 'uTime')
        const starUniDpr = gl.getUniformLocation(starsProg, 'uDpr')
        const starUniParallax = gl.getUniformLocation(starsProg, 'uParallax')

        const setupSphereAttribs = (prog: WebGLProgram) => ({
          pos: gl.getAttribLocation(prog, 'aPos'),
          norm: gl.getAttribLocation(prog, 'aNorm'),
          uv: gl.getAttribLocation(prog, 'aUv'),
          proj: gl.getUniformLocation(prog, 'uProj'),
          mv: gl.getUniformLocation(prog, 'uModelView'),
          sun: gl.getUniformLocation(prog, 'uSunDir'),
        })

        const earthLoc = setupSphereAttribs(earthProg)
        const earthDayLoc = gl.getUniformLocation(earthProg, 'uDayMap')
        const earthCloudLoc = gl.getUniformLocation(earthProg, 'uCloudsMap')
        const earthCloudOffLoc = gl.getUniformLocation(earthProg, 'uCloudOffset')

        const sunRaw = [-0.06, 0.88, -0.34]
        const sunLen = Math.hypot(sunRaw[0], sunRaw[1], sunRaw[2])
        const sunDir = new Float32Array([sunRaw[0] / sunLen, sunRaw[1] / sunLen, sunRaw[2] / sunLen])

        let viewW = container.clientWidth || window.innerWidth
        let viewH = container.clientHeight || window.innerHeight
        let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2)
        const projMat = new Float32Array(16)

        syncSize = () =>
        {
          if (!gl || !canvas) return
          viewW = container.clientWidth || window.innerWidth
          viewH = container.clientHeight || window.innerHeight
          dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth <= 768 ? 1.25 : 2)
          canvas.width = Math.round(viewW * dpr)
          canvas.height = Math.round(viewH * dpr)
          gl.viewport(0, 0, canvas.width, canvas.height)
          mat4Perspective(projMat, (40 * Math.PI) / 180, viewW / Math.max(viewH, 1), 0.1, 100)
          if (loopStarted)
          {
            drawFrame(0)
          }
        }

        let camX = 0
        let camY = 0
        let rotY = 0.30
        let rotX = 0
        let cloudOffset = 0.22

        const mRx = new Float32Array(16)
        const mRz = new Float32Array(16)
        const mGroupRot = new Float32Array(16)
        const mMeshRx = new Float32Array(16)
        const mMeshRy = new Float32Array(16)
        const mMeshRot = new Float32Array(16)
        const mModel = new Float32Array(16)
        const mView = new Float32Array(16)
        const mMV = new Float32Array(16)
        const mHaloMV = new Float32Array(16)
        const groupTiltX = (15 * Math.PI) / 180
        const groupTiltZ = (4 * Math.PI) / 180

        const drawSphere = (
          context: WebGLRenderingContext,
          prog: WebGLProgram,
          loc: ReturnType<typeof setupSphereAttribs>,
          bufs: NonNullable<typeof earthBufs>,
          mv: Float32Array
        ) =>
        {
          context.useProgram(prog)
          context.uniformMatrix4fv(loc.proj, false, projMat)
          context.uniformMatrix4fv(loc.mv, false, mv)
          context.uniform3fv(loc.sun, sunDir)

          context.bindBuffer(context.ARRAY_BUFFER, bufs.posBuf)
          context.enableVertexAttribArray(loc.pos)
          context.vertexAttribPointer(loc.pos, 3, context.FLOAT, false, 0, 0)

          if (loc.norm >= 0)
          {
            context.bindBuffer(context.ARRAY_BUFFER, bufs.normBuf)
            context.enableVertexAttribArray(loc.norm)
            context.vertexAttribPointer(loc.norm, 3, context.FLOAT, false, 0, 0)
          }

          if (loc.uv >= 0)
          {
            context.bindBuffer(context.ARRAY_BUFFER, bufs.uvBuf)
            context.enableVertexAttribArray(loc.uv)
            context.vertexAttribPointer(loc.uv, 2, context.FLOAT, false, 0, 0)
          }

          context.bindBuffer(context.ELEMENT_ARRAY_BUFFER, bufs.idxBuf)
          context.drawElements(context.TRIANGLES, bufs.count, context.UNSIGNED_SHORT, 0)
        }

        let lastTime = performance.now()
        let lastRender = lastTime
        let elapsed = 0
        let haloLoc: ReturnType<typeof setupSphereAttribs> | null = null

        drawFrame = (dt: number) =>
        {
          if (disposed || !gl || !canvas || !nebProg || !starsProg || !earthProg || !haloProg || !haloLoc || !earthBufs || !haloBufs)
          {
            return
          }

          elapsed += dt
          if (!reducedMotion && dt > 0)
          {
            rotY += 0.032 * dt + velocityY
            cloudOffset += 0.003 * dt
            rotX = Math.max(-0.32, Math.min(0.32, rotX + velocityX))
          }

          velocityX *= 0.92
          velocityY *= 0.92
          camX += (targetTiltY - camX) * 0.04
          camY += (-targetTiltX - camY) * 0.04

          const aspect = viewW / Math.max(viewH, 1)
          const camZ = aspect < 1 ? 3.85 + (1 - aspect) * 2.15 : 3.95
          const groupY = aspect < 1 ? -1.52 : -1.48

          gl.clearColor(0, 0, 0, variant === 'home' ? 1 : 0)
          gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)

          // 1. Opaque nebula sky quad
          gl.disable(gl.DEPTH_TEST)
          gl.disable(gl.BLEND)
          gl.disable(gl.CULL_FACE)
          if (variant === 'home')
          {
            gl.useProgram(nebProg)
            gl.uniform2f(nebUniParallax, camX, camY)
            gl.activeTexture(gl.TEXTURE0)
            gl.bindTexture(gl.TEXTURE_2D, nebulaTex)
            gl.uniform1i(nebUniMap, 0)
            gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf)
            gl.enableVertexAttribArray(nebAttrPos)
            gl.vertexAttribPointer(nebAttrPos, 2, gl.FLOAT, false, 0, 0)
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
          }

          // 2. Twinkling gl.POINTS starfield
          gl.enable(gl.BLEND)
          gl.blendFunc(gl.ONE, gl.ONE)
          gl.useProgram(starsProg)
          gl.uniform1f(starUniTime, reducedMotion ? 0 : elapsed)
          gl.uniform1f(starUniDpr, dpr)
          gl.uniform2f(starUniParallax, camX, camY)
          gl.bindBuffer(gl.ARRAY_BUFFER, starPosBuf)
          gl.enableVertexAttribArray(starAttrPos)
          gl.vertexAttribPointer(starAttrPos, 2, gl.FLOAT, false, 0, 0)
          gl.bindBuffer(gl.ARRAY_BUFFER, starMetaBuf)
          gl.enableVertexAttribArray(starAttrMeta)
          gl.vertexAttribPointer(starAttrMeta, 4, gl.FLOAT, false, 0, 0)
          gl.drawArrays(gl.POINTS, 0, starCount)

          if (earthLoaded < 2)
          {
            return
          }

          mat4RotX(mRx, groupTiltX)
          mat4RotZ(mRz, groupTiltZ)
          mat4Multiply(mGroupRot, mRx, mRz)
          mGroupRot[13] = groupY
          mView.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -camX, -camY, -camZ, 1])

          mat4RotX(mMeshRx, rotX)
          mat4RotY(mMeshRy, rotY)
          mat4Multiply(mMeshRot, mMeshRx, mMeshRy)
          mat4Multiply(mModel, mGroupRot, mMeshRot)
          mat4Multiply(mMV, mView, mModel)

          // 3. Opaque Earth sphere
          gl.enable(gl.DEPTH_TEST)
          gl.depthMask(true)
          gl.enable(gl.CULL_FACE)
          gl.cullFace(gl.BACK)
          gl.disable(gl.BLEND)
          gl.useProgram(earthProg)
          gl.activeTexture(gl.TEXTURE0)
          gl.bindTexture(gl.TEXTURE_2D, dayTex)
          gl.uniform1i(earthDayLoc, 0)
          gl.activeTexture(gl.TEXTURE1)
          gl.bindTexture(gl.TEXTURE_2D, cloudsTex)
          gl.uniform1i(earthCloudLoc, 1)
          gl.uniform1f(earthCloudOffLoc, cloudOffset)
          drawSphere(gl, earthProg, earthLoc, earthBufs, mMV)

          // 4. BackSide additive Rayleigh atmospheric halo
          mat4Multiply(mHaloMV, mView, mGroupRot)
          gl.depthMask(false)
          gl.enable(gl.BLEND)
          gl.blendFunc(gl.SRC_ALPHA, gl.ONE)
          gl.cullFace(gl.FRONT)
          drawSphere(gl, haloProg, haloLoc, haloBufs, mHaloMV)
          gl.depthMask(true)
        }

        const animate = (now: number) =>
        {
          if (disposed) return
          rafId = window.requestAnimationFrame(animate)

          if (document.hidden)
          {
            lastTime = now
            return
          }

          if (isMobile && !isDragging && now - lastRender < 32)
          {
            return
          }

          const dt = Math.min((now - lastTime) / 1000, 0.06)
          lastTime = now
          lastRender = now
          drawFrame(dt)
        }

        // Stage 3: link halo shader & finalize viewport in its own tick so no long task occurs
        t3 = window.setTimeout(() =>
        {
          if (disposed || !gl) return
          haloProg = linkProgram(gl, SPHERE_VS, HALO_FS)
          if (!haloProg) return
          haloLoc = setupSphereAttribs(haloProg)
          syncSize()
          window.addEventListener('resize', syncSize)
          maybeStartEarth()
        }, 0)
      }, 0)
    }, 30)

    return () =>
    {
      disposed = true
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', syncSize)
      if (canvas && variant === 'home')
      {
        canvas.removeEventListener('pointerdown', onPointerDown)
        window.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('pointerup', onPointerUp)
      }

      if (gl)
      {
        if (quadBuf) gl.deleteBuffer(quadBuf)
        if (starPosBuf) gl.deleteBuffer(starPosBuf)
        if (starMetaBuf) gl.deleteBuffer(starMetaBuf)
        for (const b of [earthBufs, haloBufs])
        {
          if (!b) continue
          gl.deleteBuffer(b.posBuf)
          gl.deleteBuffer(b.normBuf)
          gl.deleteBuffer(b.uvBuf)
          gl.deleteBuffer(b.idxBuf)
        }
        if (nebulaTex) gl.deleteTexture(nebulaTex)
        if (dayTex) gl.deleteTexture(dayTex)
        if (cloudsTex) gl.deleteTexture(cloudsTex)
        if (nebProg) gl.deleteProgram(nebProg)
        if (starsProg) gl.deleteProgram(starsProg)
        if (earthProg) gl.deleteProgram(earthProg)
        if (haloProg) gl.deleteProgram(haloProg)
      }

      if (canvas && canvas.parentNode === container)
      {
        container.removeChild(canvas)
      }
    }
  }, [variant])

  return (
    <div
      ref={mountRef}
      className={`cosmos-globe-canvas ${variant === 'home' ? 'home' : 'subpage'}`}
      aria-hidden="true"
    />
  )
}
