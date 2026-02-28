export type BitcoinDataPoint = {
  date: string;
  price: number;
  volume: number;
  sma_short: number;
  sma_long: number;
  rsi: number;
  macd: number;
  signal: number;
  histogram: number;
};

// Simple moving average calculator
function calculateSMA(data: number[], period: number): number[] {
  const sma = [];
  for (let i = 0; i <= data.length - period; i++) {
    const slice = data.slice(i, i + period);
    const sum = slice.reduce((acc, val) => acc + val, 0);
    sma.push(sum / period);
  }
  // Pad the beginning with nulls or initial values
  return Array(period - 1).fill(sma[0]).concat(sma);
}

// Relative Strength Index (RSI) calculator
function calculateRSI(data: number[], period: number = 14): number[] {
    const rsi: (number | null)[] = Array(data.length).fill(null);
    let gains = 0;
    let losses = 0;

    for (let i = 1; i < data.length; i++) {
        const diff = data[i] - data[i - 1];
        if (i <= period) {
            if (diff >= 0) {
                gains += diff;
            } else {
                losses -= diff;
            }
            if (i === period) {
                let avgGain = gains / period;
                let avgLoss = losses / period;
                const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
                rsi[i] = 100 - (100 / (1 + rs));
            }
        } else {
            let prevAvgGain = (gains / period);
            let prevAvgLoss = (losses / period);
            
            let currentGain = 0;
            let currentLoss = 0;

            if (diff >= 0) {
                currentGain = diff;
            } else {
                currentLoss = -diff;
            }

            const avgGain = (prevAvgGain * (period - 1) + currentGain) / period;
            const avgLoss = (prevAvgLoss * (period - 1) + currentLoss) / period;

            gains = avgGain * period;
            losses = avgLoss * period;

            const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
            rsi[i] = 100 - (100 / (1 + rs));
        }
    }
    // Fill initial nulls
    for(let i=0; i<period; i++) {
        rsi[i] = rsi[period] ?? 50;
    }

    return rsi as number[];
}

function generateBitcoinData(): BitcoinDataPoint[] {
  const data: BitcoinDataPoint[] = [];
  let currentDate = new Date();
  currentDate.setDate(currentDate.getDate() - 90);
  let price = 60000;
  
  const prices: number[] = [];

  for (let i = 0; i < 90; i++) {
    const changePercent = (Math.random() - 0.48) * 0.1; // -4.8% to +5.2% daily change
    price *= (1 + changePercent);
    prices.push(price);
  }

  const smaShort = calculateSMA(prices, 10);
  const smaLong = calculateSMA(prices, 50);
  const rsi = calculateRSI(prices, 14);

  // Simplified MACD
  const ema12 = calculateSMA(prices, 12);
  const ema26 = calculateSMA(prices, 26);


  for (let i = 0; i < 90; i++) {
    currentDate.setDate(currentDate.getDate() + 1);
    
    const volume = 20000000000 + (Math.random() * 15000000000); // 20B to 35B
    const macdLine = ema12[i] - ema26[i];
    
    // Fake signal line and histogram for display
    const signal = macdLine * (0.95 + Math.random() * 0.1);
    const histogram = macdLine - signal;

    data.push({
      date: currentDate.toISOString().split('T')[0],
      price: prices[i],
      volume,
      sma_short: smaShort[i],
      sma_long: smaLong[i],
      rsi: rsi[i],
      macd: macdLine,
      signal: signal,
      histogram: histogram,
    });
  }

  return data;
}

export { generateBitcoinData as getBitcoinData };
