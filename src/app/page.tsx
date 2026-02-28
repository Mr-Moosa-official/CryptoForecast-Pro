'use client';

import { technicalIndicatorAnalysis } from '@/ai/flows/technical-indicator-analysis-flow';
import { DashboardPage } from '@/components/dashboard/page';
import { getBitcoinData } from '@/lib/data';
import { useEffect, useState } from 'react';
import type { BitcoinDataPoint } from '@/lib/data';
import Loading from './loading';

export default function Page() {
  const [historicalData, setHistoricalData] = useState<BitcoinDataPoint[]>([]);
  const [initialAnalysis, setInitialAnalysis] = useState<{
    analysis: string;
    error?: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = getBitcoinData();
        setHistoricalData(data);
        const latestData = data[data.length - 1];

        try {
          const analysisResult = await technicalIndicatorAnalysis({
            currentPrice: latestData.price,
            movingAverages: {
              shortTerm: latestData.sma_short,
              longTerm: latestData.sma_long,
            },
            rsi: latestData.rsi,
            macd: {
              macdLine: latestData.macd,
              signalLine: latestData.signal,
              histogram: latestData.histogram,
            },
          });
          setInitialAnalysis({ analysis: analysisResult.analysis });
        } catch (e) {
          let errorMessage =
            'The AI analysis could not be loaded due to an unexpected error.';
          if (e instanceof Error && e.message.includes('API key')) {
            errorMessage =
              'The AI analysis could not be loaded. Your Gemini API key is either missing or invalid. Please check your .env file.';
          }
          setInitialAnalysis({ analysis: '', error: errorMessage });
        }
      } catch (error) {
        setInitialAnalysis({
          analysis: '',
          error: 'Failed to load bitcoin data.',
        });
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <DashboardPage
      historicalData={historicalData}
      initialAnalysis={initialAnalysis?.analysis || ''}
      initialAnalysisError={initialAnalysis?.error}
    />
  );
}
