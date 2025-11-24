import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const FactorBreakdownChart = () => {
  const data = {
    labels: [
      'Payment History (35%)',
      'Credit Utilization (30%)',
      'Credit Age (15%)',
      'Credit Mix (10%)',
      'Hard Inquiries (10%)',
    ],
    datasets: [
      {
        label: 'Credit Score Factors',
        data: [35, 30, 15, 10, 10],
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',   // Red - Payment History (most important)
          'rgba(249, 115, 22, 0.8)',  // Orange - Utilization
          'rgba(234, 179, 8, 0.8)',   // Yellow - Age
          'rgba(34, 197, 94, 0.8)',   // Green - Mix
          'rgba(59, 130, 246, 0.8)',  // Blue - Inquiries
        ],
        borderColor: [
          'rgba(239, 68, 68, 1)',
          'rgba(249, 115, 22, 1)',
          'rgba(234, 179, 8, 1)',
          'rgba(34, 197, 94, 1)',
          'rgba(59, 130, 246, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 15,
          font: {
            size: 12,
            weight: 'bold',
          },
          usePointStyle: true,
          pointStyle: 'circle',
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleFont: {
          size: 14,
          weight: 'bold',
        },
        bodyFont: {
          size: 13,
        },
        callbacks: {
          label: function(context) {
            const label = context.label || '';
            const value = context.parsed || 0;
            return `${label}: ${value}% of your credit score`;
          },
        },
      },
    },
  };

  return (
    <div className="card animate-scaleIn">
      <h2 className="text-2xl font-bold text-navy-900 mb-4">
        Credit Score Breakdown
      </h2>
      <p className="text-sm text-gray-600 mb-4">
        Understand how each factor contributes to your overall credit score
      </p>
      
      <div className="h-80">
        <Pie data={data} options={options} />
      </div>
      
      <div className="mt-6 space-y-3">
        <div className="p-3 bg-red-50 border-l-4 border-red-500 rounded">
          <h4 className="text-sm font-bold text-red-900 mb-1">
            🔴 Payment History (35%) - CRITICAL
          </h4>
          <p className="text-xs text-red-800">
            The most important factor. Always pay bills on time to protect your score.
          </p>
        </div>
        
        <div className="p-3 bg-orange-50 border-l-4 border-orange-500 rounded">
          <h4 className="text-sm font-bold text-orange-900 mb-1">
            🟠 Credit Utilization (30%) - HIGH
          </h4>
          <p className="text-xs text-orange-800">
            Keep balances under 30% of your credit limit. Under 10% is ideal.
          </p>
        </div>
        
        <div className="p-3 bg-yellow-50 border-l-4 border-yellow-500 rounded">
          <h4 className="text-sm font-bold text-yellow-900 mb-1">
            🟡 Credit Age (15%) - MEDIUM
          </h4>
          <p className="text-xs text-yellow-800">
            Longer credit history helps. Keep old accounts open even if unused.
          </p>
        </div>
        
        <div className="flex gap-3">
          <div className="flex-1 p-3 bg-green-50 border-l-4 border-green-500 rounded">
            <h4 className="text-xs font-bold text-green-900 mb-1">
              🟢 Mix (10%)
            </h4>
            <p className="text-xs text-green-800">
              Having varied credit types helps slightly.
            </p>
          </div>
          
          <div className="flex-1 p-3 bg-blue-50 border-l-4 border-blue-500 rounded">
            <h4 className="text-xs font-bold text-blue-900 mb-1">
              🔵 Inquiries (10%)
            </h4>
            <p className="text-xs text-blue-800">
              Minimize hard credit checks when possible.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FactorBreakdownChart;

