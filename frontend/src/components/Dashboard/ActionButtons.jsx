import useSimulationStore from '../../store/useSimulationStore';
import { CreditCard, AlertCircle, TrendingDown, DollarSign, UserPlus, FileCheck, Home, XCircle, TrendingUp, Shuffle } from 'lucide-react';

const ActionButtons = () => {
  const {
    addCard,
    missedPayment,
    payOffDebt,
    closeOldAccount,
    payDownBalance,
    maxOutCard,
    consolidateDebt,
    becomeAuthorizedUser,
    disputeError,
    applyForMortgage,
    setAddCard,
    setMissedPayment,
    setPayOffDebt,
    setCloseOldAccount,
    setPayDownBalance,
    setMaxOutCard,
    setConsolidateDebt,
    setBecomeAuthorizedUser,
    setDisputeError,
    setApplyForMortgage,
  } = useSimulationStore();

  const actions = [
    // Positive Actions
    {
      id: 'pay_off_debt',
      label: 'Pay Off Loan/Debt',
      description: 'Reduces utilization significantly',
      icon: TrendingDown,
      active: payOffDebt,
      onToggle: () => setPayOffDebt(!payOffDebt),
      color: 'green',
      category: 'positive',
    },
    {
      id: 'pay_down_balance',
      label: 'Pay Down 50% Balance',
      description: 'Lower utilization, better score',
      icon: DollarSign,
      active: payDownBalance,
      onToggle: () => setPayDownBalance(!payDownBalance),
      color: 'green',
      category: 'positive',
    },
    {
      id: 'become_authorized_user',
      label: 'Become Authorized User',
      description: 'Inherit someone\'s good history',
      icon: UserPlus,
      active: becomeAuthorizedUser,
      onToggle: () => setBecomeAuthorizedUser(!becomeAuthorizedUser),
      color: 'green',
      category: 'positive',
    },
    {
      id: 'dispute_error',
      label: 'Dispute & Remove Error',
      description: 'Fix inaccurate information',
      icon: FileCheck,
      active: disputeError,
      onToggle: () => setDisputeError(!disputeError),
      color: 'green',
      category: 'positive',
    },
    {
      id: 'consolidate_debt',
      label: 'Consolidate Debt',
      description: 'Combine cards, lower utilization',
      icon: Shuffle,
      active: consolidateDebt,
      onToggle: () => setConsolidateDebt(!consolidateDebt),
      color: 'green',
      category: 'positive',
    },
    
    // Neutral Actions
    {
      id: 'add_card',
      label: 'Open New Credit Card',
      description: 'Hard inquiry + more credit',
      icon: CreditCard,
      active: addCard,
      onToggle: () => setAddCard(!addCard),
      color: 'blue',
      category: 'neutral',
    },
    {
      id: 'apply_for_mortgage',
      label: 'Apply for Mortgage',
      description: 'Hard inquiry + new account',
      icon: Home,
      active: applyForMortgage,
      onToggle: () => setApplyForMortgage(!applyForMortgage),
      color: 'blue',
      category: 'neutral',
    },
    
    // Negative Actions
    {
      id: 'missed_payment',
      label: 'Miss Payment (30+ days)',
      description: 'Major negative impact',
      icon: AlertCircle,
      active: missedPayment,
      onToggle: () => setMissedPayment(!missedPayment),
      color: 'red',
      category: 'negative',
    },
    {
      id: 'max_out_card',
      label: 'Max Out Credit Card',
      description: '100% utilization - very bad',
      icon: TrendingUp,
      active: maxOutCard,
      onToggle: () => setMaxOutCard(!maxOutCard),
      color: 'red',
      category: 'negative',
    },
    {
      id: 'close_old_account',
      label: 'Close Oldest Account',
      description: 'Reduces credit age & available credit',
      icon: XCircle,
      active: closeOldAccount,
      onToggle: () => setCloseOldAccount(!closeOldAccount),
      color: 'red',
      category: 'negative',
    },
  ];

  const positiveActions = actions.filter(a => a.category === 'positive');
  const neutralActions = actions.filter(a => a.category === 'neutral');
  const negativeActions = actions.filter(a => a.category === 'negative');

  const renderAction = (action) => {
    const Icon = action.icon;
    
    return (
      <button
        key={action.id}
        onClick={action.onToggle}
        className={`w-full p-3 rounded-xl border-2 transition-all text-left hover-lift ${
          action.active
            ? 'border-current shadow-md'
            : 'border-gray-200 bg-white hover:border-gray-300'
        }`}
        style={
          action.active
            ? {
                borderColor:
                  action.color === 'red'
                    ? '#ef4444'
                    : action.color === 'green'
                    ? '#10b981'
                    : '#3b82f6',
                backgroundColor:
                  action.color === 'red'
                    ? '#fef2f2'
                    : action.color === 'green'
                    ? '#f0fdf4'
                    : '#eff6ff',
              }
            : {}
        }
      >
        <div className="flex items-start gap-3">
          <div
            className={`p-2 rounded-lg flex-shrink-0`}
            style={
              action.active
                ? {
                    backgroundColor:
                      action.color === 'red'
                        ? '#fee2e2'
                        : action.color === 'green'
                        ? '#dcfce7'
                        : '#dbeafe',
                  }
                : { backgroundColor: '#f3f4f6' }
            }
          >
            <Icon
              className={`w-5 h-5`}
              style={
                action.active
                  ? {
                      color:
                        action.color === 'red'
                          ? '#dc2626'
                          : action.color === 'green'
                          ? '#059669'
                          : '#2563eb',
                    }
                  : { color: '#6b7280' }
              }
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-navy-900 text-sm">
              {action.label}
            </div>
            <div className="text-xs text-gray-600 mt-0.5">
              {action.description}
            </div>
            {action.active && (
              <div className="text-xs font-medium mt-1.5 flex items-center gap-1"
                style={{
                  color: action.color === 'red' ? '#dc2626' :
                         action.color === 'green' ? '#059669' : '#2563eb'
                }}
              >
                <span>✓</span>
                <span>Active</span>
              </div>
            )}
          </div>
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-navy-900">Life Events & Actions</h3>
      
      {/* Positive Actions */}
      <div>
        <h4 className="text-xs font-semibold text-green-700 mb-2 flex items-center gap-1">
          <span>✨</span>
          <span>POSITIVE ACTIONS</span>
        </h4>
        <div className="space-y-2">
          {positiveActions.map(renderAction)}
        </div>
      </div>
      
      {/* Neutral Actions */}
      <div>
        <h4 className="text-xs font-semibold text-blue-700 mb-2 flex items-center gap-1">
          <span>⚖️</span>
          <span>NEUTRAL/MIXED IMPACT</span>
        </h4>
        <div className="space-y-2">
          {neutralActions.map(renderAction)}
        </div>
      </div>
      
      {/* Negative Actions */}
      <div>
        <h4 className="text-xs font-semibold text-red-700 mb-2 flex items-center gap-1">
          <span>⚠️</span>
          <span>NEGATIVE ACTIONS</span>
        </h4>
        <div className="space-y-2">
          {negativeActions.map(renderAction)}
        </div>
      </div>
    </div>
  );
};

export default ActionButtons;
