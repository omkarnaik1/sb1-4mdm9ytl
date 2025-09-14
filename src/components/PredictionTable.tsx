import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface PredictionData {
  date: string;
  predicted: number;
  confidence: number;
}

interface PredictionTableProps {
  predictions: PredictionData[];
}

export default function PredictionTable({ predictions }: PredictionTableProps) {
  const firstPrice = predictions[0]?.predicted || 0;

  return (
    <div className="max-h-64 overflow-y-auto">
      <div className="space-y-2">
        {predictions.slice(0, 10).map((prediction, index) => {
          const change = index > 0 ? prediction.predicted - predictions[index - 1].predicted : 0;
          const changePercent = index > 0 ? (change / predictions[index - 1].predicted) * 100 : 0;
          
          return (
            <div key={prediction.date} className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {new Date(prediction.date).toLocaleDateString('en-US', { 
                    weekday: 'short',
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Day {index + 1}
                </p>
              </div>
              <div className="flex-1 text-center">
                <p className="font-semibold text-gray-900 dark:text-white">
                  ${prediction.predicted.toFixed(2)}
                </p>
                {index > 0 && (
                  <div className={`flex items-center justify-center space-x-1 text-xs ${
                    change >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  }`}>
                    {change >= 0 ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    <span>
                      {change >= 0 ? '+' : ''}{changePercent.toFixed(1)}%
                    </span>
                  </div>
                )}
              </div>
              <div className="flex-1 text-right">
                <div className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                  prediction.confidence >= 80 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                    : prediction.confidence >= 60
                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                    : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                }`}>
                  {prediction.confidence.toFixed(0)}%
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {predictions.length > 10 && (
        <div className="text-center py-2">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Showing 10 of {predictions.length} predictions
          </span>
        </div>
      )}
    </div>
  );
}