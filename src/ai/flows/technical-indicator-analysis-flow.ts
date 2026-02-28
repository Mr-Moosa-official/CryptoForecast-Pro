'use server';
/**
 * @fileOverview A Genkit flow for analyzing Bitcoin's technical indicators.
 *
 * - technicalIndicatorAnalysis - A function that provides a natural language analysis of Bitcoin's current technical indicators.
 * - TechnicalIndicatorAnalysisInput - The input type for the technicalIndicatorAnalysis function.
 * - TechnicalIndicatorAnalysisOutput - The return type for the technicalIndicatorAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TechnicalIndicatorAnalysisInputSchema = z.object({
  currentPrice: z.number().describe('The current price of Bitcoin.'),
  movingAverages: z.object({
    shortTerm: z.number().describe('The value of the short-term moving average (e.g., 50-day MA).'),
    longTerm: z.number().describe('The value of the long-term moving average (e.g., 200-day MA).'),
  }).describe('Current moving average values for Bitcoin.'),
  rsi: z.number().min(0).max(100).describe('The current Relative Strength Index (RSI) for Bitcoin, typically between 0 and 100.'),
  macd: z.object({
    macdLine: z.number().describe('The current MACD line value.'),
    signalLine: z.number().describe('The current signal line value.'),
    histogram: z.number().describe('The current MACD histogram value.'),
  }).describe('Current Moving Average Convergence Divergence (MACD) values for Bitcoin.'),
});
export type TechnicalIndicatorAnalysisInput = z.infer<typeof TechnicalIndicatorAnalysisInputSchema>;

const TechnicalIndicatorAnalysisOutputSchema = z.object({
  analysis: z.string().describe('A natural language analysis of the current Bitcoin technical indicators, explaining their state and potential market implications.'),
});
export type TechnicalIndicatorAnalysisOutput = z.infer<typeof TechnicalIndicatorAnalysisOutputSchema>;

export async function technicalIndicatorAnalysis(input: TechnicalIndicatorAnalysisInput): Promise<TechnicalIndicatorAnalysisOutput> {
  return technicalIndicatorAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'technicalIndicatorAnalysisPrompt',
  input: {schema: TechnicalIndicatorAnalysisInputSchema},
  output: {schema: TechnicalIndicatorAnalysisOutputSchema},
  prompt: `You are an expert financial analyst specializing in cryptocurrency markets. Your task is to provide a concise and clear natural language analysis of Bitcoin's current technical indicators. Explain the current state of the Moving Averages, RSI, and MACD, and their potential market implications for Bitcoin's price.

Here is the current Bitcoin market data:
Current Bitcoin Price: {{{currentPrice}}}

Moving Averages:
- Short-term Moving Average: {{{movingAverages.shortTerm}}}
- Long-term Moving Average: {{{movingAverages.longTerm}}}

Relative Strength Index (RSI): {{{rsi}}}

Moving Average Convergence Divergence (MACD):
- MACD Line: {{{macd.macdLine}}}
- Signal Line: {{{macd.signalLine}}}
- Histogram: {{{macd.histogram}}}

Based on this data, provide your analysis, focusing on how these indicators suggest potential future price movements or market sentiment. Do not offer financial advice, but interpret the technical signals.`,
});

const technicalIndicatorAnalysisFlow = ai.defineFlow(
  {
    name: 'technicalIndicatorAnalysisFlow',
    inputSchema: TechnicalIndicatorAnalysisInputSchema,
    outputSchema: TechnicalIndicatorAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
