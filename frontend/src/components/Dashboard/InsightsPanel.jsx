import { Lightbulb } from 'lucide-react';

const InsightsPanel = ({ insights, scoreChange }) => {
  if (!insights) {
    return (
      <div className="card bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Lightbulb className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-navy-900 mb-2">
              Insights
            </h3>
            <p className="text-gray-700">
              Adjust the credit factors and actions, then run a simulation to see personalized insights about how your credit score could change.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Determine color based on score change
  const getChangeColor = () => {
    if (scoreChange > 20) return 'text-green-700 bg-green-50 border-green-200';
    if (scoreChange > 0) return 'text-blue-700 bg-blue-50 border-blue-200';
    if (scoreChange === 0) return 'text-gray-700 bg-gray-50 border-gray-200';
    if (scoreChange > -20) return 'text-orange-700 bg-orange-50 border-orange-200';
    return 'text-red-700 bg-red-50 border-red-200';
  };

  const getChangeIcon = () => {
    if (scoreChange > 0) return '📈';
    if (scoreChange < 0) return '📉';
    return '➡️';
  };

  return (
    <div className={`card border-2 ${getChangeColor()}`}>
      <div className="flex items-start gap-3">
        <div className="p-2 bg-white bg-opacity-50 rounded-lg">
          <Lightbulb className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-navy-900">
              Simulation Insights
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{getChangeIcon()}</span>
              <span className="text-xl font-bold">
                {scoreChange > 0 ? '+' : ''}{scoreChange} points
              </span>
            </div>
          </div>
          
          <div className="prose prose-sm max-w-none">
            <p className="text-base leading-relaxed whitespace-pre-line">
              {insights}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightsPanel;

