import { GraduationCap, Briefcase, TrendingUp, Star, ArrowLeftRight, AlertCircle } from 'lucide-react';
import useSimulationStore from '../../store/useSimulationStore';
import useAchievementsStore from '../../store/useAchievementsStore';

const ScenarioPresets = () => {
  const {
    setCurrentScore,
    setUtilization,
    setPaymentHistory,
    setAccountAge,
    setInquiries,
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
  
  const { trackScenario } = useAchievementsStore();

  const scenarios = [
    {
      id: 'college',
      name: 'College Student',
      icon: <GraduationCap className="w-6 h-6" />,
      description: 'Just got your first credit card',
      color: 'blue',
      params: {
        currentScore: 650,
        utilization: 45,
        paymentHistory: 90,
        accountAge: 6,
        inquiries: 2,
        addCard: false,
        missedPayment: false,
        payOffDebt: false,
      }
    },
    {
      id: 'professional',
      name: 'Young Professional',
      icon: <Briefcase className="w-6 h-6" />,
      description: 'Building credit for a home',
      color: 'indigo',
      params: {
        currentScore: 720,
        utilization: 25,
        paymentHistory: 98,
        accountAge: 36,
        inquiries: 1,
        addCard: false,
        missedPayment: false,
        payOffDebt: false,
      }
    },
    {
      id: 'recovery',
      name: 'Credit Recovery',
      icon: <AlertCircle className="w-6 h-6" />,
      description: 'Recovering from hardship',
      color: 'orange',
      params: {
        currentScore: 580,
        utilization: 75,
        paymentHistory: 70,
        accountAge: 24,
        inquiries: 4,
        addCard: false,
        missedPayment: true,
        payOffDebt: false,
      }
    },
    {
      id: 'excellent',
      name: 'Excellent Credit',
      icon: <Star className="w-6 h-6" />,
      description: 'See what perfection looks like',
      color: 'green',
      params: {
        currentScore: 810,
        utilization: 8,
        paymentHistory: 100,
        accountAge: 120,
        inquiries: 0,
        addCard: false,
        missedPayment: false,
        payOffDebt: false,
      }
    },
    {
      id: 'improvement',
      name: 'Debt Paydown',
      icon: <TrendingUp className="w-6 h-6" />,
      description: 'Pay down $5,000 in debt',
      color: 'emerald',
      params: {
        currentScore: 680,
        utilization: 65,
        paymentHistory: 95,
        accountAge: 30,
        inquiries: 1,
        addCard: false,
        missedPayment: false,
        payOffDebt: true,
      }
    },
    {
      id: 'comparison',
      name: 'New Card Impact',
      icon: <ArrowLeftRight className="w-6 h-6" />,
      description: 'See the effect of opening a card',
      color: 'purple',
      params: {
        currentScore: 700,
        utilization: 30,
        paymentHistory: 95,
        accountAge: 24,
        inquiries: 2,
        addCard: true,
        missedPayment: false,
        payOffDebt: false,
      }
    },
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-50 border-blue-200 hover:border-blue-400 hover:bg-blue-100 text-blue-700',
      indigo: 'bg-indigo-50 border-indigo-200 hover:border-indigo-400 hover:bg-indigo-100 text-indigo-700',
      orange: 'bg-orange-50 border-orange-200 hover:border-orange-400 hover:bg-orange-100 text-orange-700',
      green: 'bg-green-50 border-green-200 hover:border-green-400 hover:bg-green-100 text-green-700',
      emerald: 'bg-emerald-50 border-emerald-200 hover:border-emerald-400 hover:bg-emerald-100 text-emerald-700',
      purple: 'bg-purple-50 border-purple-200 hover:border-purple-400 hover:bg-purple-100 text-purple-700',
    };
    return colors[color] || colors.blue;
  };

  const loadScenario = (scenario) => {
    const { params } = scenario;
    setCurrentScore(params.currentScore);
    setUtilization(params.utilization);
    setPaymentHistory(params.paymentHistory);
    setAccountAge(params.accountAge);
    setInquiries(params.inquiries);
    setAddCard(params.addCard || false);
    setMissedPayment(params.missedPayment || false);
    setPayOffDebt(params.payOffDebt || false);
    setCloseOldAccount(params.closeOldAccount || false);
    setPayDownBalance(params.payDownBalance || false);
    setMaxOutCard(params.maxOutCard || false);
    setConsolidateDebt(params.consolidateDebt || false);
    setBecomeAuthorizedUser(params.becomeAuthorizedUser || false);
    setDisputeError(params.disputeError || false);
    setApplyForMortgage(params.applyForMortgage || false);
    
    // Track scenario for achievements
    trackScenario(scenario.name);
  };

  return (
    <div className="card mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-navy-900">Quick Scenarios</h3>
          <p className="text-sm text-gray-600">Load pre-built scenarios to get started quickly</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {scenarios.map((scenario) => (
          <button
            key={scenario.id}
            onClick={() => loadScenario(scenario)}
            className={`p-4 border-2 rounded-xl transition-all text-left hover-lift ${getColorClasses(scenario.color)}`}
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                {scenario.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-base mb-1">
                  {scenario.name}
                </div>
                <div className="text-xs opacity-90 line-clamp-2">
                  {scenario.description}
                </div>
                <div className="mt-2 text-xs font-medium opacity-75">
                  Click to load →
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-start gap-2">
          <div className="text-blue-600 mt-0.5">💡</div>
          <div className="text-xs text-blue-800">
            <strong>Tip:</strong> Select a scenario to instantly populate all credit factors. 
            You can then adjust individual sliders or run the simulation as-is to see results!
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScenarioPresets;

