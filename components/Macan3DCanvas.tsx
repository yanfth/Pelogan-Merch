"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import macan3d from "./Assets/Macan3d.png";

export function Macan3DCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 260;
    const height = container.clientHeight || 260;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.z = 5.2;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Pencahayaan studio untuk efek kilap 3D
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa5f3fc, 1.8);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load(macan3d.src);
    texture.colorSpace = THREE.SRGBColorSpace;

    const group = new THREE.Group();
    const geometry = new THREE.PlaneGeometry(2.8, 2.8);

    const material = new THREE.MeshPhysicalMaterial({
      map: texture,
      transparent: true,
      alphaTest: 0.15,
      side: THREE.FrontSide,
      metalness: 0.25,
      roughness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });

    // Face depan
    const frontMesh = new THREE.Mesh(geometry, material);
    frontMesh.position.z = 0.01;
    group.add(frontMesh);

    // Face belakang
    const backMesh = new THREE.Mesh(geometry, material);
    backMesh.position.z = -0.01;
    backMesh.rotation.y = Math.PI;
    group.add(backMesh);

    scene.add(group);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      group.rotation.y = elapsed * 1.1; // Berputar 360 derajat kontinu
      group.position.y = Math.sin(elapsed * 2) * 0.06; // Melayang halus
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 260;
      const h = container.clientHeight || 260;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-52 w-52 md:h-64 md:w-64 drop-shadow-[0_14px_28px_rgba(0,0,0,0.65)]"
      aria-label="Macan 3D"
    />
  );
}
