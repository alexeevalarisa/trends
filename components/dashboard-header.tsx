"use client";

import { useState, useEffect } from "react";
import { RefreshCw, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DashboardHeaderProps {
  onRefresh: () => void;
  isLoading: boolean;
  lastUpdated: number | null;
}

export function DashboardHeader({
  onRefresh,
  isLoading,
  lastUpdated,
}: DashboardHeaderProps) {
  const [formattedTime, setFormattedTime] = useState("");

  useEffect(() => {
    if (!lastUpdated) {
      setFormattedTime("");
      return;
    }
    setFormattedTime(
      new Date(lastUpdated).toLocaleString("ru-RU", {
        day: "numeric",
        month: "long",
        hour: "2-digit",
        minute: "2-digit",
      }),
    );
  }, [lastUpdated]);

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl text-balance">
          EdTech Тренды
        </h1>
        <p className="mt-1 text-[13px] text-muted-foreground">
          {"Образование и технологии"}
          {formattedTime && (
            <>
              <span className="text-border">{"  /  "}</span>
              <span>{"Обновлено: "}{formattedTime}</span>
            </>
          )}
        </p>
      </div>
      <Button
        onClick={onRefresh}
        disabled={isLoading}
        size="sm"
        style={{
          background:
            "linear-gradient(135deg, hsl(345,82%,55%), hsl(280,65%,58%))",
        }}
        className="gap-2 border-0 text-primary-foreground shadow-sm transition-all hover:brightness-110"
      >
        {isLoading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <RefreshCw className="h-3.5 w-3.5" />
        )}
        {isLoading ? "Генерация..." : "Обновить"}
      </Button>
    </header>
  );
}
