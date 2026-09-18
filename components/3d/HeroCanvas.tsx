'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Detect mobile or low power
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 350 : 1200;

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 2));
    container.appendChild(renderer.domElement);

    // Group for all rotating elements
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Central Core Sphere with glowing iridescent wireframe
    const coreGeometry = new THREE.IcosahedronGeometry(1.6, isMobile ? 2 : 4);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      wireframe: true,
      roughness: 0.2,
      metalness: 0.9,
      emissive: 0x083344,
      emissiveIntensity: 0.5,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    mainGroup.add(coreMesh);

    // 2. Inner Glowing Solid Pulsing Sphere
    const innerGeometry = new THREE.SphereGeometry(1.1, 32, 32);
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      roughness: 0.4,
      metalness: 0.8,
      emissive: 0x4c1d95,
      emissiveIntensity: 0.8,
    });
    const innerMesh = new THREE.Mesh(innerGeometry, innerMaterial);
    mainGroup.add(innerMesh);

    // 3. Dual Orbital Gyro-Rings
    const ring1Geo = new THREE.TorusGeometry(2.3, 0.02, 16, 100);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.6,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    ring1.rotation.y = Math.PI / 6;
    mainGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.7, 0.015, 16, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.5,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 4;
    ring2.rotation.y = Math.PI / 4;
    mainGroup.add(ring2);

    // Add satellite nodes on the rings
    const nodeGeometry = new THREE.SphereGeometry(0.06, 16, 16);
    const nodeMaterial1 = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const nodeMaterial2 = new THREE.MeshBasicMaterial({ color: 0xc084fc });

    const satellite1 = new THREE.Mesh(nodeGeometry, nodeMaterial1);
    const satellite2 = new THREE.Mesh(nodeGeometry, nodeMaterial2);
    mainGroup.add(satellite1);
    mainGroup.add(satellite2);

    // 4. Background Interactive Particle Constellation
    const particlesGeo = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);
    const colorArray = new Float32Array(particleCount * 3);

    const color1 = new THREE.Color(0x06b6d4); // Cyan
    const color2 = new THREE.Color(0x8b5cf6); // Violet
    const color3 = new THREE.Color(0x38bdf8); // Sky blue

    for (let i = 0; i < particleCount * 3; i += 3) {
      // Distribute particles in spherical volume around the center
      const radius = 3.5 + Math.random() * 5.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      posArray[i] = radius * Math.sin(phi) * Math.cos(theta);
      posArray[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      posArray[i + 2] = radius * Math.cos(phi);

      const mixedColor = Math.random() > 0.5 ? color1 : (Math.random() > 0.5 ? color2 : color3);
      colorArray[i] = mixedColor.r;
      colorArray[i + 1] = mixedColor.g;
      colorArray[i + 2] = mixedColor.b;
    }

    particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: isMobile ? 0.035 : 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });

    const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particlesMesh);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLightCyan = new THREE.PointLight(0x06b6d4, 3, 50);
    pointLightCyan.position.set(4, 3, 5);
    scene.add(pointLightCyan);

    const pointLightViolet = new THREE.PointLight(0x8b5cf6, 3, 50);
    pointLightViolet.position.set(-4, -3, -3);
    scene.add(pointLightViolet);

    // Mouse Parallax & Inertia
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (event: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX = (event.clientX / innerWidth) * 2 - 1;
      mouseY = -(event.clientY / innerHeight) * 2 + 1;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        const touch = event.touches[0];
        mouseX = (touch.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(touch.clientY / window.innerHeight) * 2 + 1;
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    // Resize Handler
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerping
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      // Group rotation & gentle floating
      mainGroup.rotation.y = elapsedTime * 0.25 + targetX * 0.6;
      mainGroup.rotation.x = Math.sin(elapsedTime * 0.3) * 0.15 - targetY * 0.4;
      mainGroup.position.y = Math.sin(elapsedTime * 0.8) * 0.12;

      // Counter-rotate inner mesh
      innerMesh.rotation.y = -elapsedTime * 0.3;
      innerMesh.rotation.z = Math.cos(elapsedTime * 0.4) * 0.2;

      // Subtle pulse
      const pulse = 1 + Math.sin(elapsedTime * 1.5) * 0.03;
      innerMesh.scale.set(pulse, pulse, pulse);

      // Rotate orbital rings
      ring1.rotation.z = elapsedTime * 0.4;
      ring2.rotation.z = -elapsedTime * 0.35;

      // Move satellites along rings
      const angle1 = elapsedTime * 0.8;
      satellite1.position.set(
        Math.cos(angle1) * 2.3,
        Math.sin(angle1) * 2.3 * Math.sin(Math.PI / 3),
        Math.sin(angle1) * 2.3 * Math.cos(Math.PI / 3)
      );

      const angle2 = -elapsedTime * 0.7 + Math.PI;
      satellite2.position.set(
        Math.cos(angle2) * 2.7 * Math.cos(-Math.PI / 4),
        Math.sin(angle2) * 2.7,
        Math.cos(angle2) * 2.7 * Math.sin(-Math.PI / 4)
      );

      // Rotate particle cloud slowly
      particlesMesh.rotation.y = elapsedTime * 0.04;
      particlesMesh.rotation.x = Math.sin(elapsedTime * 0.02) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('resize', handleResize);

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      // Dispose geometries & materials
      coreGeometry.dispose();
      coreMaterial.dispose();
      innerGeometry.dispose();
      innerMaterial.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      nodeGeometry.dispose();
      nodeMaterial1.dispose();
      nodeMaterial2.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[420px] md:min-h-[580px] flex items-center justify-center pointer-events-auto"
      style={{ touchAction: 'none' }}
    >
      {!isMounted && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full border-2 border-cyan-500/20 border-t-cyan-400 animate-spin" />
        </div>
      )}
    </div>
  );
}
