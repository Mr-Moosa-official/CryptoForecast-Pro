'use server';

import { z } from 'zod';
import { predictiveForecastExplanation } from '@/ai/flows/predictive-forecast-explanation-flow';
import { technicalIndicatorAnalysis } from '@/ai/flows/technical-indicator-analysis-flow';
import type { BitcoinDataPoint } from './lib/data';

const formSchema = z.object({
  horizon: z.string(),
  currentData: z.string(),
});

export type PredictionState = {
  predictedData?: { date: string; price: number }[];
  explanation?: string;
  error?: string;
};

// This is a mock function to simulate a machine learning model prediction.
// In a real-world scenario, you would replace this with a call to a proper ML model.
function runPredictionModel(
  latestData: BitcoinDataPoint,
  days: number
): { date: string; price: number }[] {
  const predictedData: { date: string; price: number }[] = [];
  let lastPrice = latestData.price;
  
  // A simple pseudo-random trend to make the prediction look dynamic.
  const trend = (Math.random() - 0.4) * 0.01;

  for (let i = 1; i <= days; i++) {
    const futureDate = new Date(latestData.date);
    futureDate.setDate(futureDate.getDate() + i);

    // Add some noise to make the prediction less linear.
    const noise = (Math.random() - 0.5) * 0.05;
    lastPrice *= 1 + trend + noise;
    
    predictedData.push({
      date: futureDate.toISOString().split('T')[0],
      price: lastPrice,
    });
  }

  return predictedData;
}


export async function generatePrediction(
  prevState: PredictionState,
  formData: FormData
): Promise<PredictionState> {
  try {
    const parsed = formSchema.safeParse({
      horizon: formData.get('horizon'),
      currentData: formData.get('currentData'),
    });

    if (!parsed.success) {
      return { error: 'Invalid form data.' };
    }

    const { horizon, currentData } = parsed.data;
    const latestData: BitcoinDataPoint = JSON.parse(currentData);
    const days = parseInt(horizon);

    // 1. Simulate ML model prediction
    const predictedData = runPredictionModel(latestData, days);
    const predictedPrice = predictedData[predictedData.length - 1].price;

    // 2. Get technical indicator summary for the prompt
    const indicatorSummary = await technicalIndicatorAnalysis({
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

    // 3. Generate explanation with Genkit AI flow
    const explanation = await predictiveForecastExplanation({
      timeHorizon: `${days} days`,
      currentPrice: latestData.price,
      predictedPrice: predictedPrice,
      technicalIndicatorSummary: indicatorSummary.analysis,
      marketFactorSummary:
        'Market sentiment is mixed, with ongoing discussions about regulation and institutional adoption creating uncertainty.',
      historicalTrendSummary:
        'The price has been in a consolidation phase over the last week, with decreasing volatility.',
    });

    return { predictedData, explanation };
  } catch (e) {
    console.error(e);
    // Check if the error is a Genkit/Google AI error related to API keys
    if (e instanceof Error && e.message.includes('API key')) {
        return { error: 'Failed to generate prediction. Please check your Gemini API key.' };
    }
    return { error: 'Failed to generate prediction. Please try again.' };
  }
}
