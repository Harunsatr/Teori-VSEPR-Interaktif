import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { geometryData } from '../data/geometryData';

interface MoleculeViewerProps {
  moleculeKey: string;
}

export const MoleculeViewer = ({ moleculeKey }: MoleculeViewerProps) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf8fafc);

    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
    camera.position.set(4, 3, 6);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(400, 400);
    mountRef.current.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const light = new THREE.DirectionalLight(0xffffff, 0.6);
    light.position.set(5, 5, 5);
    scene.add(light);

    const group = new THREE.Group();

    const geometry = geometryData[moleculeKey];

    const centralAtom = new THREE.Mesh(
      new THREE.SphereGeometry(0.5, 32, 32),
      new THREE.MeshPhongMaterial({ color: 0xff6b6b, shininess: 100 })
    );
    group.add(centralAtom);

    geometry.positions.forEach(pos => {
      const atom = new THREE.Mesh(
        new THREE.SphereGeometry(0.35, 32, 32),
        new THREE.MeshPhongMaterial({ color: 0x4ecdc4, shininess: 100 })
      );
      atom.position.set(pos[0], pos[1], pos[2]);
      group.add(atom);

      const dir = new THREE.Vector3(pos[0], pos[1], pos[2]);
      const len = dir.length();
      const bond = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.1, len, 8),
        new THREE.MeshPhongMaterial({ color: 0x888888 })
      );
      bond.position.copy(dir.multiplyScalar(0.5));
      bond.lookAt(new THREE.Vector3(pos[0], pos[1], pos[2]));
      bond.rotateX(Math.PI / 2);
      group.add(bond);
    });

    if (geometry.lonePairs && geometry.lonePairs.length > 0) {
      geometry.lonePairs.forEach(pos => {
        const lonePair = new THREE.Mesh(
          new THREE.SphereGeometry(0.4, 32, 32),
          new THREE.MeshPhongMaterial({
            color: 0xffd93d,
            transparent: true,
            opacity: 0.7
          })
        );
        lonePair.position.set(pos[0], pos[1], pos[2]);
        group.add(lonePair);
      });
    }

    scene.add(group);

    let time = 0;
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      time += 0.005;
      group.rotation.y = time;
      group.rotation.x = Math.sin(time * 0.5) * 0.2;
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
  }, [moleculeKey]);

  return <div ref={mountRef} className="flex items-center justify-center" />;
};
