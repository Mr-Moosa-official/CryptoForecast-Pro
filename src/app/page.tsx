'use client';

import { technicalIndicatorAnalysis } from '@/ai/flows/technical-indicator-analysis-flow';
import { DashboardPage } from '@/components/dashboard/page';
import { getBitcoinData } from '@/lib/data';
import { useEffect, useState } from 'react';
import type { BitcoinDataPoint } from '@/lib/data';
import Loading from './loading';

export default function Page() {
  const [historicalData, setHistoricalData] = useState<BitcoinDataPoint[]>([]);
  const [initialAnalysis, setInitialAnalysis] = useState<string>('');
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
          setInitialAnalysis(analysisResult.analysis);
        } catch (e) {
          console.error('Genkit error fetching initial analysis:', e);
          setInitialAnalysis(
            'The AI analysis could not be loaded. Please ensure your Gemini API key is set in the .env file.'
          );
        }
      } catch (error) {
        console.error('Failed to fetch Bitcoin data:', error);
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
      initialAnalysis={initialAnalysis}
    />
  );
}
