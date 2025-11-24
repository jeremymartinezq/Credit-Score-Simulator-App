import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getUnlockedAchievements } from '../data/achievementsData';

const useAchievementsStore = create(
  persist(
    (set, get) => ({
      // Stats
      simulationCount: 0,
      bestImprovement: 0,
      scenariosTried: 0,
      scenariosUsed: new Set(),
      
      // Recently unlocked (for notifications)
      recentlyUnlocked: [],
      
      // Increment simulation count
      incrementSimulations: () => {
        set((state) => ({
          simulationCount: state.simulationCount + 1,
        }));
      },
      
      // Track score improvement
      trackImprovement: (improvement) => {
        set((state) => ({
          bestImprovement: Math.max(state.bestImprovement, improvement),
        }));
      },
      
      // Track scenario usage
      trackScenario: (scenarioName) => {
        set((state) => {
          const newSet = new Set(state.scenariosUsed);
          newSet.add(scenarioName);
          return {
            scenariosUsed: newSet,
            scenariosTried: newSet.size,
          };
        });
      },
      
      // Check and unlock new achievements
      checkAchievements: (currentStats) => {
        const state = get();
        const userStats = {
          ...currentStats,
          simulationCount: state.simulationCount,
          bestImprovement: state.bestImprovement,
          scenariosTried: state.scenariosTried,
        };
        
        const unlocked = getUnlockedAchievements(userStats);
        const previouslyUnlocked = state.recentlyUnlocked;
        
        // Find newly unlocked achievements
        const newlyUnlocked = unlocked.filter(
          achievement => !previouslyUnlocked.some(prev => prev.id === achievement.id)
        );
        
        if (newlyUnlocked.length > 0) {
          set({
            recentlyUnlocked: [...previouslyUnlocked, ...newlyUnlocked],
          });
          return newlyUnlocked;
        }
        
        return [];
      },
      
      // Get all unlocked achievements
      getUnlockedAchievements: (currentStats) => {
        const state = get();
        const userStats = {
          ...currentStats,
          simulationCount: state.simulationCount,
          bestImprovement: state.bestImprovement,
          scenariosTried: state.scenariosTried,
        };
        return getUnlockedAchievements(userStats);
      },
      
      // Clear recent notifications
      clearRecentNotifications: () => {
        set({ recentlyUnlocked: [] });
      },
      
      // Reset all achievements (for testing)
      resetAchievements: () => {
        set({
          simulationCount: 0,
          bestImprovement: 0,
          scenariosTried: 0,
          scenariosUsed: new Set(),
          recentlyUnlocked: [],
        });
      },
    }),
    {
      name: 'achievements-storage',
      // Convert Set to Array for storage
      serialize: (state) => {
        return JSON.stringify({
          ...state.state,
          scenariosUsed: Array.from(state.state.scenariosUsed),
        });
      },
      // Convert Array back to Set
      deserialize: (str) => {
        const parsed = JSON.parse(str);
        return {
          ...parsed,
          state: {
            ...parsed.state,
            scenariosUsed: new Set(parsed.state.scenariosUsed || []),
          },
        };
      },
    }
  )
);

export default useAchievementsStore;

