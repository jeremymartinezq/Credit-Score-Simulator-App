import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useGoalsStore = create(
  persist(
    (set, get) => ({
      // Goals
      goals: [],
      
      // Add a new goal
      addGoal: (goal) => {
        const newGoal = {
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          status: 'active',
          progress: 0,
          ...goal,
        };
        
        set((state) => ({
          goals: [...state.goals, newGoal],
        }));
        
        return newGoal;
      },
      
      // Update goal progress
      updateGoalProgress: (goalId, currentScore) => {
        set((state) => ({
          goals: state.goals.map(goal => {
            if (goal.id !== goalId) return goal;
            
            const progress = Math.min(
              100,
              Math.max(0, ((currentScore - goal.startScore) / (goal.targetScore - goal.startScore)) * 100)
            );
            
            const isCompleted = currentScore >= goal.targetScore;
            
            return {
              ...goal,
              progress: Math.round(progress),
              status: isCompleted ? 'completed' : 'active',
              completedAt: isCompleted && !goal.completedAt ? new Date().toISOString() : goal.completedAt,
            };
          }),
        }));
      },
      
      // Update all goals based on current score
      updateAllGoals: (currentScore) => {
        const state = get();
        state.goals.forEach(goal => {
          if (goal.status === 'active') {
            state.updateGoalProgress(goal.id, currentScore);
          }
        });
      },
      
      // Delete a goal
      deleteGoal: (goalId) => {
        set((state) => ({
          goals: state.goals.filter(goal => goal.id !== goalId),
        }));
      },
      
      // Archive completed goals
      archiveGoal: (goalId) => {
        set((state) => ({
          goals: state.goals.map(goal =>
            goal.id === goalId ? { ...goal, status: 'archived' } : goal
          ),
        }));
      },
      
      // Get active goals
      getActiveGoals: () => {
        return get().goals.filter(goal => goal.status === 'active');
      },
      
      // Get completed goals
      getCompletedGoals: () => {
        return get().goals.filter(goal => goal.status === 'completed');
      },
    }),
    {
      name: 'goals-storage',
    }
  )
);

export default useGoalsStore;

