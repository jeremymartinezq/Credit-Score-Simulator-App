export const achievements = {
  // Score Milestones
  good_credit: {
    id: 'good_credit',
    title: 'Good Credit Club',
    description: 'Reached a credit score of 670+',
    icon: '✨',
    category: 'milestones',
    threshold: 670,
    type: 'score',
  },
  very_good_credit: {
    id: 'very_good_credit',
    title: 'Very Good Credit',
    description: 'Reached a credit score of 740+',
    icon: '🌟',
    category: 'milestones',
    threshold: 740,
    type: 'score',
  },
  exceptional_credit: {
    id: 'exceptional_credit',
    title: 'Exceptional Credit',
    description: 'Reached a credit score of 800+',
    icon: '🏆',
    category: 'milestones',
    threshold: 800,
    type: 'score',
  },
  perfect_score: {
    id: 'perfect_score',
    title: 'Perfect Score!',
    description: 'Reached the legendary 850 credit score',
    icon: '👑',
    category: 'milestones',
    threshold: 850,
    type: 'score',
    rare: true,
  },
  
  // Utilization Achievements
  low_utilization: {
    id: 'low_utilization',
    title: 'Utilization Master',
    description: 'Maintained utilization under 10%',
    icon: '📊',
    category: 'behaviors',
    threshold: 10,
    type: 'utilization_low',
  },
  zero_utilization: {
    id: 'zero_utilization',
    title: 'Debt-Free Hero',
    description: 'Achieved 0% credit utilization',
    icon: '💎',
    category: 'behaviors',
    threshold: 0,
    type: 'utilization_zero',
  },
  
  // Payment History Achievements
  perfect_payment: {
    id: 'perfect_payment',
    title: 'Perfect Payment History',
    description: '100% on-time payment record',
    icon: '✅',
    category: 'behaviors',
    threshold: 100,
    type: 'payment_perfect',
  },
  
  // Age Achievements
  seasoned_credit: {
    id: 'seasoned_credit',
    title: 'Seasoned Credit',
    description: 'Credit age of 7+ years',
    icon: '🕰️',
    category: 'longevity',
    threshold: 84,
    type: 'age',
  },
  
  // Simulation Achievements
  first_simulation: {
    id: 'first_simulation',
    title: 'First Steps',
    description: 'Ran your first simulation',
    icon: '🎯',
    category: 'engagement',
    type: 'simulation_count',
    threshold: 1,
  },
  simulator_pro: {
    id: 'simulator_pro',
    title: 'Simulator Pro',
    description: 'Ran 10 simulations',
    icon: '🎓',
    category: 'engagement',
    type: 'simulation_count',
    threshold: 10,
  },
  credit_scientist: {
    id: 'credit_scientist',
    title: 'Credit Scientist',
    description: 'Ran 50 simulations',
    icon: '🔬',
    category: 'engagement',
    type: 'simulation_count',
    threshold: 50,
    rare: true,
  },
  
  // Improvement Achievements
  big_jump: {
    id: 'big_jump',
    title: 'Big Jump',
    description: 'Improved score by 50+ points',
    icon: '🚀',
    category: 'improvements',
    type: 'score_improvement',
    threshold: 50,
  },
  massive_improvement: {
    id: 'massive_improvement',
    title: 'Massive Improvement',
    description: 'Improved score by 100+ points',
    icon: '💪',
    category: 'improvements',
    type: 'score_improvement',
    threshold: 100,
    rare: true,
  },
  
  // Exploration Achievements
  scenario_explorer: {
    id: 'scenario_explorer',
    title: 'Scenario Explorer',
    description: 'Tried 3 different preset scenarios',
    icon: '🗺️',
    category: 'engagement',
    type: 'scenarios_tried',
    threshold: 3,
  },
  all_scenarios: {
    id: 'all_scenarios',
    title: 'Master Explorer',
    description: 'Tried all preset scenarios',
    icon: '🏅',
    category: 'engagement',
    type: 'scenarios_tried',
    threshold: 6,
  },
};

export const getUnlockedAchievements = (userStats) => {
  const unlocked = [];
  
  Object.values(achievements).forEach(achievement => {
    const isUnlocked = checkAchievement(achievement, userStats);
    if (isUnlocked) {
      unlocked.push(achievement);
    }
  });
  
  return unlocked;
};

export const checkAchievement = (achievement, userStats) => {
  switch (achievement.type) {
    case 'score':
      return userStats.currentScore >= achievement.threshold;
      
    case 'utilization_low':
      return userStats.utilization <= achievement.threshold;
      
    case 'utilization_zero':
      return userStats.utilization === 0;
      
    case 'payment_perfect':
      return userStats.paymentHistory === 100;
      
    case 'age':
      return userStats.accountAge >= achievement.threshold;
      
    case 'simulation_count':
      return userStats.simulationCount >= achievement.threshold;
      
    case 'score_improvement':
      return userStats.bestImprovement >= achievement.threshold;
      
    case 'scenarios_tried':
      return userStats.scenariosTried >= achievement.threshold;
      
    default:
      return false;
  }
};

export const getCategoryName = (category) => {
  const names = {
    milestones: '🏆 Score Milestones',
    behaviors: '✨ Smart Behaviors',
    longevity: '⏰ Credit Age',
    engagement: '🎮 Engagement',
    improvements: '📈 Improvements',
  };
  return names[category] || category;
};

