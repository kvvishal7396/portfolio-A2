"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import Link from "next/link";
import { ArrowUpRight, Github, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

type SceneId =
  | "worldquant"
  | "codelens"
  | "llm"
  | "algoscope"
  | "systems";

type ShowcaseItem = {
  id: SceneId;
  label: string;
  title: string;
  subtitle: string;
  metric: string;
  accent: string;
  live?: string;
  github?: string;
  privateRepo?: boolean;
};

const ITEMS: ShowcaseItem[] = [
  {
    id: "worldquant",
    label: "WorldQuant 3D",
    title: "WorldQuant BRAIN Engine",
    subtitle:
      "3D alpha surface manifold with 10 isolated regional nodes and correlation-hygiene rings.",
    metric: "103 Alphas · 10 Regions · Sharpe 1.58–3.00",
    accent: "#2dd4bf",
    privateRepo: true,
  },
  {
    id: "codelens",
    label: "CodeLens 3D",
    title: "CodeLens — Vision to Code",
    subtitle:
      "A scanning beam extracts syntax blocks from a screenshot plane and streams runnable code into a Monaco + Judge0 sandbox.",
    metric: "Gemini Vision · 12 Languages · 1-Click AI Fix",
    accent: "#a855f7",
    live: "https://codelens-seven-alpha.vercel.app",
    github: "https://github.com/kvvishal7396/codelens",
  },
  {
    id: "llm",
    label: "LLM Embeddings 3D",
    title: "LLM Pipeline Explorer",
    subtitle:
      "Interactive 3D PCA embedding clusters showing token neighborhoods and cosine-similarity edges.",
    metric: "Tokenizer · 64-Dim Vectors · 3D PCA",
    accent: "#38bdf8",
    live: "https://llm-pipeline-explorer-orcin.vercel.app",
    github: "https://github.com/kvvishal7396/llm-pipeline-explorer",
  },
  {
    id: "algoscope",
    label: "AlgoScope 3D",
    title: "AlgoScope Visualizer",
    subtitle:
      "Live animated 3D sorting bars paired with a connected pathfinding graph overhead.",
    metric: "React 19 · Vite 7 · Live Animations",
    accent: "#60a5fa",
    live: "https://algo-scope-virid.vercel.app",
    github: "https://github.com/kvvishal7396/AlgoScope",
  },
  {
    id: "systems",
    label: "Systems 3D",
    title: "Digital Detective 8470",
    subtitle:
      "Network topology cube representing CLI, OS, binary data, Git, and packet routing across 9 missions.",
    metric: "9 Missions · NST Bangalore",
    accent: "#4ade80",
    github: "https://github.com/kvvishal7396/digital-detective-8470",
  },
];

function buildSceneContent(id: SceneId, group: THREE.Group) {
  const updaters: Array<(t: number) => void> = [];

  if (id === "worldquant") {
    // Undulating alpha surface mesh
    const geo = new THREE.PlaneGeometry(6.5, 4.5, 28, 20);
    geo.rotateX(-Math.PI / 2.2);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const baseY = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) {
      baseY[i] = pos.getY(i);
    }

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x2dd4bf,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const surfaceMat = new THREE.MeshStandardMaterial({
      color: 0x0f766e,
      emissive: 0x042f2e,
      metalness: 0.4,
      roughness: 0.35,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
    });

    const solid = new THREE.Mesh(geo, surfaceMat);
    const wire = new THREE.Mesh(geo, wireMat);
    group.add(solid, wire);

    // 10 isolated region satellite nodes on rings
    const ringGeo = new THREE.TorusGeometry(2.6, 0.015, 8, 80);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.35,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.6;
    group.add(ring);

    const nodes: THREE.Mesh[] = [];
    const nodeGeo = new THREE.SphereGeometry(0.11, 16, 16);
    const colors = [
      0x2dd4bf, 0x38bdf8, 0x22c55e, 0xeab308, 0xf97316,
      0xa855f7, 0x60a5fa, 0x34d399, 0x06b6d4, 0x10b981,
    ];
    for (let i = 0; i < 10; i++) {
      const m = new THREE.Mesh(
        nodeGeo,
        new THREE.MeshStandardMaterial({
          color: colors[i],
          emissive: colors[i],
          emissiveIntensity: 0.8,
        })
      );
      nodes.push(m);
      group.add(m);
    }

    updaters.push((t) => {
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const z = pos.getZ(i);
        const wave =
          Math.sin(x * 0.9 + t * 1.4) * 0.35 +
          Math.cos(z * 1.1 + t * 1.1) * 0.28 +
          Math.sin((x + z) * 0.6 - t * 0.9) * 0.18;
        pos.setY(i, baseY[i] + wave);
      }
      pos.needsUpdate = true;
      geo.computeVertexNormals();

      nodes.forEach((n, i) => {
        const angle = (i / 10) * Math.PI * 2 + t * 0.35;
        n.position.set(
          Math.cos(angle) * 2.6,
          0.6 + Math.sin(t * 2 + i) * 0.22,
          Math.sin(angle) * 2.6
        );
      });
    });
  } else if (id === "codelens") {
    // Left: Screenshot plane
    const leftFrame = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 2.7, 0.08),
      new THREE.MeshStandardMaterial({
        color: 0x1e1b4b,
        emissive: 0x1e1b4b,
        transparent: true,
        opacity: 0.85,
        roughness: 0.3,
      })
    );
    leftFrame.position.set(-1.9, 0, 0);
    leftFrame.rotation.y = 0.28;
    group.add(leftFrame);

    // Code lines on screenshot
    const barColors = [0xc084fc, 0x38bdf8, 0x4ade80, 0xfbbf24, 0x94a3b8, 0xa78bfa];
    for (let i = 0; i < 6; i++) {
      const w = 1.1 + ((i * 37) % 6) * 0.1;
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(w, 0.14, 0.04),
        new THREE.MeshStandardMaterial({
          color: barColors[i],
          emissive: barColors[i],
          emissiveIntensity: 0.45,
        })
      );
      bar.position.set(-0.2 + (1.6 - w) * -0.25, 0.85 - i * 0.34, 0.07);
      leftFrame.add(bar);
    }

    // Scanning beam sweeping up and down the screenshot
    const scanner = new THREE.Mesh(
      new THREE.BoxGeometry(2.45, 0.08, 0.16),
      new THREE.MeshStandardMaterial({
        color: 0xa855f7,
        emissive: 0xa855f7,
        emissiveIntensity: 1.5,
      })
    );
    leftFrame.add(scanner);

    // Right: Runnable editor slab
    const rightFrame = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 2.7, 0.1),
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        metalness: 0.3,
        roughness: 0.3,
      })
    );
    rightFrame.position.set(1.9, 0, 0);
    rightFrame.rotation.y = -0.28;
    group.add(rightFrame);

    const runBtn = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x10b981,
        emissiveIntensity: 1.0,
      })
    );
    runBtn.position.set(0, -0.78, 0.25);
    rightFrame.add(runBtn);

    for (let i = 0; i < 4; i++) {
      const line = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 0.11, 0.04),
        new THREE.MeshStandardMaterial({
          color: i === 0 ? 0x10b981 : 0x38bdf8,
          emissive: i === 0 ? 0x10b981 : 0x38bdf8,
          emissiveIntensity: 0.5,
        })
      );
      line.position.set(0, 0.85 - i * 0.32, 0.08);
      rightFrame.add(line);
    }

    // Streaming data particles between left and right
    const packets: THREE.Mesh[] = [];
    const pGeo = new THREE.SphereGeometry(0.06, 12, 12);
    for (let i = 0; i < 12; i++) {
      const p = new THREE.Mesh(
        pGeo,
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xc084fc : 0x38bdf8 })
      );
      packets.push(p);
      group.add(p);
    }

    updaters.push((t) => {
      scanner.position.y = Math.sin(t * 2.0) * 1.15;
      runBtn.rotation.y = t * 1.8;
      runBtn.rotation.x = Math.sin(t) * 0.4;
      packets.forEach((p, i) => {
        const u = ((t * 0.65 + i / packets.length) % 1);
        const x = THREE.MathUtils.lerp(-1.1, 1.1, u);
        const y = Math.sin(u * Math.PI) * (0.45 + (i % 3) * 0.18) - 0.1;
        const z = Math.cos(i * 1.7 + t * 2) * 0.25;
        p.position.set(x, y, z);
      });
    });
  } else if (id === "llm") {
    // Axes
    const axesMat = new THREE.LineBasicMaterial({ color: 0x475569 });
    const axisLines = [
      [new THREE.Vector3(-2.4, 0, 0), new THREE.Vector3(2.4, 0, 0)],
      [new THREE.Vector3(0, -1.8, 0), new THREE.Vector3(0, 1.8, 0)],
      [new THREE.Vector3(0, 0, -2.4), new THREE.Vector3(0, 0, 2.4)],
    ];
    axisLines.forEach((pts) => {
      group.add(
        new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), axesMat)
      );
    });

    // 3 semantic clusters
    const clusters = [
      { center: [-1.2, 0.7, 0.5], color: 0x38bdf8 },
      { center: [1.2, 0.4, -0.6], color: 0xc084fc },
      { center: [0.1, -0.8, 0.9], color: 0xfbbf24 },
    ];
    const sGeo = new THREE.SphereGeometry(0.13, 16, 16);
    clusters.forEach((c) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i < 6; i++) {
        const p = new THREE.Vector3(
          c.center[0] + Math.sin(i * 2.1) * 0.55,
          c.center[1] + Math.cos(i * 1.7) * 0.45,
          c.center[2] + Math.sin(i * 3.1) * 0.5
        );
        pts.push(p);
        const node = new THREE.Mesh(
          sGeo,
          new THREE.MeshStandardMaterial({
            color: c.color,
            emissive: c.color,
            emissiveIntensity: 0.75,
          })
        );
        node.position.copy(p);
        group.add(node);
      }
      const edgeMat = new THREE.LineBasicMaterial({
        color: c.color,
        transparent: true,
        opacity: 0.45,
      });
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          if (pts[i].distanceTo(pts[j]) < 0.85) {
            group.add(
              new THREE.Line(
                new THREE.BufferGeometry().setFromPoints([pts[i], pts[j]]),
                edgeMat
              )
            );
          }
        }
      }
    });

    updaters.push((t) => {
      group.position.y = Math.sin(t * 0.9) * 0.12;
    });
  } else if (id === "algoscope") {
    const bars: THREE.Mesh[] = [];
    const count = 12;
    for (let i = 0; i < count; i++) {
      const geo = new THREE.BoxGeometry(0.32, 1, 0.32);
      const color = new THREE.Color().setHSL(0.55 + (i / count) * 0.08, 0.85, 0.58);
      const m = new THREE.Mesh(
        geo,
        new THREE.MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: 0.35,
          roughness: 0.25,
        })
      );
      m.position.x = (i - (count - 1) / 2) * 0.46;
      bars.push(m);
      group.add(m);
    }

    updaters.push((t) => {
      bars.forEach((b, i) => {
        const h = 0.5 + (Math.sin(t * 2.2 + i * 0.55) * 0.5 + 0.5) * 2.1;
        b.scale.y = h;
        b.position.y = h / 2 - 1.15;
      });
    });
  } else {
    // Digital Detective: wireframe cube + inner core + pulsing satellites
    const cube = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(2.3, 2.3, 2.3)),
      new THREE.LineBasicMaterial({ color: 0x4ade80 })
    );
    group.add(cube);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.55, 0),
      new THREE.MeshStandardMaterial({
        color: 0x22c55e,
        emissive: 0x16a34a,
        emissiveIntensity: 0.7,
        wireframe: true,
      })
    );
    group.add(core);

    const nodeGeo = new THREE.SphereGeometry(0.11, 14, 14);
    const corners = [
      [-1, -1, -1], [-1, -1, 1], [-1, 1, -1], [-1, 1, 1],
      [1, -1, -1], [1, -1, 1], [1, 1, -1], [1, 1, 1],
    ];
    corners.forEach(([x, y, z]) => {
      const s = new THREE.Mesh(
        nodeGeo,
        new THREE.MeshStandardMaterial({
          color: 0x4ade80,
          emissive: 0x4ade80,
          emissiveIntensity: 0.9,
        })
      );
      s.position.set(x * 1.15, y * 1.15, z * 1.15);
      cube.add(s);
    });

    updaters.push((t) => {
      core.rotation.x = t * 1.1;
      core.rotation.y = t * 1.4;
      cube.rotation.x = Math.sin(t * 0.6) * 0.25;
    });
  }

  return updaters;
}

export default function ThreeProjectShowcase() {
  const [activeId, setActiveId] = useState<SceneId>("worldquant");
  const mountRef = useRef<HTMLDivElement>(null);
  const active = ITEMS.find((i) => i.id === activeId) ?? ITEMS[0];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 380;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.5, 6.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    const keyLight = new THREE.PointLight(0x38bdf8, 18, 25);
    keyLight.position.set(4, 5, 5);
    const rimLight = new THREE.PointLight(0xa855f7, 14, 25);
    rimLight.position.set(-4, -2, 3);
    scene.add(ambient, keyLight, rimLight);

    const pivot = new THREE.Group();
    scene.add(pivot);
    const updaters = buildSceneContent(activeId, pivot);

    // Drag to orbit
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetRotY = 0.25;
    let targetRotX = 0.12;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      targetRotY += (e.clientX - lastX) * 0.008;
      targetRotX = Math.max(-0.8, Math.min(0.8, targetRotX + (e.clientY - lastY) * 0.006));
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };

    const canvas = renderer.domElement;
    canvas.style.cursor = "grab";
    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    const onResize = () => {
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (!dragging) targetRotY += 0.004;
      pivot.rotation.y += (targetRotY - pivot.rotation.y) * 0.08;
      pivot.rotation.x += (targetRotX - pivot.rotation.x) * 0.08;
      updaters.forEach((fn) => fn(t));
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, [activeId]);

  return (
    <div className="mb-12 rounded-2xl border border-border/70 bg-background/60 backdrop-blur-md overflow-hidden shadow-xl">
      <div className="flex flex-wrap items-center gap-2 border-b border-border/60 px-4 py-3">
        {ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveId(item.id)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              activeId === item.id
                ? "bg-primary text-primary-foreground"
                : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
            )}
          >
            {item.label}
          </button>
        ))}
        <span className="ml-auto hidden sm:inline text-[11px] font-mono text-muted-foreground">
          Drag to rotate 3D scene
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
        <div
          ref={mountRef}
          className="lg:col-span-8 h-[320px] sm:h-[380px] w-full bg-gradient-to-br from-slate-950/90 via-slate-900/70 to-slate-950/90"
        />
        <div className="lg:col-span-4 p-6 flex flex-col justify-center gap-3">
          <span
            className="text-xs font-mono uppercase tracking-widest"
            style={{ color: active.accent }}
          >
            Interactive 3D Concept
          </span>
          <h3 className="font-display text-2xl font-bold text-foreground">
            {active.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {active.subtitle}
          </p>
          <div className="mt-2 inline-flex w-fit rounded-full border border-border px-3 py-1 text-xs font-mono text-foreground/90">
            {active.metric}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            {active.live && (
              <Link
                href={active.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
            {active.github && (
              <Link
                href={active.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/40 px-4 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
              >
                <Github className="h-3.5 w-3.5" />
                Source
              </Link>
            )}
            {active.privateRepo && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-secondary/30 px-3.5 py-1.5 text-xs font-mono text-muted-foreground">
                <Lock className="h-3 w-3" />
                Private Research Repo
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
