'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating natural language explanations
 * for Bitcoin price forecasts. It takes various market data and technical indicator summaries
 * as input and provides a concise explanation of the predicted price movement.
 *
 * - predictiveForecastExplanation - A function that generates an explanation for a Bitcoin price forecast.
 * - PredictiveForecastExplanationInput - The input type for the predictiveForecastExplanation function.
 * - PredictiveForecastExplanationOutput - The return type for the predictiveForecastExplanation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PredictiveForecastExplanationInputSchema = z.object({
  timeHorizon: z
    .string()
    .describe(
      'The time horizon for the forecast (e.g., "24 hours", "7 days", "30 days").'
    ),
  currentPrice: z.number().describe('The current Bitcoin price in USD.'),
  predictedPrice: z
    .number()
    .describe('The forecasted Bitcoin price in USD at the end of the time horizon.'),
  technicalIndicatorSummary: z
    .string()
    .describe(
      'A summary of key technical indicator values and their implications (e.g., "RSI is 65, indicating overbought conditions. MACD is crossing above signal line, suggesting bullish momentum.").'
    ),
  marketFactorSummary: z
    .string()
    .describe(
      'A summary of relevant market factors and news influencing the prediction (e.g., "Recent positive news from institutional adoption, but increasing regulatory scrutiny.").'
    ),
  historicalTrendSummary: z
    .string()
    .describe(
      'A summary of recent historical Bitcoin price trends (e.g., "Bitcoin has seen a steady increase over the last month, with occasional pullbacks.").'
    ),
});
export type PredictiveForecastExplanationInput = z.infer<
  typeof PredictiveForecastExplanationInputSchema
>;

const PredictiveForecastExplanationOutputSchema = z
  .string()
  .describe('A natural language explanation of the Bitcoin price forecast.');
export type PredictiveForecastExplanationOutput = z.infer<
  typeof PredictiveForecastExplanationOutputSchema
>;

export async function predictiveForecastExplanation(
  input: PredictiveForecastExplanationInput
): Promise<PredictiveForecastExplanationOutput> {
  return predictiveForecastExplanationFlow(input);
}

const predictiveForecastExplanationPrompt = ai.definePrompt({
  name: 'predictiveForecastExplanationPrompt',
  input: { schema: PredictiveForecastExplanationInputSchema },
  output: { schema: PredictiveForecastExplanationOutputSchema },
  prompt: `You are an expert financial analyst. Your task is to provide a concise, natural language explanation for a Bitcoin price forecast.

Here is the relevant information:
- Forecast Time Horizon: {{{timeHorizon}}}
- Current Bitcoin Price: $${'{{{currentPrice}}}'}
- Predicted Bitcoin Price: $${'{{{predictedPrice}}}'}
- Technical Indicator Summary: {{{technicalIndicatorSummary}}}
- Market Factor Summary: {{{marketFactorSummary}}}
- Historical Trend Summary: {{{historicalTrendSummary}}}

Based on the information above, generate an explanation detailing the key technical and market factors influencing this prediction. Start by stating the forecast, then elaborate on the reasoning. Focus on clarity and actionable insights for investors.`,
});

const predictiveForecastExplanationFlow = ai.defineFlow(
  {
    name: 'predictiveForecastExplanationFlow',
    inputSchema: PredictiveForecastExplanationInputSchema,
    outputSchema: PredictiveForecastExplanationOutputSchema,
  },
  async (input) => {
    const { output } = await predictiveForecastExplanationPrompt(input);
    return output!;
  }
);
