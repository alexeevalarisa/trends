"use client";

import { useState, useEffect, useCallback } from "react";
import type { TrendData } from "@/lib/types";

const STORAGE_KEY = "edtech-daily-data";

export interface DailyTrend {
  title: string;
  virality_score: number;
  why_it_works: string;
  video_script_30s: string;
}

export interface FullTrendPayload {
  daily_trend: DailyTrend;
  deep_market_analysis: TrendData["deep_market_analysis"];
  killer_hooks_analytics: TrendData["killer_hooks_analytics"];
  actionable_content_plan: TrendData["actionable_content_plan"];
}

interface StoredPayload {
  timestamp: number; // ms since epoch
  data: FullTrendPayload;
}

function getStored(): StoredPayload | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredPayload;
  } catch {
    return null;
  }
}

function store(data: FullTrendPayload): number {
  const timestamp = Date.now();
  if (typeof window !== "undefined") {
    const payload: StoredPayload = { timestamp, data };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }
  return timestamp;
}

export type DailyTrendStatus =
  | "loading" // currently generating
  | "ready" // data available
  | "error"; // generation failed

export function useDailyTrend() {
  const [payload, setPayload] = useState<FullTrendPayload | null>(null);
  const [status, setStatus] = useState<DailyTrendStatus>("loading");
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);

  // Load cached data immediately on mount (non-blocking)
  useEffect(() => {
    const stored = getStored();
    if (stored) {
      setPayload(stored.data);
      setLastUpdated(stored.timestamp);
      setStatus("ready");
    }
  }, []);

  const generate = useCallback(async () => {
    setStatus("loading");
    setError(null);

    try {
      const res = await fetch("/api/generate-trend", { method: "POST" });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `HTTP ${res.status}`);
      }

      const data: FullTrendPayload = await res.json();
      const ts = store(data);
      setPayload(data);
      setLastUpdated(ts);
      setStatus("ready");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      // Keep showing cached data if we have it
      const stored = getStored();
      if (stored) {
        setPayload(stored.data);
        setLastUpdated(stored.timestamp);
        setStatus("ready");
      } else {
        setStatus("error");
      }
    }
  }, []);

  const forceRefresh = useCallback(() => {
    generate();
  }, [generate]);

  // Derived convenience accessors
  const trend: DailyTrend | null = payload?.daily_trend ?? null;
  const trendData: TrendData | null = payload
    ? {
        deep_market_analysis: payload.deep_market_analysis ?? [],
        killer_hooks_analytics: payload.killer_hooks_analytics ?? [],
        actionable_content_plan: payload.actionable_content_plan ?? [],
      }
    : null;

  return {
    trend,
    trendData,
    status,
    error,
    lastUpdated,
    forceRefresh,
    isLoading: status === "loading",
  };
}
