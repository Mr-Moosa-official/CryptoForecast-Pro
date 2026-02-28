'use client';

import type { BitcoinDataPoint } from '@/lib/data';
import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

type PriceChartProps = {
  historicalData: BitcoinDataPoint[];
  predictionData?: { date: string; price: number }[];
};

export function PriceChart({
  historicalData,
  predictionData,
}: PriceChartProps) {
  const chartData = historicalData.map((d) => ({
    date: d.date,
    Price: d.price,
    Volume: d.volume,
    'Moving Average (S)': d.sma_short,
    'Moving Average (L)': d.sma_long,
  }));

  if (predictionData) {
    predictionData.forEach((d) => {
      chartData.push({
        date: d.date,
        'Predicted Price': d.price,
      });
    });
  }

  return (
    <div className="h-[450px] w-full">
      <ResponsiveContainer>
        <ComposedChart
          data={chartData}
          margin={{
            top: 5,
            right: 20,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="date"
            tickFormatter={(str) => {
              const date = new Date(str);
              return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              });
            }}
            tick={{ fontSize: 12 }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            yAxisId="left"
            orientation="left"
            tickFormatter={(value) =>
              `$${(value / 1000).toLocaleString()}k`
            }
            tick={{ fontSize: 12 }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            tickFormatter={(value) => `${(value / 1e9).toFixed(1)}B`}
            tick={{ fontSize: 12 }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(var(--background))',
              borderColor: 'hsl(var(--border))',
              borderRadius: 'var(--radius)',
            }}
            labelStyle={{ color: 'hsl(var(--foreground))' }}
            formatter={(value, name) => {
                if (name === 'Price' || name === 'Predicted Price' || name.includes('Moving Average')) {
                    return [`$${Number(value).toLocaleString(undefined, { maximumFractionDigits: 0})}`];
                }
                if (name === 'Volume') {
                    return [`${(Number(value) / 1e9).toFixed(2)}B`];
                }
                return [value];
            }}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar
            yAxisId="right"
            dataKey="Volume"
            fill="hsl(var(--chart-3))"
            barSize={20}
            opacity={0.3}
          />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="Price"
            stroke="hsl(var(--chart-1))"
            strokeWidth={2}
            dot={false}
          />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="Moving Average (S)"
            stroke="hsl(var(--chart-4))"
            strokeWidth={1.5}
            dot={false}
            strokeDasharray="5 5"
          />
           <Line
            yAxisId="left"
            type="monotone"
            dataKey="Moving Average (L)"
            stroke="hsl(var(--chart-5))"
            strokeWidth={1.5}
            dot={false}
            strokeDasharray="5 5"
          />
          {predictionData && (
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="Predicted Price"
              stroke="hsl(var(--chart-2))"
              strokeWidth={2}
              strokeDasharray="3 3"
              dot={false}
            />
          )}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
