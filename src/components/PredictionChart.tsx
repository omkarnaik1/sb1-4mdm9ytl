import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useTheme } from '../contexts/ThemeContext';

interface HistoricalData {
  date: string;
  close: number;
}

interface PredictionData {
  date: string;
  predicted: number;
  confidence: number;
}

interface PredictionChartProps {
  historicalData: HistoricalData[];
  predictions: PredictionData[];
}

export default function PredictionChart({ historicalData, predictions }: PredictionChartProps) {
  const { isDark } = useTheme();

  const formatData = () => {
    const historical = historicalData.map(item => ({
      date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      actual: item.close,
      predicted: null,
      confidence: null
    }));

    const predicted = predictions.map(item => ({
      date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      actual: null,
      predicted: item.predicted,
      confidence: item.confidence
    }));

    return [...historical, ...predicted];
  };

  const combinedData = formatData();

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={combinedData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke={isDark ? '#374151' : '#e5e7eb'} 
          />
          <XAxis 
            dataKey="date" 
            stroke={isDark ? '#9ca3af' : '#6b7280'}
            fontSize={12}
          />
          <YAxis 
            stroke={isDark ? '#9ca3af' : '#6b7280'}
            fontSize={12}
            tickFormatter={(value) => `$${value.toFixed(0)}`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: isDark ? '#1f2937' : '#ffffff',
              border: `1px solid ${isDark ? '#374151' : '#e5e7eb'}`,
              borderRadius: '8px',
              color: isDark ? '#ffffff' : '#000000'
            }}
            formatter={(value: number | null, name: string) => {
              if (value === null) return ['-', name];
              if (name === 'confidence') return [`${value.toFixed(1)}%`, 'Confidence'];
              return [`$${value.toFixed(2)}`, name === 'actual' ? 'Actual Price' : 'Predicted Price'];
            }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="actual" 
            stroke="#3b82f6" 
            strokeWidth={2}
            dot={false}
            name="Historical Price"
            connectNulls={false}
          />
          <Line 
            type="monotone" 
            dataKey="predicted" 
            stroke="#8b5cf6" 
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
            name="Predicted Price"
            connectNulls={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}