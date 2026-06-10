"use client";

import { useEffect, useRef } from "react";
import type * as THREE_TYPES from "three";

export function TrustLattice() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let frameId: number;
    let cleanupFn: (() => void) | null = null;

    import("three").then((THREE) => {
      if (!mount) return;

      const W = mount.clientWidth;
      const H = mount.clientHeight;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(46, W / H, 0.1, 100);
      camera.position.set(0, 0, 17);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(W, H);
      renderer.setClearColor(0x000000, 0);
      mount.appendChild(renderer.domElement);

      const root = new THREE.Group();
      scene.add(root);

      const ACCENT = new THREE.Color("#4F6EF7");
      const IDLE = new THREE.Color("#2a2f45");

      // Build nodes
      const nodes: THREE_TYPES.Vector3[] = [];
      const LAYERS = 5;
      const PER_LAYER = 9;

      for (let l = 0; l < LAYERS; l++) {
        const z = (l - (LAYERS - 1) / 2) * 1.4;
        const radius = 3.0 + Math.sin(l * 0.9) * 0.6;
        for (let i = 0; i < PER_LAYER; i++) {
          const a = (i / PER_LAYER) * Math.PI * 2 + l * 0.5;
          const jitter = (Math.random() - 0.5) * 1.1;
          nodes.push(
            new THREE.Vector3(
              Math.cos(a) * (radius + jitter),
              Math.sin(a) * (radius + jitter) * 0.62 + (Math.random() - 0.5) * 1.2,
              z + (Math.random() - 0.5) * 0.8
            )
          );
        }
      }
      // Spine nodes
      for (let s = 0; s < 5; s++) {
        nodes.push(
          new THREE.Vector3(
            (s - 2) * 1.7,
            (Math.random() - 0.5) * 0.6,
            (Math.random() - 0.5) * 0.6
          )
        );
      }

      // Build edges
      const edges: [number, number][] = [];
      for (let i = 0; i < nodes.length; i++) {
        const dists = nodes
          .map((n, j) => ({ j, d: i === j ? Infinity : nodes[i].distanceTo(n) }))
          .sort((a, b) => a.d - b.d);
        const k = 2 + Math.floor(Math.random() * 2);
        for (let n = 0; n < k; n++) {
          const jj = dists[n].j;
          if (jj > i && dists[n].d < 5.5) edges.push([i, jj]);
        }
      }

      // Line segments
      const linePositions: number[] = [];
      for (const [a, b] of edges) {
        linePositions.push(nodes[a].x, nodes[a].y, nodes[a].z);
        linePositions.push(nodes[b].x, nodes[b].y, nodes[b].z);
      }
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
      const lineMat = new THREE.LineBasicMaterial({ color: 0x1f2433, transparent: true, opacity: 0.55 });
      root.add(new THREE.LineSegments(lineGeo, lineMat));

      // Node point sprite
      const spriteCanvas = document.createElement("canvas");
      spriteCanvas.width = spriteCanvas.height = 64;
      const g = spriteCanvas.getContext("2d")!;
      const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.4, "rgba(255,255,255,0.85)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = grad;
      g.beginPath();
      g.arc(32, 32, 32, 0, Math.PI * 2);
      g.fill();
      const sprite = new THREE.CanvasTexture(spriteCanvas);

      const ptPositions: number[] = [];
      const ptColors: number[] = [];
      for (const n of nodes) {
        ptPositions.push(n.x, n.y, n.z);
        ptColors.push(IDLE.r, IDLE.g, IDLE.b);
      }
      const ptGeo = new THREE.BufferGeometry();
      ptGeo.setAttribute("position", new THREE.Float32BufferAttribute(ptPositions, 3));
      const colorAttr = new THREE.Float32BufferAttribute(ptColors, 3);
      ptGeo.setAttribute("color", colorAttr);

      const ptMat = new THREE.PointsMaterial({
        size: 0.42,
        map: sprite,
        vertexColors: true,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const points = new THREE.Points(ptGeo, ptMat);
      root.add(points);

      // Charge-based activation
      const charge = new Float32Array(nodes.length);
      let nextFire = Date.now() + 2000;
      const spineStart = LAYERS * PER_LAYER;

      function updateColors() {
        const col = ptGeo.getAttribute("color") as THREE_TYPES.BufferAttribute;
        const tmp = new THREE.Color();
        for (let i = 0; i < nodes.length; i++) {
          tmp.lerpColors(IDLE, ACCENT, Math.min(1, charge[i]));
          col.setXYZ(i, tmp.r, tmp.g, tmp.b);
        }
        col.needsUpdate = true;
      }

      function tick() {
        const now = Date.now();
        if (now >= nextFire) {
          const spineIdx = spineStart + Math.floor(Math.random() * 5);
          charge[spineIdx] = 1.0;
          nextFire = now + 1800 + Math.random() * 1200;
        }
        for (const [a, b] of edges) {
          if (charge[a] > 0.35 && charge[b] < charge[a] * 0.7) charge[b] = charge[a] * 0.78;
          if (charge[b] > 0.35 && charge[a] < charge[b] * 0.7) charge[a] = charge[b] * 0.78;
        }
        for (let i = 0; i < charge.length; i++) charge[i] *= 0.97;
        updateColors();

        root.rotation.y += 0.003;
        root.rotation.x = Math.sin(root.rotation.y * 0.3) * 0.08;
        renderer.render(scene, camera);
        frameId = requestAnimationFrame(tick);
      }
      tick();

      const ro = new ResizeObserver(() => {
        if (!mount) return;
        const w = mount.clientWidth;
        const h = mount.clientHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      });
      ro.observe(mount);

      cleanupFn = () => {
        cancelAnimationFrame(frameId);
        ro.disconnect();
        renderer.dispose();
        lineGeo.dispose();
        ptGeo.dispose();
        ptMat.dispose();
        lineMat.dispose();
        sprite.dispose();
        if (renderer.domElement.parentNode === mount) {
          mount.removeChild(renderer.domElement);
        }
      };
    });

    return () => {
      if (cleanupFn) cleanupFn();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" />;
}
