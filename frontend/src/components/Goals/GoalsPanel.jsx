import { useState, useEffect } from 'react';
import { Target, Plus, X, TrendingUp } from 'lucide-react';
import useGoalsStore from '../../store/useGoalsStore';
import useSimulationStore from '../../store/useSimulationStore';
import { goalTemplates, getRecommendedGoal } from '../../data/goalTemplates';
import GoalCard from './GoalCard';

export const GoalsPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [customTarget, setCustomTarget] = useState('');
  
  const { currentScore } = useSimulationStore();
  const { goals, addGoal, deleteGoal, updateAllGoals } = useGoalsStore();
  
  // Update all goals when score changes
  useEffect(() => {
    updateAllGoals(currentScore);
  }, [currentScore, updateAllGoals]);
  
  const activeGoals = goals.filter(g => g.status === 'active');
  const completedGoals = goals.filter(g => g.status === 'completed');
  
  const handleAddGoal = (template) => {
    addGoal({
      title: template.title,
      description: template.description,
      icon: template.icon,
      color: template.color,
      startScore: currentScore,
      targetScore: template.targetScore,
      tips: template.tips,
    });
    setShowAddGoal(false);
  };
  
  const handleAddCustomGoal = () => {
    const target = parseInt(customTarget);
    if (target && target > currentScore && target <= 850) {
      addGoal({
        title: `Reach ${target}`,
        description: `Custom goal to reach a credit score of ${target}`,
        icon: '🎯',
        color: 'gray',
        startScore: currentScore,
        targetScore: target,
        tips: ['Stay consistent with good credit habits'],
      });
      setCustomTarget('');
      setShowAddGoal(false);
    }
  };
  
  const recommendedGoal = getRecommendedGoal(currentScore);
  
  return (
    <>
      {/* Mini Widget (when closed) */}
      {!isOpen && activeGoals.length > 0 && (
        <div 
          onClick={() => setIsOpen(true)}
          className="fixed bottom-24 right-6 z-40 bg-white rounded-xl shadow-lg p-4 cursor-pointer hover:shadow-xl transition-all max-w-xs hover-lift"
        >
          <div className="flex items-center gap-3">
            <Target className="w-6 h-6 text-primary-600" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-gray-600 uppercase">Active Goal</p>
              <p className="text-sm font-bold text-navy-900 truncate">
                {activeGoals[0].title}
              </p>
              <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden mt-1">
                <div
                  className="h-full bg-primary-500"
                  style={{ width: `${activeGoals[0].progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Full Panel (when open) */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            {/* Background overlay */}
            <div 
              className="fixed inset-0 transition-opacity bg-gray-900 bg-opacity-75"
              onClick={() => setIsOpen(false)}
            />

            {/* Modal panel */}
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full">
              {/* Header */}
              <div className="bg-gradient-to-r from-primary-600 to-purple-600 px-6 py-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Target className="w-8 h-8 text-white" />
                    <div>
                      <h3 className="text-2xl font-bold text-white">
                        Credit Score Goals
                      </h3>
                      <p className="text-white text-sm opacity-90">
                        Set targets and track your progress
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-white hover:text-gray-200 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="px-6 py-6 max-h-96 overflow-y-auto">
                {/* Current Score */}
                <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-gray-600">Current Score</p>
                      <p className="text-3xl font-bold text-primary-600">{currentScore}</p>
                    </div>
                    <TrendingUp className="w-12 h-12 text-primary-400" />
                  </div>
                </div>
                
                {/* Active Goals */}
                {activeGoals.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-lg font-bold text-navy-900 mb-3">Active Goals</h4>
                    <div className="space-y-3">
                      {activeGoals.map(goal => (
                        <GoalCard
                          key={goal.id}
                          goal={goal}
                          currentScore={currentScore}
                          onDelete={deleteGoal}
                        />
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Completed Goals */}
                {completedGoals.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-lg font-bold text-navy-900 mb-3">Completed Goals 🎉</h4>
                    <div className="space-y-3">
                      {completedGoals.map(goal => (
                        <GoalCard
                          key={goal.id}
                          goal={goal}
                          currentScore={currentScore}
                          onDelete={deleteGoal}
                        />
                      ))}
                    </div>
                  </div>
                )}
                
                {/* No Goals */}
                {goals.length === 0 && (
                  <div className="text-center py-8">
                    <Target className="w-16 h-16 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-600 mb-2">No goals set yet</p>
                    <p className="text-sm text-gray-500">
                      Create a goal to track your credit score journey
                    </p>
                  </div>
                )}
                
                {/* Add Goal Section */}
                {!showAddGoal ? (
                  <button
                    onClick={() => setShowAddGoal(true)}
                    className="w-full btn-secondary flex items-center justify-center gap-2"
                  >
                    <Plus className="w-5 h-5" />
                    Add New Goal
                  </button>
                ) : (
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-bold text-navy-900">Add a Goal</h4>
                      <button
                        onClick={() => setShowAddGoal(false)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    
                    {/* Recommended */}
                    {recommendedGoal && currentScore < recommendedGoal.targetScore && (
                      <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="text-xs font-semibold text-blue-900 mb-2">
                          ⭐ RECOMMENDED FOR YOU
                        </p>
                        <button
                          onClick={() => handleAddGoal(recommendedGoal)}
                          className="w-full text-left p-3 bg-white border-2 border-blue-300 rounded-lg hover:bg-blue-50 transition-all"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{recommendedGoal.icon}</span>
                            <div className="flex-1">
                              <p className="font-bold text-navy-900">{recommendedGoal.title}</p>
                              <p className="text-xs text-gray-600">{recommendedGoal.description}</p>
                            </div>
                          </div>
                        </button>
                      </div>
                    )}
                    
                    {/* Templates */}
                    <p className="text-sm font-semibold text-gray-700 mb-2">Choose a Goal Template</p>
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {goalTemplates
                        .filter(t => t.targetScore > currentScore)
                        .map(template => (
                          <button
                            key={template.id}
                            onClick={() => handleAddGoal(template)}
                            className="p-3 border-2 border-gray-200 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-all text-left"
                          >
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xl">{template.icon}</span>
                              <p className="text-sm font-bold text-navy-900">{template.title}</p>
                            </div>
                            <p className="text-xs text-gray-600">Target: {template.targetScore}</p>
                          </button>
                        ))}
                    </div>
                    
                    {/* Custom Goal */}
                    <p className="text-sm font-semibold text-gray-700 mb-2">Or Set a Custom Target</p>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={customTarget}
                        onChange={(e) => setCustomTarget(e.target.value)}
                        placeholder={`${currentScore + 1} - 850`}
                        min={currentScore + 1}
                        max={850}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                      <button
                        onClick={handleAddCustomGoal}
                        disabled={!customTarget || parseInt(customTarget) <= currentScore}
                        className="btn-primary whitespace-nowrap"
                      >
                        Add Goal
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="bg-gray-50 px-6 py-4">
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full btn-primary"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 left-6 z-40 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full p-4 shadow-xl hover:shadow-2xl transition-all hover:scale-110"
          title="Credit Goals"
        >
          <Target className="w-6 h-6" />
          {activeGoals.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center border-2 border-white">
              {activeGoals.length}
            </span>
          )}
        </button>
      )}
    </>
  );
};

export default GoalsPanel;

