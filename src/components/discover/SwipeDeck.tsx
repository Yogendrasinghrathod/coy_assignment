"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ProfileCard } from "@/components/discover/ProfileCard";
import type { PublicProfile, SwipeAction } from "@/types";

const THRESHOLD = 110;

export function SwipeDeck({
  profiles,
  onSwipe,
  disabled,
}: {
  profiles: PublicProfile[];
  onSwipe: (profile: PublicProfile, action: SwipeAction) => Promise<void> | void;
  disabled?: boolean;
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [exit, setExit] = useState<null | "like" | "pass">(null);
  const start = useRef({ x: 0, y: 0 });
  const activePointer = useRef<number | null>(null);
  const busy = useRef(false);

  const top = profiles[0];
  const next = profiles[1];

  const commit = useCallback(
    async (action: SwipeAction) => {
      if (!top || busy.current || disabled) return;
      busy.current = true;
      setExit(action);
      await new Promise((r) => setTimeout(r, 280));
      await onSwipe(top, action);
      setOffset({ x: 0, y: 0 });
      setExit(null);
      busy.current = false;
    },
    [disabled, onSwipe, top],
  );

  const onPointerDown = (event: React.PointerEvent) => {
    if (busy.current || disabled || !top) return;
    activePointer.current = event.pointerId;
    start.current = { x: event.clientX, y: event.clientY };
    setDragging(true);
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent) => {
    if (!dragging || activePointer.current !== event.pointerId) return;
    setOffset({
      x: event.clientX - start.current.x,
      y: event.clientY - start.current.y,
    });
  };

  const onPointerUp = (event: React.PointerEvent) => {
    if (activePointer.current !== event.pointerId) return;
    activePointer.current = null;
    setDragging(false);
    if (offset.x > THRESHOLD) void commit("like");
    else if (offset.x < -THRESHOLD) void commit("pass");
    else setOffset({ x: 0, y: 0 });
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") void commit("like");
      if (event.key === "ArrowLeft") void commit("pass");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [commit]);

  if (!top) return null;

  const flyX = exit === "like" ? 520 : exit === "pass" ? -520 : offset.x;
  const flyY = exit ? offset.y - 30 : offset.y;
  const rotate = flyX / 14;
  const likeOpacity = Math.min(1, Math.max(0, flyX / THRESHOLD));
  const passOpacity = Math.min(1, Math.max(0, -flyX / THRESHOLD));

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="relative mx-4 min-h-0 flex-1">
        {next ? (
          <div className="absolute inset-0 origin-bottom scale-[0.96] translate-y-3 opacity-80">
            <ProfileCard profile={next} />
          </div>
        ) : null}

        <div
          key={top.id}
          className="swipe-card absolute inset-0 cursor-grab active:cursor-grabbing"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          style={{
            transform: `translate(${flyX}px, ${flyY}px) rotate(${rotate}deg)`,
            transition: dragging ? "none" : "transform 280ms ease",
          }}
        >
          <ProfileCard
            profile={top}
            likeOpacity={likeOpacity}
            passOpacity={passOpacity}
          />
        </div>
      </div>

      <div className="flex items-center justify-center gap-8 py-4">
        <button
          type="button"
          aria-label="Pass"
          disabled={disabled}
          onClick={() => void commit("pass")}
          className="flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-rose-200 bg-white text-2xl text-rose-400 shadow-md transition active:scale-90 disabled:opacity-40"
        >
          ✕
        </button>
        <button
          type="button"
          aria-label="Like"
          disabled={disabled}
          onClick={() => void commit("like")}
          className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-coy-pink text-3xl text-white shadow-[0_10px_24px_rgba(255,45,146,0.4)] transition active:scale-90 disabled:opacity-40"
        >
          ♥
        </button>
      </div>
    </div>
  );
}
