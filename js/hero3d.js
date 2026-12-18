/* Interactive particle-wave field for the hero (Three.js r128) */
(function () {
  const canvas = document.getElementById('gl');
  if (!canvas || !window.THREE) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { return; }

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = innerWidth < 700;
  const DPR = Math.min(devicePixelRatio || 1, 2);
  renderer.setPixelRatio(DPR);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  camera.position.set(0, 3.4, 8.5);
  camera.lookAt(0, 0, 0);

  // grid of points on the XZ plane
  const COLS = small ? 90 : 170, ROWS = small ? 60 : 90, GAP = small ? 0.2 : 0.14;
  const pos = new Float32Array(COLS * ROWS * 3);
  let i = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      pos[i++] = (c - COLS / 2) * GAP;
      pos[i++] = 0;
      pos[i++] = (r - ROWS / 2) * GAP;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

  const uniforms = {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(99, 99) },
    uPower: { value: 0 },
    uPR: { value: DPR }
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      uniform float uTime; uniform vec2 uMouse; uniform float uPower; uniform float uPR;
      varying float vLift; varying float vFade;
      void main(){
        vec3 p = position;
        float w = sin(p.x*0.55 + uTime*0.7)*0.32 + cos(p.z*0.75 + uTime*0.55)*0.28 + sin((p.x+p.z)*0.3 + uTime*0.4)*0.25;
        float d = distance(p.xz, uMouse);
        float bump = exp(-d*d*0.35) * uPower;
        w += bump * (1.1 + 0.25*sin(uTime*3.0 - d*3.0));
        p.y += w;
        vLift = clamp(bump + w*0.35, 0.0, 1.0);
        vec4 mv = modelViewMatrix * vec4(p,1.0);
        vFade = smoothstep(18.0, 4.0, -mv.z);
        gl_PointSize = (1.6 + bump*2.2) * uPR * (7.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying float vLift; varying float vFade;
      void main(){
        vec2 c = gl_PointCoord - 0.5;
        float a = smoothstep(0.5, 0.1, length(c));
        vec3 base = vec3(0.55,0.55,0.62);
        vec3 hot  = vec3(1.0,0.18,0.30);
        vec3 col = mix(base, hot, smoothstep(0.15, 0.75, vLift));
        gl_FragColor = vec4(col, a * vFade * (0.35 + vLift*0.9));
      }`
  });
  const points = new THREE.Points(geo, mat);
  points.rotation.x = 0.05;
  scene.add(points);

  // mouse -> plane intersection
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
  const target = new THREE.Vector2(99, 99);
  let tPower = 0, camX = 0, camY = 0;
  function onMove(x, y) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    if (ray.ray.intersectPlane(plane, hit)) { target.set(hit.x, hit.z); tPower = 1; }
    camX = ndc.x; camY = ndc.y;
  }
  addEventListener('pointermove', e => onMove(e.clientX, e.clientY), { passive: true });
  canvas.parentElement.addEventListener('pointerleave', () => { tPower = 0; });

  function size() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = w < 700 ? 10.5 : 8.5;
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(size);
  ro.observe(canvas);
  size();

  let visible = true, running = false, start = performance.now();
  const kick = () => { if (visible && !running) { running = true; requestAnimationFrame(loop); } };
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; kick(); });
  io.observe(canvas);

  // idle: drift the bump in a slow figure-eight when no mouse (touch devices)
  const touch = matchMedia('(hover: none)').matches;

  function loop() {
    if (!visible) { running = false; return; }
    const t = (performance.now() - start) / 1000;
    uniforms.uTime.value = t;
    if (touch) { target.set(Math.sin(t * 0.4) * 4, Math.sin(t * 0.8) * 2); tPower = 0.8; }
    uniforms.uMouse.value.lerp(target, 0.08);
    uniforms.uPower.value += (tPower - uniforms.uPower.value) * 0.05;
    camera.position.x += (camX * 0.8 - camera.position.x) * 0.03;
    camera.position.y += ((3.4 + camY * 0.4) - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    if (!reduce) requestAnimationFrame(loop); else running = false;
  }
  kick();
})();
