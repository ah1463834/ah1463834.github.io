import * as THREE from "three";

const canvas = document.getElementById("bg3d");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canvas) {
  try {
    initScene(canvas);
  } catch (error) {
    console.warn("3D background disabled:", error);
    canvas.style.display = "none";
  }
}

function initScene(canvasEl) {
  const renderer = new THREE.WebGLRenderer({
    canvas: canvasEl,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0b0714, 0.036);

  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 120);
  camera.position.set(0, 0, 11);

  scene.add(new THREE.AmbientLight(0x7c3aed, 1.15));

  const lightPink = new THREE.PointLight(0xec4899, 160, 70, 2);
  lightPink.position.set(7, 5, 8);
  scene.add(lightPink);

  const lightCyan = new THREE.PointLight(0x22d3ee, 120, 70, 2);
  lightCyan.position.set(-8, -5, 6);
  scene.add(lightCyan);

  const lightAmber = new THREE.PointLight(0xf59e0b, 80, 60, 2);
  lightAmber.position.set(0, 8, 4);
  scene.add(lightAmber);

  const group = new THREE.Group();
  scene.add(group);

  const matViolet = new THREE.MeshStandardMaterial({
    color: 0x8b5cf6,
    metalness: 0.78,
    roughness: 0.24,
    emissive: 0x2e1065,
    emissiveIntensity: 0.6,
  });
  const matPink = new THREE.MeshStandardMaterial({
    color: 0xec4899,
    metalness: 0.72,
    roughness: 0.28,
    emissive: 0x500724,
    emissiveIntensity: 0.55,
  });
  const matAmber = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    metalness: 0.7,
    roughness: 0.3,
    emissive: 0x451a03,
    emissiveIntensity: 0.5,
  });

  const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 1), matViolet);
  ico.position.set(-4.9, 1.3, -2);
  group.add(ico);

  const icoWire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.62, 1),
    new THREE.MeshBasicMaterial({ color: 0xc4b5fd, wireframe: true, transparent: true, opacity: 0.16 })
  );
  icoWire.position.copy(ico.position);
  group.add(icoWire);

  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.25, 0.34, 180, 22), matPink);
  knot.position.set(4.7, -0.7, -1.5);
  group.add(knot);

  const octa = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), matAmber);
  octa.position.set(0.6, 3.7, -3.6);
  group.add(octa);

  const spheres = [];
  const sphereGeometry = new THREE.SphereGeometry(0.11, 12, 12);
  for (let i = 0; i < 14; i += 1) {
    const material = new THREE.MeshBasicMaterial({
      color: i % 3 === 0 ? 0x22d3ee : i % 3 === 1 ? 0xec4899 : 0xc4b5fd,
      transparent: true,
      opacity: 0.75,
    });
    const mesh = new THREE.Mesh(sphereGeometry, material);
    group.add(mesh);
    spheres.push({
      mesh,
      phase: Math.random() * Math.PI * 2,
      radius: 3.2 + Math.random() * 4.2,
      radiusY: 2.2 + Math.random() * 3.4,
      speed: 0.1 + Math.random() * 0.22,
    });
  }

  const particleCount = 900;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 42;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 32;
    positions[i * 3 + 2] = -Math.random() * 38;
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.035,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
    })
  );
  scene.add(stars);

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener(
    "pointermove",
    (event) => {
      pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -((event.clientY / window.innerHeight) * 2 - 1);
    },
    { passive: true }
  );

  let scrollY = window.scrollY;
  window.addEventListener(
    "scroll",
    () => {
      scrollY = window.scrollY;
    },
    { passive: true }
  );

  const clock = new THREE.Clock();

  const renderFrame = () => {
    requestAnimationFrame(renderFrame);
    if (document.hidden) return;

    const time = clock.getElapsedTime();
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;

    camera.position.x = pointer.x * 1.5;
    camera.position.y = pointer.y * 0.95 + scrollY * 0.0013;
    camera.lookAt(0, 0, 0);

    group.rotation.y = time * 0.1 + pointer.x * 0.25;
    group.rotation.x = pointer.y * 0.16;
    group.position.y = Math.sin(time * 0.5) * 0.3;

    ico.rotation.x = time * 0.24;
    ico.rotation.y = time * 0.34;
    icoWire.rotation.copy(ico.rotation);

    knot.rotation.x = time * 0.18;
    knot.rotation.y = time * 0.3;

    octa.rotation.y = -time * 0.42;
    octa.rotation.z = time * 0.16;

    spheres.forEach((sphere, index) => {
      const angle = time * sphere.speed + sphere.phase;
      sphere.mesh.position.set(
        Math.cos(angle) * sphere.radius,
        Math.sin(angle * 1.25) * sphere.radiusY + Math.sin(time * 0.7 + index) * 0.4,
        -2 + Math.sin(angle) * 1.6
      );
    });

    stars.rotation.y = time * 0.014;

    renderer.render(scene, camera);
  };

  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
  };
  window.addEventListener("resize", onResize);

  if (reduceMotion) {
    renderer.render(scene, camera);
  } else {
    renderFrame();
  }
}
