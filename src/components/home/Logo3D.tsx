"use client";

import { useEffect, useRef, useState, memo } from "react";
import Image from "next/image";
import * as THREE from "three";

interface Logo3DProps {
  className?: string;
  onEnterStudio?: () => void;
}

const Logo3D = memo(function Logo3D({ className = "", onEnterStudio }: Logo3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Keep latest callback in ref so Three.js initialization never re-runs on prop changes
  const onEnterStudioRef = useRef(onEnterStudio);
  useEffect(() => {
    onEnterStudioRef.current = onEnterStudio;
  }, [onEnterStudio]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId: number;
    let isDisposed = false;

    // --- Scene & Camera Setup ---
    const scene = new THREE.Scene();

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);

    // Responsive Camera Fitting: centers the logo dead in the middle of the viewport.
    // Mobile stays perfectly the same as now, while laptop and computer screens scale down
    // to a refined, modest size like before so it never looks too big on large displays.
    const updateCameraDistance = (w: number, h: number) => {
      const aspect = w / h;
      camera.aspect = aspect;

      const halfFovRad = THREE.MathUtils.degToRad(camera.fov / 2);
      const tanHalfFov = Math.tan(halfFovRad);

      // Model bounding radius during complete 3D pitch/yaw rotation (half diagonal ~1.71)
      const safeRadius = 1.75;

      const reqZ_h = safeRadius / tanHalfFov;
      const reqZ_w = safeRadius / (tanHalfFov * aspect);

      let targetZ: number;
      if (aspect < 1) {
        // MOBILE & PORTRAIT: Exactly the same as now (retained perfectly)
        targetZ = Math.max(reqZ_h, reqZ_w) * 1.42;
      } else {
        // BIGGER LAPTOP & COMPUTER SCREENS:
        // Scaled back so the logo looks refined, modest, and small like before
        const desktopPadding = Math.min(2.15, 1.6 + (aspect - 1) * 0.45);
        targetZ = Math.max(reqZ_h, reqZ_w) * desktopPadding;
      }

      camera.position.set(0, 0, targetZ);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    };

    updateCameraDistance(width, height);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // --- Architectural Studio Lighting ---
    // 1. Crisp ambient illumination
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    // 2. High-angle architectural key light (creates crisp top/side specular reflections)
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.0);
    keyLight.position.set(4.5, 6.0, 5.5);
    scene.add(keyLight);

    // 3. Cool secondary rim / fill light
    const fillLight = new THREE.DirectionalLight(0xdde8f2, 1.5);
    fillLight.position.set(-5.0, -3.0, 3.5);
    scene.add(fillLight);

    // 4. Interactive dynamic cursor light (tracks mouse across 3D coordinates for rich specular sheen)
    const cursorLight = new THREE.PointLight(0xffffff, 4.2, 14, 1.2);
    cursorLight.position.set(0, 0, 3.0);
    scene.add(cursorLight);

    // 5. Backlight rim
    const rimLight = new THREE.PointLight(0xffffff, 2.6, 10, 1.5);
    rimLight.position.set(0, 0, -2.5);
    scene.add(rimLight);

    // --- 3D Logo Monolith Construction ---
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const modelGroup = new THREE.Group();
    rootGroup.add(modelGroup);

    // Texture Loader
    const textureLoader = new THREE.TextureLoader();
    const logoAspect = 488 / 743;
    const modelHeight = 2.85;
    const modelWidth = modelHeight * logoAspect; // ~1.87
    const planeGeo = new THREE.PlaneGeometry(modelWidth, modelHeight, 1, 1);

    // Textures
    const logoTexture = textureLoader.load("/logo-dark.png", (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      tex.generateMipmaps = true;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      setIsLoaded(true);
    });

    const normalTexture = textureLoader.load("/logo-normal.png", (tex) => {
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      tex.generateMipmaps = true;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
    });

    const shadowTexture = textureLoader.load("/logo-shadow.png");

    // Contact Shadow Plane (Suspended dynamic shadow)
    const shadowGeo = new THREE.PlaneGeometry(modelWidth * 1.5, modelHeight * 1.3);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.position.set(0, -0.15, -0.4);
    rootGroup.add(shadowMesh);

    // Front Face Material (Monolithic dark slate / anodized architectural finish)
    const frontMat = new THREE.MeshPhysicalMaterial({
      map: logoTexture,
      normalMap: normalTexture,
      normalScale: new THREE.Vector2(1.8, 1.8),
      roughness: 0.28,
      metalness: 0.35,
      clearcoat: 0.65,
      clearcoatRoughness: 0.16,
      reflectivity: 0.9,
      transparent: true,
      alphaTest: 0.08,
      side: THREE.FrontSide,
      depthWrite: true,
    });

    // Back Face Material
    const backMat = new THREE.MeshPhysicalMaterial({
      map: logoTexture,
      normalMap: normalTexture,
      normalScale: new THREE.Vector2(-1.8, 1.8),
      roughness: 0.35,
      metalness: 0.3,
      clearcoat: 0.4,
      clearcoatRoughness: 0.22,
      transparent: true,
      alphaTest: 0.08,
      side: THREE.BackSide,
      depthWrite: true,
    });

    // Internal Solid Slices (Creates dense, tangible physical thickness)
    const coreMat = new THREE.MeshStandardMaterial({
      map: logoTexture,
      color: 0xffffff,
      roughness: 0.4,
      metalness: 0.3,
      transparent: true,
      alphaTest: 0.08,
      side: THREE.DoubleSide,
      depthWrite: true,
    });

    // Generate Volumetric Extrusion Layers (48 layers along Z-axis)
    const totalDepth = 0.26;
    const sliceCount = 48;
    const halfDepth = totalDepth / 2;

    for (let i = 0; i < sliceCount; i++) {
      const z = -halfDepth + (i / (sliceCount - 1)) * totalDepth;
      let mat = coreMat;
      if (i === sliceCount - 1) mat = frontMat;
      else if (i === 0) mat = backMat;

      const slice = new THREE.Mesh(planeGeo, mat);
      slice.position.z = z;
      modelGroup.add(slice);
    }

    // --- Interactive Physics & Controls ---
    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;
    let velX = 0;
    let velY = 0;

    let dragging = false;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let dragDistance = 0;

    const clock = new THREE.Clock();

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;

      // Normalized coordinates [-1, 1]
      const nx = (clientX / rect.width) * 2 - 1;
      const ny = -(clientY / rect.height) * 2 + 1;

      mouseX = nx;
      mouseY = ny;

      // Cursor light dynamically illuminates logo surface normals
      cursorLight.position.x = nx * 3.8;
      cursorLight.position.y = ny * 3.8;

      if (dragging) {
        const deltaX = (e.clientX - lastPointerX) * 0.009;
        const deltaY = (e.clientY - lastPointerY) * 0.009;

        velX = deltaY;
        velY = deltaX;

        currentRotX += deltaY;
        currentRotY += deltaX;

        lastPointerX = e.clientX;
        lastPointerY = e.clientY;

        const totalDist = Math.hypot(e.clientX - pointerStartX, e.clientY - pointerStartY);
        dragDistance = Math.max(dragDistance, totalDist);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      setIsDragging(true);
      pointerStartX = e.clientX;
      pointerStartY = e.clientY;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      dragDistance = 0;
      velX = 0;
      velY = 0;
    };

    const onPointerUp = () => {
      dragging = false;
      setIsDragging(false);
    };

    const onClick = (e: MouseEvent) => {
      e.stopPropagation();
      // If user clicked or tapped with minimal dragging, trigger smooth transition
      if (dragDistance < 7 && onEnterStudioRef.current) {
        onEnterStudioRef.current();
      }
    };

    const onPointerLeave = () => {
      dragging = false;
      setIsDragging(false);
      mouseX = 0;
      mouseY = 0;
    };

    // Attach listeners
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("click", onClick);
    window.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointerleave", onPointerLeave);

    // Responsive Resize Handler
    const handleResize = () => {
      if (!container || isDisposed) return;
      const newW = container.clientWidth || 500;
      const newH = container.clientHeight || 500;
      updateCameraDistance(newW, newH);
      renderer.setSize(newW, newH);
    };
    window.addEventListener("resize", handleResize);

    // --- 60FPS Render Loop ---
    const render = () => {
      if (isDisposed) return;
      animationFrameId = requestAnimationFrame(render);

      const elapsedTime = clock.getElapsedTime();

      // Architectural levitation (harmonic vertical float & subtle tilt)
      const floatY = Math.sin(elapsedTime * 1.5) * 0.08;
      const floatRotZ = Math.sin(elapsedTime * 0.9) * 0.02;

      modelGroup.position.y = floatY;
      shadowMesh.position.y = -0.2 + floatY * 0.35;
      const shadowScale = 1.0 - floatY * 0.25;
      shadowMesh.scale.set(shadowScale, shadowScale, 1);

      if (!dragging) {
        // Inertia decay on release
        velX *= 0.92;
        velY *= 0.92;
        currentRotX += velX;
        currentRotY += velY;

        // Smooth mouse parallax tilt (up to ±30 degrees)
        targetRotX = -mouseY * 0.5;
        targetRotY = mouseX * 0.7;

        currentRotX += (targetRotX - currentRotX) * 0.06;
        currentRotY += (targetRotY - currentRotY) * 0.06;
      }

      modelGroup.rotation.x = currentRotX;
      modelGroup.rotation.y = currentRotY;
      modelGroup.rotation.z = floatRotZ;

      renderer.render(scene, camera);
    };

    render();

    // --- Teardown & Resource Disposal ---
    return () => {
      isDisposed = true;
      cancelAnimationFrame(animationFrameId);

      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("click", onClick);
      window.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", handleResize);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      planeGeo.dispose();
      shadowGeo.dispose();
      frontMat.dispose();
      backMat.dispose();
      coreMat.dispose();
      shadowMat.dispose();
      logoTexture.dispose();
      normalTexture.dispose();
      shadowTexture.dispose();
      renderer.dispose();
    };
  }, []); // Run Three.js setup once on mount; never re-run

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* 2D Fallback / Loading Placeholder to prevent flash */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-500">
          <div className="drop-shadow-[0_12px_40px_rgba(0,0,0,0.65)]">
            <Image
              src="/logo-dark.png"
              alt="ARQ Nth DESIGNS"
              width={488}
              height={743}
              className="h-44 sm:h-56 md:h-64 lg:h-72 w-auto object-contain"
              priority
            />
          </div>
        </div>
      )}

      {/* 3D WebGL Canvas Viewport */}
      <div
        ref={containerRef}
        className={`w-full h-full cursor-grab active:cursor-grabbing touch-none transition-opacity duration-700 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
        style={{ touchAction: "none" }}
        title="Interactive 3D Architectural Monolith — Click to enter"
      />

      {/* Interactive Guidance Micro-badge */}
      <div
        className={`absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 pointer-events-none transition-all duration-500 whitespace-nowrap text-center z-30 ${
          isLoaded ? "opacity-85 translate-y-0" : "opacity-0 translate-y-2"
        }`}
      >
        <div className="inline-flex items-center gap-2 font-mono text-[9px] md:text-[11px] uppercase tracking-[0.24em] text-white/90 bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/15 shadow-xl">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Click to enter</span>
        </div>
      </div>
    </div>
  );
});

export default Logo3D;
