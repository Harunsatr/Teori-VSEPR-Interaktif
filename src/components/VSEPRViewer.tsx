import { useRef, useEffect } from 'react';
import * as THREE from 'three';

interface VSEPRViewerProps {
  showLonePairs: boolean;
  showRepulsion: boolean;
}

export const VSEPRViewer = ({ showLonePairs, showRepulsion }: VSEPRViewerProps) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf8fafc);

    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(400, 400);
    mountRef.current.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const light = new THREE.DirectionalLight(0xffffff, 0.8);
    light.position.set(5, 5, 5);
    scene.add(light);

    const central = new THREE.Mesh(
      new THREE.SphereGeometry(0.4, 32, 32),
      new THREE.MeshPhongMaterial({ color: 0xff6b6b })
    );
    scene.add(central);

    const positions: number[][] = [[2, 0, 0], [-1, 1.7, 0], [-1, -1.7, 0]];

    positions.forEach(pos => {
      const electron = new THREE.Mesh(
        new THREE.SphereGeometry(0.25, 32, 32),
        new THREE.MeshPhongMaterial({ color: 0x4ecdc4 })
      );
      electron.position.set(pos[0], pos[1], pos[2]);
      scene.add(electron);
    });

    if (showLonePairs) {
      const lone = new THREE.Mesh(
        new THREE.SphereGeometry(0.3, 32, 32),
        new THREE.MeshPhongMaterial({ color: 0xffd93d, transparent: true, opacity: 0.8 })
      );
      lone.position.set(0, -2, 0);
      scene.add(lone);
    }

    if (showRepulsion) {
      positions.forEach((p1, i) => {
        positions.slice(i + 1).forEach(p2 => {
          const arrow = new THREE.ArrowHelper(
            new THREE.Vector3(1, 0, 0),
            new THREE.Vector3((p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2, (p1[2] + p2[2]) / 2),
            0.5,
            0xff4757,
            0.2,
            0.2
          );
          scene.add(arrow);
        });
      });
    }

    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      central.rotation.y += 0.01;
      renderer.render(scene, camera);
    };
    animate();

    const currentMount = mountRef.current;

    return () => {
      cancelAnimationFrame(animationId);
      if (currentMount && renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [showLonePairs, showRepulsion]);

  return <div ref={mountRef} className="flex items-center justify-center" />;
};
