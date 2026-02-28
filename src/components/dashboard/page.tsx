'use client';

import { useState } from 'react';
import type { BitcoinDataPoint } from '@/lib/data';
import type { PredictionState } from '@/app/actions';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/icons';
import { PredictionForm } from './prediction-form';
import { DashboardHeader } from './header';
import { IndicatorCards } from './indicator-cards';
import { PriceChart } from './price-chart';
import { AiAnalysisCard } from './ai-analysis-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

type DashboardPageProps = {
  historicalData: BitcoinDataPoint[];
  initialAnalysis: string;
  initialAnalysisError?: string;
};

export function DashboardPage({
  historicalData,
  initialAnalysis,
  initialAnalysisError,
}: DashboardPageProps) {
  const [predictionResult, setPredictionResult] = useState<PredictionState | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);

  const latestData = historicalData[historicalData.length - 1];

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" className="bg-card">
        <div className="flex h-full flex-col">
          <SidebarHeader className="border-b border-sidebar-border p-2">
            <div className="flex h-8 items-center gap-2 px-2">
              <Logo className="size-6 shrink-0" />
              <div className="flex-1 overflow-hidden">
                <h2 className="truncate text-sm font-semibold">
                  CryptoForecast Pro
                </h2>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent className="p-0">
            <PredictionForm
              latestData={latestData}
              setIsLoading={setIsLoading}
              setPredictionResult={setPredictionResult}
            />
          </SidebarContent>
        </div>
      </Sidebar>
      <SidebarInset>
        <DashboardHeader />
        <main className="flex-1 space-y-4 p-4 pt-6 md:p-8">
          <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
             <IndicatorCards latestData={latestData} />
          </div>
          <div className="grid grid-cols-1 gap-4 md:gap-8 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Bitcoin Price Analysis</CardTitle>
                <CardDescription>
                  Historical price movement and AI-powered forecast.
                </CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <PriceChart
                  historicalData={historicalData}
                  predictionData={predictionResult?.predictedData}
                />
              </CardContent>
            </Card>
            <AiAnalysisCard
              initialAnalysis={initialAnalysis}
              initialAnalysisError={initialAnalysisError}
              predictionExplanation={predictionResult?.explanation}
              isLoading={isLoading}
              error={predictionResult?.error}
            />
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
