import { technicalIndicatorAnalysis } from '@/ai/flows/technical-indicator-analysis-flow';
import { DashboardPage } from '@/components/dashboard/page';
import { getBitcoinData } from '@/lib/data';

export default async function Page() {
  // 1. Fetch data on the server
  const historicalData = getBitcoinData();
  const latestData = historicalData[historicalData.length - 1];

  // 2. Run initial AI analysis
  const initialAnalysis = await technicalIndicatorAnalysis({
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

  // 3. Pass data to client component for interactive rendering
  return (
    <DashboardPage
      historicalData={historicalData}
      initialAnalysis={initialAnalysis.analysis}
    />
  );
}
