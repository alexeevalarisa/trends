"use client";

import { BarChart3, FileText, Lightbulb } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDailyTrend } from "@/hooks/use-daily-trend";
import { DashboardHeader } from "@/components/dashboard-header";
import { OverviewCards } from "@/components/overview-cards";
import { DailyTrendCard } from "@/components/daily-trend-card";
import { MarketAnalysisTab } from "@/components/market-analysis-tab";
import { ContentPlanTab } from "@/components/content-plan-tab";
import { HooksGallery } from "@/components/hooks-gallery";
import { ErrorState } from "@/components/error-state";

export function Dashboard() {
  const {
    trend,
    trendData,
    status,
    error,
    lastUpdated,
    forceRefresh,
    isLoading,
  } = useDailyTrend();

  if (status === "error" && !trendData) {
    return <ErrorState onRetry={forceRefresh} />;
  }

  return (
    <div className="mesh-gradient-bg min-h-screen">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <DashboardHeader
          onRefresh={forceRefresh}
          isLoading={isLoading}
          lastUpdated={lastUpdated}
        />

        {/* Daily AI Trend Card */}
        <div className="mt-8">
          <DailyTrendCard
            trend={trend}
            status={status}
            error={error}
            onForceRefresh={forceRefresh}
            isLoading={isLoading}
          />
        </div>

        {/* Overview Metrics */}
        <div className="mt-6">
          <OverviewCards data={trendData} isLoading={isLoading} />
        </div>

        {/* Tabbed Content */}
        <div className="mt-10">
          <Tabs defaultValue="market" className="w-full">
            <TabsList className="h-10 w-full justify-start gap-1 rounded-lg border border-border bg-card p-1 sm:w-auto">
              <TabsTrigger
                value="market"
                className="gap-1.5 rounded-md text-[13px] data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm"
                data-style-active
              >
                <BarChart3 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Анализ рынка</span>
                <span className="sm:hidden">Рынок</span>
              </TabsTrigger>
              <TabsTrigger
                value="content"
                className="gap-1.5 rounded-md text-[13px] data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm"
                data-style-active
              >
                <FileText className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Контент-план</span>
                <span className="sm:hidden">Контент</span>
              </TabsTrigger>
              <TabsTrigger
                value="hooks"
                className="gap-1.5 rounded-md text-[13px] data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm"
                data-style-active
              >
                <Lightbulb className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Цепляющие фразы</span>
                <span className="sm:hidden">Хуки</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="market" className="mt-6">
              <MarketAnalysisTab
                data={trendData?.deep_market_analysis}
                isLoading={isLoading}
              />
            </TabsContent>

            <TabsContent value="content" className="mt-6">
              <ContentPlanTab
                data={trendData?.actionable_content_plan}
                isLoading={isLoading}
              />
            </TabsContent>

            <TabsContent value="hooks" className="mt-6">
              <HooksGallery
                data={trendData?.killer_hooks_analytics}
                isLoading={isLoading}
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
