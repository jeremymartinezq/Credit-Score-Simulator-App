import { useEffect } from 'react';
import useSimulationStore from '../store/useSimulationStore';
import Navbar from '../components/Layout/Navbar';
import { Clock, TrendingUp, TrendingDown, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const History = () => {
  const { history, historyTotal, isLoadingHistory, loadHistory } = useSimulationStore();

  useEffect(() => {
    loadHistory(50);
  }, [loadHistory]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link
            to="/dashboard"
            className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </Link>
          <div>
            <h1 className="text-4xl font-bold text-navy-900 mb-2">
              Simulation History
            </h1>
            <p className="text-lg text-gray-600">
              View all your past credit score simulations
            </p>
          </div>
        </div>

        {/* Loading State */}
        {isLoadingHistory && (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        )}

        {/* Empty State */}
        {!isLoadingHistory && (!history || history.length === 0) && (
          <div className="card text-center py-16">
            <Clock className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              No Simulations Yet
            </h2>
            <p className="text-gray-600 mb-6">
              Run your first simulation to see results here
            </p>
            <Link to="/dashboard" className="btn-primary inline-flex items-center gap-2">
              Go to Dashboard
            </Link>
          </div>
        )}

        {/* History Grid */}
        {!isLoadingHistory && history && history.length > 0 && (
          <>
            <div className="mb-4 text-sm text-gray-600">
              Showing {history.length} of {historyTotal} simulations
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {history.map((sim) => (
                <div key={sim.id} className="card hover:shadow-md transition-shadow">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
                    <div className="flex items-center gap-3">
                      {sim.score_change > 0 ? (
                        <div className="p-2 bg-green-100 rounded-lg">
                          <TrendingUp className="w-6 h-6 text-green-600" />
                        </div>
                      ) : sim.score_change < 0 ? (
                        <div className="p-2 bg-red-100 rounded-lg">
                          <TrendingDown className="w-6 h-6 text-red-600" />
                        </div>
                      ) : (
                        <div className="p-2 bg-gray-100 rounded-lg">
                          <div className="w-6 h-6" />
                        </div>
                      )}
                      <div>
                        <div className="text-2xl font-bold text-navy-900">
                          {sim.result_score}
                        </div>
                        <div className="text-sm text-gray-500">
                          Credit Score
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div
                        className={`text-xl font-bold ${
                          sim.score_change > 0
                            ? 'text-green-600'
                            : sim.score_change < 0
                            ? 'text-red-600'
                            : 'text-gray-600'
                        }`}
                      >
                        {sim.score_change > 0 ? '+' : ''}{sim.score_change}
                      </div>
                      <div className="text-sm text-gray-500">
                        Change
                      </div>
                    </div>
                  </div>

                  {/* Parameters */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Starting Score</div>
                      <div className="font-semibold text-gray-900">{sim.current_score}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Credit Utilization</div>
                      <div className="font-semibold text-gray-900">{sim.utilization}%</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Payment History</div>
                      <div className="font-semibold text-gray-900">{sim.payment_history}%</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Account Age</div>
                      <div className="font-semibold text-gray-900">
                        {Math.floor(sim.account_age / 12)}y {sim.account_age % 12}m
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Hard Inquiries</div>
                      <div className="font-semibold text-gray-900">{sim.inquiries}</div>
                    </div>
                  </div>

                  {/* Actions */}
                  {(sim.missed_payment || sim.add_card || sim.pay_off_debt) && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {sim.missed_payment && (
                        <span className="text-xs px-3 py-1 bg-red-100 text-red-700 rounded-full font-medium">
                          Missed Payment
                        </span>
                      )}
                      {sim.pay_off_debt && (
                        <span className="text-xs px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">
                          Paid Off Debt
                        </span>
                      )}
                      {sim.add_card && (
                        <span className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                          Opened New Card
                        </span>
                      )}
                    </div>
                  )}

                  {/* Insights */}
                  {sim.insights && (
                    <div className="bg-gray-50 rounded-lg p-3 mb-4">
                      <div className="text-xs text-gray-600 leading-relaxed">
                        {sim.insights.split('.')[0]}.
                      </div>
                    </div>
                  )}

                  {/* Date */}
                  <div className="text-xs text-gray-500 flex items-center gap-2">
                    <Clock className="w-3 h-3" />
                    {formatDate(sim.created_at)}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default History;

