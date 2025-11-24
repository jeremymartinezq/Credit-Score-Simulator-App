import { useEffect } from 'react';
import useSimulationStore from '../../store/useSimulationStore';
import { Clock, TrendingUp, TrendingDown } from 'lucide-react';
import { SkeletonHistory } from '../Common/SkeletonLoader';

const SimulationHistory = () => {
  const { history, historyTotal, isLoadingHistory, loadHistory } = useSimulationStore();

  useEffect(() => {
    loadHistory(10);
  }, [loadHistory]);

  if (isLoadingHistory) {
    return <SkeletonHistory />;
  }

  if (!history || history.length === 0) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold text-navy-900 mb-4">
          Recent Simulations
        </h3>
        <div className="text-center py-8 text-gray-500">
          <Clock className="w-12 h-12 mx-auto mb-3 text-gray-400" />
          <p>No simulations yet</p>
          <p className="text-sm mt-1">Run your first simulation to see results here</p>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-navy-900">
          Recent Simulations
        </h3>
        <span className="text-sm text-gray-500">
          {historyTotal} total
        </span>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto scrollbar-thin">
        {history.map((sim) => (
          <div
            key={sim.id}
            className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                {sim.score_change > 0 ? (
                  <TrendingUp className="w-5 h-5 text-green-600" />
                ) : sim.score_change < 0 ? (
                  <TrendingDown className="w-5 h-5 text-red-600" />
                ) : (
                  <div className="w-5 h-5" />
                )}
                <span className="font-semibold text-navy-900">
                  Score: {sim.result_score}
                </span>
              </div>
              <span
                className={`text-sm font-medium ${
                  sim.score_change > 0
                    ? 'text-green-600'
                    : sim.score_change < 0
                    ? 'text-red-600'
                    : 'text-gray-600'
                }`}
              >
                {sim.score_change > 0 ? '+' : ''}{sim.score_change}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-2">
              <div>Utilization: {sim.utilization}%</div>
              <div>Payment: {sim.payment_history}%</div>
              <div>Age: {Math.floor(sim.account_age / 12)}y {sim.account_age % 12}m</div>
              <div>Inquiries: {sim.inquiries}</div>
            </div>

            {(sim.missed_payment || sim.add_card || sim.pay_off_debt) && (
              <div className="flex flex-wrap gap-1 mb-2">
                {sim.missed_payment && (
                  <span className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded">
                    Missed Payment
                  </span>
                )}
                {sim.pay_off_debt && (
                  <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">
                    Paid Debt
                  </span>
                )}
                {sim.add_card && (
                  <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">
                    New Card
                  </span>
                )}
              </div>
            )}

            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>{formatDate(sim.created_at)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SimulationHistory;

