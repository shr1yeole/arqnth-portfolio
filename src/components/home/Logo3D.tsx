"use client";

import { useEffect, useRef, useState, memo } from "react";
import * as THREE from "three";
import ArqnthLogo from "@/components/ui/ArqnthLogo";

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

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.8);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // --- Studio Caustic & Glass Lighting ---
    // 1. Warm ambient bounce
    const ambientLight = new THREE.AmbientLight(0xfffbf5, 1.4);
    scene.add(ambientLight);

    // 2. High-intensity key directional light (produces sharp glass specular lines)
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.0);
    keyLight.position.set(5.0, 6.5, 6.0);
    scene.add(keyLight);

    // 3. Cool fill light for subtle chromatic refraction
    const fillLight = new THREE.DirectionalLight(0xbfdbfe, 1.3);
    fillLight.position.set(-5.5, -3.5, 4.0);
    scene.add(fillLight);

    // 4. Interactive dynamic cursor light (creates animated reflections through the glass prism)
    const cursorLight = new THREE.PointLight(0xffffff, 4.2, 14, 1.2);
    cursorLight.position.set(0, 0, 3.2);
    scene.add(cursorLight);

    // 5. Backlight rim (illuminates the frosted interior and internal caustics)
    const rimLight = new THREE.PointLight(0xa5cbf5, 2.6, 10, 1.4);
    rimLight.position.set(0, 0, -3.0);
    scene.add(rimLight);

    // --- 3D Logo Monolith Construction ---
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const modelGroup = new THREE.Group();
    rootGroup.add(modelGroup);

    // Texture Loader
    const textureLoader = new THREE.TextureLoader();
    const logoAspect = 488 / 743;
    const modelHeight = 4.2;
    const modelWidth = modelHeight * logoAspect; // ~2.758
    const planeGeo = new THREE.PlaneGeometry(modelWidth, modelHeight, 1, 1);

    // Textures
    const logoTexture = textureLoader.load("/logo-white.png", (tex) => {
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
    const shadowGeo = new THREE.PlaneGeometry(modelWidth * 1.7, modelHeight * 1.45);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.position.set(0, -0.22, -0.5);
    rootGroup.add(shadowMesh);

    // --- 1. GLASSMORPHIC BACKING MONOLITH TABLET ---
    // Smooth rounded beveled crystal glass plate that floats directly behind the logo
    const plateW = modelWidth * 1.28;
    const plateH = modelHeight * 1.16;
    const plateRadius = 0.22;
    const plateShape = new THREE.Shape();
    const px = -plateW / 2;
    const py = -plateH / 2;

    plateShape.moveTo(px + plateRadius, py);
    plateShape.lineTo(px + plateW - plateRadius, py);
    plateShape.quadraticCurveTo(px + plateW, py, px + plateW, py + plateRadius);
    plateShape.lineTo(px + plateW, py + plateH - plateRadius);
    plateShape.quadraticCurveTo(px + plateW, py + plateH, px + plateW - plateRadius, py + plateH);
    plateShape.lineTo(px + plateRadius, py + plateH);
    plateShape.quadraticCurveTo(px, py + plateH, px, py + plateH - plateRadius);
    plateShape.lineTo(px, py + plateRadius);
    plateShape.quadraticCurveTo(px, py, px + plateRadius, py);

    const plateExtrudeSettings = {
      depth: 0.07,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.035,
      bevelThickness: 0.035,
    };
    const glassPlateGeo = new THREE.ExtrudeGeometry(plateShape, plateExtrudeSettings);
    glassPlateGeo.center();

    // Pure frosted architectural crystal glass material
    const glassPlateMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.91,
      opacity: 0.82,
      transparent: true,
      roughness: 0.17,
      ior: 1.52,
      thickness: 0.75,
      specularIntensity: 1.0,
      specularColor: new THREE.Color(0xffffff),
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      attenuationColor: new THREE.Color(0xdceeff),
      attenuationDistance: 1.1,
      reflectivity: 0.92,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const glassPlateMesh = new THREE.Mesh(glassPlateGeo, glassPlateMat);
    glassPlateMesh.position.set(0, 0, -0.06);
    modelGroup.add(glassPlateMesh);

    // Beveled crystal edge highlight wireframe (characteristic of glassmorphic borders)
    const glassEdgesGeo = new THREE.EdgesGeometry(glassPlateGeo, 28);
    const glassEdgesMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.38,
      linewidth: 1,
    });
    const glassEdgesLine = new THREE.LineSegments(glassEdgesGeo, glassEdgesMat);
    glassPlateMesh.add(glassEdgesLine);

    // --- 2. 3D FROSTED CRYSTAL LOGO RELIEF ---
    // Front Face (Polished & Frosted Optical Glass with beveled normal prism)
    const frontMat = new THREE.MeshPhysicalMaterial({
      map: logoTexture,
      normalMap: normalTexture,
      normalScale: new THREE.Vector2(2.2, 2.2),
      roughness: 0.2,
      metalness: 0.1,
      transmission: 0.88,
      ior: 1.5,
      thickness: 0.85,
      clearcoat: 1.0,
      clearcoatRoughness: 0.07,
      reflectivity: 0.9,
      specularIntensity: 1.0,
      attenuationColor: new THREE.Color(0xecf4ff),
      attenuationDistance: 0.9,
      transparent: true,
      alphaTest: 0.08,
      side: THREE.FrontSide,
      depthWrite: true,
    });

    // Back Face (Interior Frosted Silica Reflection)
    const backMat = new THREE.MeshPhysicalMaterial({
      map: logoTexture,
      normalMap: normalTexture,
      normalScale: new THREE.Vector2(-2.2, 2.2),
      roughness: 0.3,
      metalness: 0.08,
      transmission: 0.84,
      ior: 1.48,
      thickness: 0.7,
      clearcoat: 0.5,
      clearcoatRoughness: 0.15,
      transparent: true,
      alphaTest: 0.08,
      side: THREE.BackSide,
      depthWrite: true,
    });

    // Internal Core Slices (Volumetric frosted glass body)
    const coreMat = new THREE.MeshPhysicalMaterial({
      map: logoTexture,
      color: 0xf8fbff,
      roughness: 0.26,
      transmission: 0.82,
      metalness: 0.06,
      ior: 1.48,
      thickness: 0.6,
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

      // Cursor light dynamically illuminates glass surface normals and caustics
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
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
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
      shadowMesh.position.y = -0.22 + floatY * 0.35;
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
      glassPlateGeo.dispose();
      glassEdgesGeo.dispose();
      shadowGeo.dispose();
      frontMat.dispose();
      backMat.dispose();
      coreMat.dispose();
      glassPlateMat.dispose();
      glassEdgesMat.dispose();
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
            <ArqnthLogo className="h-64 sm:h-80 md:h-[28rem] lg:h-[32rem] w-auto max-h-[75vh]" invert={true} />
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
        title="Interactive 3D Glassmorphic Monolith — Drag to rotate in 3D, click to enter"
      />

      {/* Glassmorphic Interactive Guidance Micro-badge */}
      <div
        className={`absolute -bottom-10 md:-bottom-12 left-1/2 -translate-x-1/2 pointer-events-none transition-all duration-500 whitespace-nowrap text-center ${
          isLoaded ? "opacity-90 translate-y-0" : "opacity-0 translate-y-2"
        }`}
      >
        <div className="inline-flex items-center gap-2.5 font-mono text-[9px] md:text-[11px] uppercase tracking-[0.24em] text-white/90 bg-white/10 backdrop-blur-2xl px-5 py-2 rounded-full border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.8)] animate-pulse" />
          <span>{isDragging ? "Rotating Glass Monolith" : "Drag to rotate 3D • Click to enter"}</span>
        </div>
      </div>
    </div>
  );
});

export default Logo3D;
