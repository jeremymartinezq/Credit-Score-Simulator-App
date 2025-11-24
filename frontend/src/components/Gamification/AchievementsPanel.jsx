import { useState } from 'react';
import { Trophy, X } from 'lucide-react';
import useAchievementsStore from '../../store/useAchievementsStore';
import useSimulationStore from '../../store/useSimulationStore';
import { achievements, getCategoryName } from '../../data/achievementsData';
import { AchievementBadge } from './AchievementBadge';

export const AchievementsPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const { currentScore, utilization, paymentHistory, accountAge } = useSimulationStore();
  const { getUnlockedAchievements, simulationCount } = useAchievementsStore();
  
  const currentStats = {
    currentScore,
    utilization,
    paymentHistory,
    accountAge,
  };
  
  const unlockedAchievements = getUnlockedAchievements(currentStats);
  const totalAchievements = Object.keys(achievements).length;
  const unlockedCount = unlockedAchievements.length;
  const progress = Math.round((unlockedCount / totalAchievements) * 100);
  
  // Group achievements by category
  const achievementsByCategory = {};
  Object.values(achievements).forEach(achievement => {
    if (!achievementsByCategory[achievement.category]) {
      achievementsByCategory[achievement.category] = [];
    }
    achievementsByCategory[achievement.category].push(achievement);
  });
  
  const isUnlocked = (achievementId) => {
    return unlockedAchievements.some(a => a.id === achievementId);
  };
  
  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-full p-4 shadow-xl hover:shadow-2xl transition-all hover:scale-110"
        title="View Achievements"
      >
        <Trophy className="w-6 h-6" />
        {unlockedCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center border-2 border-white">
            {unlockedCount}
          </span>
        )}
      </button>
      
      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            {/* Background overlay */}
            <div 
              className="fixed inset-0 transition-opacity bg-gray-900 bg-opacity-75"
              onClick={() => setIsOpen(false)}
            />

            {/* Modal panel */}
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
              {/* Header */}
              <div className="bg-gradient-to-r from-primary-600 to-purple-600 px-6 py-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Trophy className="w-8 h-8 text-white" />
                    <div>
                      <h3 className="text-2xl font-bold text-white">
                        Your Achievements
                      </h3>
                      <p className="text-white text-sm opacity-90">
                        {unlockedCount} of {totalAchievements} unlocked ({progress}%)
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
                
                {/* Progress Bar */}
                <div className="mt-4 bg-white bg-opacity-30 rounded-full h-3 overflow-hidden">
                  <div 
                    className="bg-white h-full transition-all duration-500 rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Content */}
              <div className="px-6 py-6 max-h-96 overflow-y-auto">
                {/* Stats Summary */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary-600">{simulationCount}</p>
                    <p className="text-xs text-gray-600">Simulations Run</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary-600">{currentScore}</p>
                    <p className="text-xs text-gray-600">Current Score</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary-600">{unlockedCount}</p>
                    <p className="text-xs text-gray-600">Achievements</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary-600">{progress}%</p>
                    <p className="text-xs text-gray-600">Completion</p>
                  </div>
                </div>
                
                {/* Achievements by Category */}
                <div className="space-y-6">
                  {Object.entries(achievementsByCategory).map(([category, categoryAchievements]) => (
                    <div key={category}>
                      <h4 className="text-lg font-bold text-navy-900 mb-3">
                        {getCategoryName(category)}
                      </h4>
                      <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
                        {categoryAchievements.map(achievement => (
                          <div
                            key={achievement.id}
                            className="group relative"
                          >
                            <AchievementBadge
                              achievement={achievement}
                              unlocked={isUnlocked(achievement.id)}
                              size="md"
                            />
                            {/* Tooltip */}
                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block z-10">
                              <div className="bg-gray-900 text-white text-xs rounded-lg py-2 px-3 max-w-xs whitespace-normal">
                                <p className="font-bold mb-1">{achievement.title}</p>
                                <p className="opacity-90">{achievement.description}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="bg-gray-50 px-6 py-4 flex justify-between items-center">
                <p className="text-sm text-gray-600">
                  Keep simulating to unlock more achievements! 🚀
                </p>
                <button
                  onClick={() => setIsOpen(false)}
                  className="btn-primary"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AchievementsPanel;

