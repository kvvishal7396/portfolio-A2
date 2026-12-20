"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface ProfileArtPortraitProps {
  src?: string;
  alt?: string;
  className?: string;
}

export default function ProfileArtPortrait({
  src = "/assets/profile-art.jpg",
  alt = "Venkata Vishaleswar Reddy Kandula",
  className,
}: ProfileArtPortraitProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({
    transform: "perspective(800px) rotateX(0deg) rotateY(0deg)",
    ["--gx" as string]: "50%",
    ["--gy" as string]: "40%",
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    setStyle({
      transform: `perspective(800px) rotateX(${((0.5 - y) * 14).toFixed(2)}deg) rotateY(${((x - 0.5) * 14).toFixed(2)}deg) scale3d(1.03, 1.03, 1.03)`,
      ["--gx" as string]: `${(x * 100).toFixed(1)}%`,
      ["--gy" as string]: `${(y * 100).toFixed(1)}%`,
    });
  };

  const handleLeave = () => {
    setStyle({
      transform: "perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      ["--gx" as string]: "50%",
      ["--gy" as string]: "40%",
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={style}
      className={cn(
        "group relative w-[200px] h-[250px] sm:w-[225px] sm:h-[280px] select-none cursor-pointer",
        "transition-transform duration-150 ease-out will-change-transform",
        className
      )}
    >
      {/* Subtle ambient teal/indigo aura matching the 3D portfolio */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-teal-500/25 via-sky-400/15 to-indigo-500/25 blur-2xl opacity-80 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div
        className="relative h-full w-full overflow-hidden rounded-3xl"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 84% 88% at 50% 46%, #000 62%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 84% 88% at 50% 46%, #000 62%, transparent 100%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          draggable={false}
          className="h-full w-full object-cover object-top"
        />
        {/* Soft holographic rim glare on hover */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(circle at var(--gx) var(--gy), rgba(94,234,212,0.22), transparent 58%)",
          }}
        />
      </div>
    </div>
  );
}
