"use client";

import { useCallback, useEffect, useRef } from "react";
import { ProfileCard } from "@/components/discover/ProfileCard";
import type { PublicProfile, SwipeAction } from "@/types";

const THRESHOLD = 96;
const FLICK_SPEED = 0.5;
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function readTranslate(el: HTMLElement) {
  const transform = getComputedStyle(el).transform;
  if (!transform || transform === "none") return { x: 0, y: 0 };
  const matrix = new DOMMatrix(transform);
  return { x: matrix.m41, y: matrix.m42 };
}

function paint(
  card: HTMLElement | null,
  back: HTMLElement | null,
  x: number,
  y: number,
  ms: number,
) {
  if (card) {
    const rot = x / 22;
    card.style.transition = ms > 0 ? `transform ${ms}ms ${EASE}` : "none";
    card.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg)`;

    const stampMs = ms > 0 ? "opacity 120ms linear" : "none";
    const like = card.querySelector<HTMLElement>(".stamp-like");
    const pass = card.querySelector<HTMLElement>(".stamp-pass");
    if (like) {
      like.style.transition = stampMs;
      like.style.opacity = String(clamp(x / THRESHOLD, 0, 1));
    }
    if (pass) {
      pass.style.transition = stampMs;
      pass.style.opacity = String(clamp(-x / THRESHOLD, 0, 1));
    }
  }

  if (back) {
    const progress = clamp(Math.abs(x) / (THRESHOLD * 1.05), 0, 1);
    back.style.transition =
      ms > 0 ? `transform ${ms}ms ${EASE}, opacity ${ms}ms ${EASE}` : "none";
    back.style.transform = `translate3d(0, ${12 * (1 - progress)}px, 0) scale(${0.96 + progress * 0.04})`;
    back.style.opacity = String(0.8 + progress * 0.2);
  }
}

function waitForTransform(el: HTMLElement, ms: number) {
  return new Promise<void>((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      el.removeEventListener("transitionend", onEnd);
      resolve();
    };
    const onEnd = (event: TransitionEvent) => {
      if (event.target === el && event.propertyName === "transform") finish();
    };
    el.addEventListener("transitionend", onEnd);
    window.setTimeout(finish, ms + 60);
  });
}

export function SwipeDeck({
  profiles,
  onSwipe,
  disabled,
}: {
  profiles: PublicProfile[];
  onSwipe: (profile: PublicProfile, action: SwipeAction) => Promise<void> | void;
  disabled?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const origin = useRef({ x: 0, y: 0 });
  const start = useRef({ x: 0, y: 0 });
  const drag = useRef({ x: 0, y: 0 });
  const samples = useRef<{ x: number; t: number }[]>([]);
  const tracking = useRef(false);
  const activePointer = useRef<number | null>(null);
  const busy = useRef(false);

  const top = profiles[0];
  const next = profiles[1];

  const velocity = () => {
    const list = samples.current;
    if (list.length < 2) return 0;
    const first = list[0];
    const last = list[list.length - 1];
    const dt = last.t - first.t;
    if (dt <= 0) return 0;
    return (last.x - first.x) / dt;
  };

  const commit = useCallback(
    async (action: SwipeAction) => {
      const profile = top;
      const card = cardRef.current;
      if (!profile || !card || busy.current || disabled) return;
      busy.current = true;
      tracking.current = false;

      const dir = action === "like" ? 1 : -1;
      const speed = Math.abs(velocity());
      const ms = Math.round(clamp(300 - speed * 80, 190, 320));
      const x = dir * (Math.max(card.offsetWidth, 280) + 160);
      const y = drag.current.y * 0.35 + dir * 20;
      paint(card, backRef.current, x, y, ms);
      await waitForTransform(card, ms);
      void onSwipe(profile, action);
    },
    [disabled, onSwipe, top],
  );

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || busy.current || disabled || !top) return;
    const el = event.currentTarget;
    const pos = readTranslate(el);
    activePointer.current = event.pointerId;
    tracking.current = true;
    origin.current = pos;
    start.current = { x: event.clientX, y: event.clientY };
    drag.current = pos;
    samples.current = [{ x: pos.x, t: performance.now() }];
    paint(el, backRef.current, pos.x, pos.y, 0);
    el.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!tracking.current || activePointer.current !== event.pointerId) return;
    const x = origin.current.x + (event.clientX - start.current.x);
    const y = origin.current.y + (event.clientY - start.current.y) * 0.32;
    drag.current = { x, y };
    const now = performance.now();
    const list = samples.current;
    list.push({ x, t: now });
    const cutoff = now - 80;
    while (list.length > 2 && list[0].t < cutoff) list.shift();
    paint(event.currentTarget, backRef.current, x, y, 0);
  };

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (activePointer.current !== event.pointerId) return;
    activePointer.current = null;
    tracking.current = false;
    if (busy.current) return;

    const x = drag.current.x;
    const lastSample = samples.current[samples.current.length - 1];
    const rested = !lastSample || performance.now() - lastSample.t > 90;
    const vx = rested ? 0 : velocity();
    const flicked =
      Math.abs(vx) > FLICK_SPEED && Math.abs(x) > 20 && Math.sign(vx) === Math.sign(x);
    if (x > THRESHOLD || (flicked && x > 0)) {
      void commit("like");
      return;
    }
    if (x < -THRESHOLD || (flicked && x < 0)) {
      void commit("pass");
      return;
    }

    drag.current = { x: 0, y: 0 };
    paint(cardRef.current, backRef.current, 0, 0, 380);
  };

  useEffect(() => {
    busy.current = false;
    tracking.current = false;
    drag.current = { x: 0, y: 0 };
    samples.current = [];
  }, [top?.id]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (tracking.current) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if (event.key === "ArrowRight") void commit("like");
      if (event.key === "ArrowLeft") void commit("pass");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [commit]);

  if (!top) return null;

  return (
    <div className="swipe-deck flex h-full min-h-0 flex-col">
      <div className="relative mx-4 min-h-0 flex-1">
        {next ? (
          <div ref={backRef} className="swipe-card-back absolute inset-0">
            <ProfileCard profile={next} />
          </div>
        ) : null}

        <div
          key={top.id}
          ref={cardRef}
          className="swipe-card absolute inset-0 cursor-grab active:cursor-grabbing"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <ProfileCard profile={top} />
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
