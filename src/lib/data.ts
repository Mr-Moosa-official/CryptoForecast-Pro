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
  // Pad the beginning with initial values to match array length
  const firstSma = sma[0];
  const padding = Array(period - 1).fill(firstSma);
  return padding.concat(sma);
}

// Exponential moving average calculator
function calculateEMA(data: number[], period: number): number[] {
  const k = 2 / (period + 1);
  const ema = [data[0]];
  for (let i = 1; i < data.length; i++) {
    ema.push(data[i] * k + ema[i - 1] * (1 - k));
  }
  return ema;
}


// Relative Strength Index (RSI) calculator
function calculateRSI(data: number[], period: number = 14): number[] {
    const rsi = [];
    let avgGain = 0;
    let avgLoss = 0;

    // Calculate initial average gain and loss
    for (let i = 1; i <= period; i++) {
        const diff = data[i] - data[i-1];
        if (diff >= 0) {
            avgGain += diff;
        } else {
            avgLoss -= diff;
        }
    }
    avgGain /= period;
    avgLoss /= period;

    let rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
    rsi.push(100 - (100 / (1 + rs)));

    // Calculate subsequent RSI values
    for (let i = period + 1; i < data.length; i++) {
        const diff = data[i] - data[i-1];
        let gain = 0;
        let loss = 0;
        if (diff >= 0) {
            gain = diff;
        } else {
            loss = -diff;
        }
        avgGain = (avgGain * (period - 1) + gain) / period;
        avgLoss = (avgLoss * (period - 1) + loss) / period;

        rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
        rsi.push(100 - (100 / (1 + rs)));
    }
    
    // Pad beginning to match data length
    const firstRsi = rsi[0];
    const padding = Array(data.length - rsi.length).fill(firstRsi);
    return padding.concat(rsi);
}

// MACD calculator
function calculateMACD(data: number[], shortPeriod: number, longPeriod: number, signalPeriod: number) {
    const emaShort = calculateEMA(data, shortPeriod);
    const emaLong = calculateEMA(data, longPeriod);
    
    const macdLine = emaShort.map((val, index) => val - emaLong[index]);
    const signalLine = calculateEMA(macdLine, signalPeriod);
    const histogram = macdLine.map((val, index) => val - signalLine[index]);
    
    return { macdLine, signalLine, histogram };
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
  const { macdLine, signalLine, histogram } = calculateMACD(prices, 12, 26, 9);


  for (let i = 0; i < 90; i++) {
    currentDate.setDate(currentDate.getDate() + 1);
    
    const volume = 20000000000 + (Math.random() * 15000000000); // 20B to 35B
    
    data.push({
      date: currentDate.toISOString().split('T')[0],
      price: prices[i],
      volume,
      sma_short: smaShort[i],
      sma_long: smaLong[i],
      rsi: rsi[i],
      macd: macdLine[i],
      signal: signalLine[i],
      histogram: histogram[i],
    });
  }

  return data;
}

export { generateBitcoinData as getBitcoinData };
