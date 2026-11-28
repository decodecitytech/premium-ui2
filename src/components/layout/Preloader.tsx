"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { BRAND } from "@/data/studio";
import { VektorMark } from "@/components/ui/VektorLogo";

/**
 * Fullscreen white preloader recreating Oxnod's signature clockwise 4-border
 * tracing frame, 4 corner crosshairs, Vektor logomark, and zoom-out reveal.
 */
export function Preloader() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const topBorderRef = useRef<HTMLSpanElement>(null);
  const rightBorderRef = useRef<HTMLSpanElement>(null);
  const bottomBorderRef = useRef<HTMLSpanElement>(null);
  const leftBorderRef = useRef<HTMLSpanElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const alreadyPlayed = sessionStorage.getItem("vektor_preloader_done");
    if (prefersReduced || alreadyPlayed) {
      if (wrapRef.current) {
        wrapRef.current.style.display = "none";
      }
      const rafId = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(rafId);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem("vektor_preloader_done", "1");
          setVisible(false);
        },
      });

      tl.fromTo(
        frameRef.current,
        { width: 20, height: 20 },
        {
          width: "min(21.25rem, 84vw)",
          height: "min(21.25rem, 84vw)",
          duration: 0.72,
          ease: "power3.out",
        }
      )
        .fromTo(
          contentRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.48, ease: "power2.out" },
          0.25
        )
        // Clockwise border tracing: top -> right -> bottom -> left
        .fromTo(
          topBorderRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.36, ease: "power2.inOut" },
          0.62
        )
        .fromTo(
          rightBorderRef.current,
          { scaleY: 0 },
          { scaleY: 1, duration: 0.36, ease: "power2.inOut" },
          0.95
        )
        .fromTo(
          bottomBorderRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.36, ease: "power2.inOut" },
          1.28
        )
        .fromTo(
          leftBorderRef.current,
          { scaleY: 0 },
          { scaleY: 1, duration: 0.36, ease: "power2.inOut" },
          1.61
        )
        // Expand frame & zoom out reveal
        .to(
          frameRef.current,
          {
            width: "100vw",
            height: "100svh",
            borderColor: "#717171",
            duration: 0.65,
            ease: "power4.inOut",
          },
          2.05
        )
        .to(
          wrapRef.current,
          {
            scale: 1.15,
            opacity: 0,
            duration: 0.55,
            ease: "power3.inOut",
          },
          2.25
        );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="fixed inset-0 z-[999] flex items-center justify-center bg-white pointer-events-none select-none"
    >
      <div
        ref={frameRef}
        className="relative flex items-center justify-center bg-white"
        style={{ width: "min(21.25rem, 84vw)", height: "min(21.25rem, 84vw)" }}
      >
        {/* 4 Clockwise Animated Borders */}
        <span
          ref={topBorderRef}
          className="absolute top-0 left-0 right-0 h-[1px] bg-[#252424] origin-left"
          style={{ transform: "scaleX(0)" }}
        />
        <span
          ref={rightBorderRef}
          className="absolute top-0 right-0 bottom-0 w-[1px] bg-[#252424] origin-top"
          style={{ transform: "scaleY(0)" }}
        />
        <span
          ref={bottomBorderRef}
          className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#252424] origin-right"
          style={{ transform: "scaleX(0)" }}
        />
        <span
          ref={leftBorderRef}
          className="absolute top-0 left-0 bottom-0 w-[1px] bg-[#252424] origin-bottom"
          style={{ transform: "scaleY(0)" }}
        />

        {/* 4 Corner Crosshair Stars */}
        <span className="absolute top-3 left-3 text-[#252424]/45 font-mono text-xs leading-none">
          +
        </span>
        <span className="absolute top-3 right-3 text-[#252424]/45 font-mono text-xs leading-none">
          +
        </span>
        <span className="absolute bottom-3 left-3 text-[#252424]/45 font-mono text-xs leading-none">
          +
        </span>
        <span className="absolute bottom-3 right-3 text-[#252424]/45 font-mono text-xs leading-none">
          +
        </span>

        {/* Center Mark + Motto */}
        <div
          ref={contentRef}
          className="flex flex-col items-center gap-5 text-center px-6"
        >
          <VektorMark className="w-10 h-10" invertLight />
          <p className="font-mono text-[13px] tracking-[-0.01em] uppercase text-[#252424]">
            {BRAND.motto}
          </p>
        </div>
      </div>
    </div>
  );
}
