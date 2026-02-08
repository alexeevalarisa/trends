"use client";

import { MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { KillerHook } from "@/lib/types";

interface HooksGalleryProps {
  data: KillerHook[] | undefined;
  isLoading: boolean;
}

function getCategoryStyle(category: string): string {
  const idx = Math.abs(
    category.split("").reduce((a, c) => a + c.charCodeAt(0), 0),
  );
  const styles = [
    "bg-rose-50 text-rose-700",
    "bg-emerald-50 text-emerald-700",
    "bg-sky-50 text-sky-700",
    "bg-amber-50 text-amber-700",
    "bg-indigo-50 text-indigo-700",
    "bg-teal-50 text-teal-700",
  ];
  return styles[idx % styles.length];
}

export function HooksGallery({ data, isLoading }: HooksGalleryProps) {
  if (isLoading || !data) {
    return (
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="mb-4 break-inside-avoid">
            <Card className="border border-border bg-card shadow-sm">
              <CardContent className="p-5">
                <Skeleton className="mb-3 h-4 w-20" />
                <Skeleton className="h-12 w-full" />
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <Card className="border border-border bg-card shadow-sm">
        <CardContent className="flex items-center justify-center py-12">
          <p className="text-sm text-muted-foreground">
            Нет хуков для отображения
          </p>
        </CardContent>
      </Card>
    );
  }

  // Group hooks by category
  const grouped = data.reduce<Record<string, KillerHook[]>>((acc, hook) => {
    const cat = hook.category || "Без категории";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(hook);
    return acc;
  }, {});

  const categories = Object.keys(grouped);

  return (
    <div className="space-y-8">
      {categories.map((category) => (
        <div key={category}>
          <div className="mb-3 flex items-center gap-2">
            <MessageCircle className="h-3.5 w-3.5 text-muted-foreground" />
            <h3 className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              {category}
            </h3>
            <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
              {grouped[category].length}
            </span>
          </div>
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {grouped[category].map((hook, idx) => (
              <div key={idx} className="mb-4 break-inside-avoid">
                <Card className="border border-border bg-card shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  <CardContent className="p-4">
                    <span
                      className={`mb-2.5 inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${getCategoryStyle(category)}`}
                    >
                      {category}
                    </span>
                    <p className="text-[13px] font-medium leading-relaxed text-foreground">
                      {"\u201C"}
                      {hook.phrase}
                      {"\u201D"}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
