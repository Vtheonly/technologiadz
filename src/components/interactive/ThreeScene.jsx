import React, { useEffect, useRef } from 'react';

/**
 * ThreeScene — lightweight Three.js micro-scene.
 *
 * Renders a slowly rotating wireframe icosahedron with a particle
 * halo. This is intentionally minimal: pattern #3 of "Motion & 3D
 * depth" — "WebGL / Three.js micro-scenes (used sparingly)".
 *
 * The component is fully self-contained: it lazily imports Three,
 * creates the scene/camera/renderer in a useEffect, and disposes
 * everything on unmount. It plays nicely with the rest of the
 * Tailwind-based UI by being transparent and pointer-events-none.
 *
 * Respects prefers-reduced-motion: when reduced motion is requested,
 * the scene renders a static frame and skips the animation loop.
 */
export const ThreeScene = ({ className = '' }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let frame = 0;
    let renderer, scene, camera, mesh, particles;
    let disposed = false;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const init = async () => {
      const THREE = await import('three');

      const width = mount.clientWidth || 400;
      const height = mount.clientHeight || 400;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.z = 4;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      mount.appendChild(renderer.domElement);

      // Wireframe icosahedron — primary visual.
      const geo = new THREE.IcosahedronGeometry(1.2, 1);
      const mat = new THREE.MeshBasicMaterial({
        color: 0x00f2fe,
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      });
      mesh = new THREE.Mesh(geo, mat);
      scene.add(mesh);

      // Particle halo — soft depth.
      const pCount = 80;
      const positions = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        const r = 2 + Math.random() * 1.2;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi);
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0xab1dfe,
        size: 0.04,
        transparent: true,
        opacity: 0.6,
      });
      particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      if (prefersReduced) {
        renderer.render(scene, camera);
        return;
      }

      const animate = () => {
        if (disposed) return;
        frame = requestAnimationFrame(animate);
        mesh.rotation.x += 0.0025;
        mesh.rotation.y += 0.004;
        particles.rotation.y -= 0.0015;
        particles.rotation.x += 0.0008;
        renderer.render(scene, camera);
      };
      animate();
    };

    init();

    const onResize = () => {
      if (!renderer || !mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      }
      if (mesh) mesh.geometry.dispose();
      if (particles) particles.geometry.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden
      className={`pointer-events-none ${className}`}
    />
  );
};
