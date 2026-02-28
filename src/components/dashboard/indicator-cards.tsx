import type { BitcoinDataPoint } from '@/lib/data';
import { DollarSign, BarChart3, TrendingUp, Wallet } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

type IndicatorCardsProps = {
  latestData: BitcoinDataPoint;
};

export function IndicatorCards({ latestData }: IndicatorCardsProps) {
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);

  const formatCompact = (value: number) =>
    new Intl.NumberFormat('en-US', {
      notation: 'compact',
      compactDisplay: 'short',
    }).format(value);

  const indicators = [
    {
      title: 'Current Price',
      value: formatCurrency(latestData.price),
      icon: DollarSign,
      description: 'Latest market price',
    },
    {
      title: 'Volume (24h)',
      value: formatCompact(latestData.volume),
      icon: BarChart3,
      description: 'Total trading volume',
    },
    {
      title: 'RSI',
      value: latestData.rsi.toFixed(2),
      icon: TrendingUp,
      description: 'Relative Strength Index',
    },
    {
      title: 'MACD',
      value: latestData.macd.toFixed(2),
      icon: Wallet,
      description: 'Moving Average Convergence Divergence',
    },
  ];

  return (
    <>
      {indicators.map((indicator) => (
        <Card key={indicator.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {indicator.title}
            </CardTitle>
            <indicator.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{indicator.value}</div>
            <p className="text-xs text-muted-foreground">
              {indicator.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
