import useSimulationStore from '../../store/useSimulationStore';
import Tooltip from '../Common/Tooltip';
import { getQuickTip } from '../../data/creditGlossary';

const CreditFactors = () => {
  const {
    currentScore,
    utilization,
    paymentHistory,
    accountAge,
    inquiries,
    setCurrentScore,
    setUtilization,
    setPaymentHistory,
    setAccountAge,
    setInquiries,
  } = useSimulationStore();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-navy-900">Credit Factors</h2>

      {/* Current Score */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-lg font-semibold text-gray-700 flex items-center gap-2">
            Current Score
            <Tooltip content={getQuickTip("Credit Score")} />
          </label>
          <span className="text-2xl font-bold text-primary-600">
            {currentScore}
          </span>
        </div>
        <input
          type="range"
          min="300"
          max="850"
          step="5"
          value={currentScore}
          onChange={(e) => setCurrentScore(Number(e.target.value))}
          className="range-slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>300</span>
          <span>850</span>
        </div>
      </div>

      {/* Credit Utilization */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-lg font-semibold text-gray-700 flex items-center gap-2">
            Credit Utilization
            <Tooltip content={getQuickTip("Credit Utilization")} />
          </label>
          <span className="text-xl font-bold text-navy-800">
            {utilization}%
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          step="1"
          value={utilization}
          onChange={(e) => setUtilization(Number(e.target.value))}
          className="range-slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>0%</span>
          <span>100%</span>
        </div>
        <p className="text-xs text-gray-600 mt-2">
          {utilization <= 10 && '✅ Excellent! Under 10% is ideal.'}
          {utilization > 10 && utilization <= 30 && '✨ Good! Under 30% is recommended.'}
          {utilization > 30 && utilization <= 50 && '⚠️ Consider reducing to under 30%.'}
          {utilization > 50 && '❌ High utilization negatively impacts your score.'}
        </p>
      </div>

      {/* Payment History */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-lg font-semibold text-gray-700 flex items-center gap-2">
            Payment History
            <Tooltip content={getQuickTip("Payment History")} />
          </label>
          <span className="text-xl font-bold text-navy-800">
            {paymentHistory}%
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          step="1"
          value={paymentHistory}
          onChange={(e) => setPaymentHistory(Number(e.target.value))}
          className="range-slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>0%</span>
          <span>100%</span>
        </div>
        <p className="text-xs text-gray-600 mt-2">
          {paymentHistory === 100 && '⭐ Perfect! Keep up the excellent payment record.'}
          {paymentHistory >= 95 && paymentHistory < 100 && '✅ Great! Very strong payment history.'}
          {paymentHistory >= 80 && paymentHistory < 95 && '⚠️ Good, but aim for 100% on-time payments.'}
          {paymentHistory < 80 && '❌ Payment history is the #1 factor. Prioritize on-time payments.'}
        </p>
      </div>

      {/* Account Age */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-lg font-semibold text-gray-700 flex items-center gap-2">
            Credit Age
            <Tooltip content={getQuickTip("Credit Age")} />
          </label>
          <span className="text-xl font-bold text-navy-800">
            {Math.floor(accountAge / 12)} years {accountAge % 12} months
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="240"
          step="6"
          value={accountAge}
          onChange={(e) => setAccountAge(Number(e.target.value))}
          className="range-slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>0 mo</span>
          <span>20 yrs</span>
        </div>
        <p className="text-xs text-gray-600 mt-2">
          {accountAge >= 84 && '✅ Excellent! 7+ years is ideal.'}
          {accountAge >= 24 && accountAge < 84 && '✨ Good! Keep accounts open to increase age.'}
          {accountAge < 24 && '⏳ New credit. Age will improve naturally over time.'}
        </p>
      </div>

      {/* Hard Inquiries */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-lg font-semibold text-gray-700 flex items-center gap-2">
            Hard Inquiries
            <Tooltip content={getQuickTip("Hard Inquiry")} />
          </label>
          <span className="text-xl font-bold text-navy-800">
            {inquiries}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="10"
          step="1"
          value={inquiries}
          onChange={(e) => setInquiries(Number(e.target.value))}
          className="range-slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>0</span>
          <span>10</span>
        </div>
        <p className="text-xs text-gray-600 mt-2">
          {inquiries === 0 && '✅ Perfect! No recent inquiries.'}
          {inquiries >= 1 && inquiries <= 2 && '✨ Good! 1-2 inquiries is normal.'}
          {inquiries >= 3 && inquiries <= 5 && '⚠️ Multiple inquiries. Avoid new credit for 6-12 months.'}
          {inquiries > 5 && '❌ Too many inquiries. Wait before applying for new credit.'}
        </p>
      </div>
    </div>
  );
};

export default CreditFactors;

