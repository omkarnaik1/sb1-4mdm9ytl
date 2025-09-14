import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  TrendingUp, 
  TrendingDown, 
  Calendar,
  Brain,
  BarChart3,
  Target
} from 'lucide-react';
import { generateMockStockData, generateLSTMPrediction } from '../utils/mockData';
import StockChart from '../components/StockChart';
import PredictionChart from '../components/PredictionChart';
import PredictionTable from '../components/PredictionTable';

interface StockData {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

interface PredictionData {
  date: string;
  predicted: number;
  confidence: number;
}

export default function StockDetails() {
  const { symbol } = useParams<{ symbol: string }>();
  const [stockData, setStockData] = useState<StockData[]>([]);
  const [predictions, setPredictions] = useState<PredictionData[]>([]);
  const [loading, setLoading] = useState(true);
  const [predicting, setPredicting] = useState(false);
  const [selectedTimeframe, setSelectedTimeframe] = useState('1Y');

  useEffect(() => {
    if (!symbol) return;

    // Simulate loading stock data
    setTimeout(() => {
      const days = selectedTimeframe === '1M' ? 30 : selectedTimeframe === '6M' ? 180 : 365;
      const data = generateMockStockData(symbol, days);
      setStockData(data);
      setLoading(false);
    }, 1000);
  }, [symbol, selectedTimeframe]);

  const generatePrediction = async () => {
    if (!stockData.length) return;

    setPredicting(true);
    // Simulate LSTM prediction generation
    setTimeout(() => {
      const predictionData = generateLSTMPrediction(stockData, 30);
      setPredictions(predictionData);
      setPredicting(false);
    }, 3000);
  };

  const getStockName = (symbol: string) => {
    const names: Record<string, string> = {
      'AAPL': 'Apple Inc.',
      'GOOGL': 'Alphabet Inc.',
      'MSFT': 'Microsoft Corporation',
      'AMZN': 'Amazon.com Inc.',
      'TSLA': 'Tesla Inc.',
      'META': 'Meta Platforms Inc.'
    };
    return names[symbol] || `${symbol} Corporation`;
  };

  if (loading || !symbol) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const latestData = stockData[stockData.length - 1];
  const previousData = stockData[stockData.length - 2];
  const change = latestData.close - previousData.close;
  const changePercent = (change / previousData.close) * 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link
              to="/dashboard"
              className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <div className="flex items-center space-x-3">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {symbol}
                </h1>
                <div className={`flex items-center space-x-1 ${
                  change >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  {change >= 0 ? (
                    <TrendingUp className="h-5 w-5" />
                  ) : (
                    <TrendingDown className="h-5 w-5" />
                  )}
                  <span className="font-medium">
                    {change >= 0 ? '+' : ''}{changePercent.toFixed(2)}%
                  </span>
                </div>
              </div>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                {getStockName(symbol)}
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                ${latestData.close.toFixed(2)}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {['1M', '6M', '1Y'].map((timeframe) => (
              <button
                key={timeframe}
                onClick={() => setSelectedTimeframe(timeframe)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  selectedTimeframe === timeframe
                    ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                }`}
              >
                {timeframe}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stock Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <div className="flex items-center space-x-2 mb-6">
          <BarChart3 className="h-5 w-5 text-gray-500" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Price History
          </h2>
        </div>
        <StockChart data={stockData} />
      </div>

      {/* ML Prediction Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Brain className="h-5 w-5 text-purple-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              LSTM Price Prediction
            </h2>
          </div>
          <button
            onClick={generatePrediction}
            disabled={predicting}
            className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {predicting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Target className="h-4 w-4" />
                <span>Generate Prediction</span>
              </>
            )}
          </button>
        </div>

        {predicting && (
          <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-4 mb-6">
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-purple-600"></div>
              <div>
                <p className="font-medium text-purple-800 dark:text-purple-200">
                  Running LSTM Model
                </p>
                <p className="text-sm text-purple-600 dark:text-purple-400">
                  Analyzing {stockData.length} days of historical data to predict future prices...
                </p>
              </div>
            </div>
          </div>
        )}

        {predictions.length > 0 && !predicting && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="text-md font-medium text-gray-900 dark:text-white mb-4">
                  Prediction Chart
                </h3>
                <PredictionChart 
                  historicalData={stockData.slice(-30)} 
                  predictions={predictions} 
                />
              </div>
              <div>
                <h3 className="text-md font-medium text-gray-900 dark:text-white mb-4">
                  Prediction Data
                </h3>
                <PredictionTable predictions={predictions} />
              </div>
            </div>
            
            {/* Model Info */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">Model Information</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Model Type:</span>
                  <p className="font-medium text-gray-900 dark:text-white">LSTM Neural Network</p>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Training Data:</span>
                  <p className="font-medium text-gray-900 dark:text-white">{stockData.length} days</p>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Prediction Period:</span>
                  <p className="font-medium text-gray-900 dark:text-white">30 days</p>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Avg. Confidence:</span>
                  <p className="font-medium text-green-600 dark:text-green-400">
                    {(predictions.reduce((acc, p) => acc + p.confidence, 0) / predictions.length).toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {predictions.length === 0 && !predicting && (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <Brain className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Click "Generate Prediction" to run LSTM analysis</p>
          </div>
        )}
      </div>

      {/* Stock Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">Open</p>
          <p className="text-xl font-bold text-gray-900 dark:text-white">
            ${latestData.open.toFixed(2)}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">High</p>
          <p className="text-xl font-bold text-green-600 dark:text-green-400">
            ${latestData.high.toFixed(2)}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">Low</p>
          <p className="text-xl font-bold text-red-600 dark:text-red-400">
            ${latestData.low.toFixed(2)}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">Volume</p>
          <p className="text-xl font-bold text-gray-900 dark:text-white">
            {(latestData.volume / 1000000).toFixed(1)}M
          </p>
        </div>
      </div>
    </div>
  );
}