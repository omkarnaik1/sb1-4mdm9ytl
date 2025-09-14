export interface StockData {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface PredictionData {
  date: string;
  predicted: number;
  confidence: number;
}

export function generateMockStockData(symbol: string, days: number): StockData[] {
  const data: StockData[] = [];
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  
  // Base prices for different stocks
  const basePrices: Record<string, number> = {
    'AAPL': 150,
    'GOOGL': 2800,
    'MSFT': 300,
    'AMZN': 3200,
    'TSLA': 800,
    'META': 250,
    'NFLX': 450,
    'NVDA': 500
  };
  
  let basePrice = basePrices[symbol] || 100;
  let currentPrice = basePrice;
  
  for (let i = 0; i < days; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    
    // Generate realistic price movement
    const volatility = 0.02; // 2% daily volatility
    const trend = 0.0002; // Small upward trend
    
    const randomFactor = (Math.random() - 0.5) * 2 * volatility;
    const priceChange = currentPrice * (trend + randomFactor);
    
    const open = currentPrice;
    const close = currentPrice + priceChange;
    const high = Math.max(open, close) * (1 + Math.random() * 0.01);
    const low = Math.min(open, close) * (1 - Math.random() * 0.01);
    const volume = Math.floor(Math.random() * 50000000) + 10000000;
    
    data.push({
      date: date.toISOString().split('T')[0],
      open: Math.round(open * 100) / 100,
      high: Math.round(high * 100) / 100,
      low: Math.round(low * 100) / 100,
      close: Math.round(close * 100) / 100,
      volume
    });
    
    currentPrice = close;
  }
  
  return data;
}

export function generateLSTMPrediction(historicalData: StockData[], days: number): PredictionData[] {
  const predictions: PredictionData[] = [];
  const lastPrice = historicalData[historicalData.length - 1].close;
  let currentPrice = lastPrice;
  
  const startDate = new Date(historicalData[historicalData.length - 1].date);
  
  for (let i = 1; i <= days; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    
    // Simulate LSTM prediction with some realistic patterns
    const trendFactor = 0.001; // Slight upward trend
    const volatility = 0.015; // Reduced volatility for predictions
    const confidenceDecay = Math.exp(-i * 0.05); // Confidence decreases over time
    
    const randomFactor = (Math.random() - 0.5) * 2 * volatility;
    const priceChange = currentPrice * (trendFactor + randomFactor);
    
    currentPrice = currentPrice + priceChange;
    
    const baseConfidence = 85;
    const confidence = Math.max(50, baseConfidence * confidenceDecay + (Math.random() - 0.5) * 10);
    
    predictions.push({
      date: date.toISOString().split('T')[0],
      predicted: Math.round(currentPrice * 100) / 100,
      confidence: Math.round(confidence * 10) / 10
    });
  }
  
  return predictions;
}