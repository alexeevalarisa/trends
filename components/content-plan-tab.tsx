"use client";

import { ExternalLink, Sparkles, Quote } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { ContentPlan } from "@/lib/types";

interface ContentPlanTabProps {
  data: ContentPlan[] | undefined;
  isLoading: boolean;
}

export function ContentPlanTab({ data, isLoading }: ContentPlanTabProps) {
  if (isLoading || !data) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i} className="border border-border bg-card shadow-sm">
            <CardHeader>
              <Skeleton className="h-5 w-48" />
            </CardHeader>
            <CardContent className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-10 w-32" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <Card className="border border-border bg-card shadow-sm">
        <CardContent className="flex items-center justify-center py-12">
          <p className="text-sm text-muted-foreground">Нет контент-планов</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {data.map((plan, index) => (
        <Card
          key={index}
          className="border border-border bg-card shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-3">
              <CardTitle className="text-[15px] font-bold leading-snug text-foreground">
                {plan.title}
              </CardTitle>
              <span className="shrink-0 rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                #{index + 1}
              </span>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Hook Script */}
            <div className="rounded-lg border border-border bg-muted/40 p-4">
              <div className="mb-2 flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Хук-скрипт
                </span>
              </div>
              <p className="text-[13px] font-medium leading-relaxed text-foreground">
                {plan.hook_script}
              </p>
            </div>

            {/* CTA */}
            <div className="flex items-start gap-3 rounded-lg border border-border p-4">
              <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Призыв к действию
                </span>
                <p className="mt-1 text-[13px] font-medium italic text-foreground">
                  {plan.cta}
                </p>
              </div>
            </div>

            {/* Script Outline Accordion */}
            {plan.script_outline && (
              <Accordion type="single" collapsible>
                <AccordionItem value="outline" className="border-0">
                  <AccordionTrigger className="rounded-lg border border-border px-4 py-2.5 text-[13px] font-medium text-foreground hover:bg-muted/50 hover:no-underline">
                    Подробный сценарий
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pt-3">
                    <p className="whitespace-pre-line text-[13px] leading-relaxed text-muted-foreground">
                      {plan.script_outline}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            )}

            {/* Video URL */}
            {plan.video_url && (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="gap-1.5 text-[13px] text-primary hover:bg-primary/5 hover:text-primary bg-transparent"
              >
                <a
                  href={plan.video_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Смотреть на TikTok
                </a>
              </Button>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
