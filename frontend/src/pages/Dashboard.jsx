import { useState, useEffect } from 'react';
import useSimulationStore from '../store/useSimulationStore';
import useAchievementsStore from '../store/useAchievementsStore';
import Navbar from '../components/Layout/Navbar';
import CreditScoreGauge from '../components/Dashboard/CreditScoreGauge';
import ProjectionChart from '../components/Dashboard/ProjectionChart';
import CreditFactors from '../components/Dashboard/CreditFactors';
import FactorBreakdownChart from '../components/Dashboard/FactorBreakdownChart';
import ActionButtons from '../components/Dashboard/ActionButtons';
import InsightsPanel from '../components/Dashboard/InsightsPanel';
import SimulationHistory from '../components/Dashboard/SimulationHistory';
import ScenarioPresets from '../components/Dashboard/ScenarioPresets';
import GlossaryModal from '../components/Common/GlossaryModal';
import OnboardingTour from '../components/Onboarding/OnboardingTour';
import AchievementsPanel from '../components/Gamification/AchievementsPanel';
import AchievementNotification from '../components/Gamification/AchievementNotification';
import GoalsPanel from '../components/Goals/GoalsPanel';
import ComparisonView from '../components/Comparison/ComparisonView';
import WhatIfBuilder from '../components/WhatIf/WhatIfBuilder';
import ShareableCard from '../components/Share/ShareableCard';
import ExportReports from '../components/Export/ExportReports';
import ThemeToggle from '../components/Theme/ThemeToggle';
import MobileNavbar from '../components/Mobile/MobileNavbar';
import InstallPrompt from '../components/PWA/InstallPrompt';
import { Play, RotateCcw, Book, GitCompare, Share2, FileDown } from 'lucide-react';

const Dashboard = () => {
  const {
    currentScore = 700,
    result,
    isSimulating,
    error,
    runSimulation,
    resetParameters,
    utilization = 30,
    paymentHistory = 95,
    accountAge = 36,
    inquiries = 1,
  } = useSimulationStore();
  
  const {
    incrementSimulations,
    trackImprovement,
    checkAchievements,
  } = useAchievementsStore();

  const [showError, setShowError] = useState(false);
  const [showGlossary, setShowGlossary] = useState(false);
  const [achievementNotifications, setAchievementNotifications] = useState([]);
  const [showComparison, setShowComparison] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showExport, setShowExport] = useState(false);

  const handleRunSimulation = async () => {
    const previousScore = currentScore;
    const response = await runSimulation();
    
    if (!response.success) {
      setShowError(true);
      setTimeout(() => setShowError(false), 5000);
      return;
    }
    
    // Track gamification
    incrementSimulations();
    
    if (response.data?.result_score) {
      const improvement = response.data.result_score - previousScore;
      if (improvement > 0) {
        trackImprovement(improvement);
      }
      
      // Check for new achievements
      const newAchievements = checkAchievements({
        currentScore: response.data.result_score,
        utilization,
        paymentHistory,
        accountAge,
      });
      
      if (newAchievements.length > 0) {
        setAchievementNotifications(newAchievements);
      }
      
      // Show comparison view after successful simulation
      setShowComparison(true);
    }
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all parameters?')) {
      resetParameters();
    }
  };

  const displayScore = result?.result_score || currentScore;
  const displayTimeline = result?.projected_timeline;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <InstallPrompt />
      <MobileNavbar onGlossaryClick={() => setShowGlossary(true)} />
      <ThemeToggle />
      <OnboardingTour />
      <AchievementsPanel />
      <GoalsPanel />
      <WhatIfBuilder />
      
      {/* Achievement Notifications */}
      {achievementNotifications.map((achievement, index) => (
        <AchievementNotification
          key={achievement.id}
          achievement={achievement}
          onClose={() => {
            setAchievementNotifications(prev => 
              prev.filter(a => a.id !== achievement.id)
            );
          }}
        />
      ))}
      
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold text-navy-900 mb-2">
                Smart Credit Score Simulator
              </h1>
              <p className="text-lg text-gray-600">
                Understand how different financial behaviors affect your credit score
              </p>
            </div>
            <button
              onClick={() => setShowGlossary(true)}
              className="btn-secondary flex items-center gap-2 whitespace-nowrap"
            >
              <Book className="w-5 h-5" />
              <span className="hidden sm:inline">Credit Glossary</span>
            </button>
          </div>
        </div>
        
        {/* Glossary Modal */}
        <GlossaryModal isOpen={showGlossary} onClose={() => setShowGlossary(false)} />
        
        {/* Comparison View */}
        <ComparisonView isOpen={showComparison} onClose={() => setShowComparison(false)} />
        
        {/* Shareable Card */}
        <ShareableCard 
          score={displayScore} 
          scoreChange={result?.score_change || 0}
          isOpen={showShare} 
          onClose={() => setShowShare(false)} 
        />
        
        {/* Export Reports */}
        <ExportReports 
          score={displayScore}
          scoreChange={result?.score_change || 0}
          utilization={utilization}
          paymentHistory={paymentHistory}
          accountAge={accountAge}
          inquiries={inquiries}
          result={result}
          isOpen={showExport}
          onClose={() => setShowExport(false)}
        />

        {/* Error Message */}
        {showError && error && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* Scenario Presets */}
        <div className="scenario-presets">
          <ScenarioPresets />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 animate-fadeIn">
          {/* Left Column - Credit Factors */}
          <div className="lg:col-span-1 space-y-6">
            <div className="card">
              <div className="credit-factors">
                <CreditFactors />
              </div>
              
              <div className="mt-6 action-buttons">
                <ActionButtons />
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex gap-3">
                <button
                  onClick={handleRunSimulation}
                  disabled={isSimulating}
                  className="flex-1 btn-primary py-3 flex items-center justify-center gap-2 run-simulation-btn"
                >
                  <Play className="w-5 h-5" />
                  {isSimulating ? 'Simulating...' : 'Run Simulation'}
                </button>
                <button
                  onClick={handleReset}
                  disabled={isSimulating}
                  className="btn-secondary p-3"
                  title="Reset parameters"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Middle Column - Score & Chart */}
          <div className="lg:col-span-2 space-y-6">
            {/* Credit Score Gauge */}
            <div className="card credit-gauge">
              <CreditScoreGauge score={displayScore} />
            </div>

            {/* Projection Chart */}
            <div className="card projection-chart">
              <h2 className="text-2xl font-bold text-navy-900 mb-4">
                Credit Score Projection
              </h2>
              <ProjectionChart timeline={displayTimeline} />
            </div>

            {/* Insights */}
            <InsightsPanel 
              insights={result?.insights} 
              scoreChange={result?.score_change || 0}
            />
            
            {/* Comparison & Share Buttons */}
            {result && (
              <div className="space-y-3">
                <div className="card">
                  <button
                    onClick={() => setShowComparison(true)}
                    className="w-full btn-secondary flex items-center justify-center gap-2"
                  >
                    <GitCompare className="w-5 h-5" />
                    View Before & After Comparison
                  </button>
                </div>
                
                <div className="card">
                  <button
                    onClick={() => setShowShare(true)}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                  >
                    <Share2 className="w-5 h-5" />
                    Share Your Results
                  </button>
                </div>
                
                <div className="card">
                  <button
                    onClick={() => setShowExport(true)}
                    className="w-full bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white font-semibold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                  >
                    <FileDown className="w-5 h-5" />
                    Export Report
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Factor Breakdown & Simulation History */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <FactorBreakdownChart />
          <SimulationHistory />
        </div>

        {/* Educational Footer */}
        <div className="card bg-gradient-to-r from-navy-50 to-primary-50">
          <h3 className="text-xl font-bold text-navy-900 mb-3">
            Understanding Credit Scores
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <div>
              <h4 className="font-semibold text-navy-800 mb-1">Payment History (35%)</h4>
              <p className="text-gray-600">
                The most important factor. Always pay on time to maintain a strong credit score.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-navy-800 mb-1">Credit Utilization (30%)</h4>
              <p className="text-gray-600">
                Keep your credit usage under 30% of your total limit. Under 10% is ideal.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-navy-800 mb-1">Credit History Length (15%)</h4>
              <p className="text-gray-600">
                Longer credit history is better. Keep old accounts open even if not actively used.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-navy-800 mb-1">New Credit (10%)</h4>
              <p className="text-gray-600">
                Each application creates a hard inquiry. Too many inquiries can lower your score.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-navy-800 mb-1">Credit Mix (10%)</h4>
              <p className="text-gray-600">
                Having different types of credit (cards, loans, mortgage) can help your score.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-navy-800 mb-1">Recovery Time</h4>
              <p className="text-gray-600">
                Negative marks can take months or years to recover. Prevention is key!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

