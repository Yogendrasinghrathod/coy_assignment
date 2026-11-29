"use client";

import { useCallback, useEffect, useState } from "react";
import { EmptyFeed } from "@/components/discover/EmptyFeed";
import { MatchModal } from "@/components/discover/MatchModal";
import { MatchesList } from "@/components/discover/MatchesList";
import { SwipeDeck } from "@/components/discover/SwipeDeck";
import { Logo } from "@/components/layout/Logo";
import type { PublicProfile, SwipeAction } from "@/types";

export function DiscoverTab() {
  const [view, setView] = useState<"deck" | "matches">("deck");
  const [profiles, setProfiles] = useState<PublicProfile[]>([]);
  const [matches, setMatches] = useState<PublicProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [matched, setMatched] = useState<PublicProfile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [resetting, setResetting] = useState(false);

  const loadFeed = useCallback(async () => {
    const res = await fetch("/api/feed", { cache: "no-store" });
    const data = (await res.json()) as { profiles?: PublicProfile[]; error?: string };
    if (!res.ok) throw new Error(data.error || "Could not load feed");
    setProfiles(data.profiles ?? []);
  }, []);

  const loadMatches = useCallback(async () => {
    const res = await fetch("/api/matches", { cache: "no-store" });
    const data = (await res.json()) as { matches?: PublicProfile[]; error?: string };
    if (!res.ok) throw new Error(data.error || "Could not load matches");
    setMatches(data.matches ?? []);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        await Promise.all([loadFeed(), loadMatches()]);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not reach the API");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [loadFeed, loadMatches]);

  const onSwipe = async (profile: PublicProfile, action: SwipeAction) => {
    setBusy(true);
    setProfiles((current) => current.filter((item) => item.id !== profile.id));
    try {
      const res = await fetch("/api/swipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileId: profile.id, action }),
      });
      const data = (await res.json()) as {
        matched?: boolean;
        match?: PublicProfile | null;
      };
      if (data.matched && data.match) {
        setMatched(data.match);
        setMatches((current) =>
          current.some((item) => item.id === data.match!.id)
            ? current
            : [data.match!, ...current],
        );
      }
    } catch {
      setProfiles((current) => [profile, ...current]);
    } finally {
      setBusy(false);
    }
  };

  const resetDemo = async () => {
    setResetting(true);
    try {
      const res = await fetch("/api/reset", { method: "POST" });
      if (!res.ok) throw new Error("Could not reset demo");
      setMatched(null);
      setMatches([]);
      await Promise.all([loadFeed(), loadMatches()]);
      setView("deck");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not reset demo");
    } finally {
      setResetting(false);
    }
  };

  if (view === "matches") {
    return (
      <MatchesList
        matches={matches}
        resetting={resetting}
        onBack={() => setView("deck")}
        onReset={resetDemo}
      />
    );
  }

  return (
    <div className="relative flex min-h-0 flex-1 flex-col bg-white">
      <header className="flex items-center justify-between px-5 pt-4 pb-2">
        <Logo size="sm" />
        <span className="rounded-full bg-coy-yellow px-3 py-1 text-[11px] font-extrabold text-coy-ink">
          100% anonymous
        </span>
        <button
          type="button"
          onClick={() => setView("matches")}
          className="relative flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-lg"
          aria-label="Open matches"
        >
          ♥
          {matches.length > 0 ? (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-coy-pink px-1 text-[10px] font-extrabold text-white">
              {matches.length}
            </span>
          ) : null}
        </button>
      </header>

      <div className="min-h-0 flex-1">
        {loading ? (
          <div className="flex h-full items-center justify-center text-sm font-bold text-zinc-400">
            Finding people…
          </div>
        ) : error ? (
          <div className="flex h-full flex-col items-center justify-center px-8 text-center">
            <p className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold">
              Could not load Discover
            </p>
            <p className="mt-2 text-sm font-semibold text-zinc-500">{error}</p>
          </div>
        ) : profiles.length === 0 ? (
          <EmptyFeed onViewMatches={() => setView("matches")} />
        ) : (
          <SwipeDeck profiles={profiles} onSwipe={onSwipe} disabled={busy} />
        )}
      </div>

      {matched ? (
        <MatchModal
          match={matched}
          onKeepSwiping={() => setMatched(null)}
          onViewMatches={() => {
            setMatched(null);
            setView("matches");
          }}
        />
      ) : null}
    </div>
  );
}
