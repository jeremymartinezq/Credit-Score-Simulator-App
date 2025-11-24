export const goalTemplates = [
  {
    id: 'good_credit',
    title: 'Reach Good Credit',
    description: 'Achieve a credit score of 670+',
    icon: '✨',
    targetScore: 670,
    color: 'blue',
    tips: [
      'Keep credit utilization under 30%',
      'Make all payments on time',
      'Avoid new hard inquiries',
    ],
  },
  {
    id: 'very_good_credit',
    title: 'Reach Very Good Credit',
    description: 'Achieve a credit score of 740+',
    icon: '🌟',
    targetScore: 740,
    color: 'indigo',
    tips: [
      'Maintain utilization under 10%',
      'Build a long payment history',
      'Keep old accounts open',
    ],
  },
  {
    id: 'excellent_credit',
    title: 'Reach Excellent Credit',
    description: 'Achieve a credit score of 800+',
    icon: '🏆',
    targetScore: 800,
    color: 'purple',
    tips: [
      'Near-perfect payment history required',
      'Utilization under 5% is ideal',
      'Age of credit 7+ years helps',
    ],
  },
  {
    id: 'home_buyer',
    title: 'Home Buyer Ready',
    description: 'Reach 720+ for best mortgage rates',
    icon: '🏠',
    targetScore: 720,
    color: 'green',
    tips: [
      'Score of 720+ gets best rates',
      'Pay down existing debt',
      'Avoid new credit before applying',
    ],
  },
  {
    id: 'car_loan',
    title: 'Car Loan Ready',
    description: 'Reach 680+ for good auto rates',
    icon: '🚗',
    targetScore: 680,
    color: 'cyan',
    tips: [
      'Score of 680+ qualifies for prime rates',
      'Lower utilization improves odds',
      'Consider pre-approval',
    ],
  },
  {
    id: 'premium_cards',
    title: 'Premium Card Eligible',
    description: 'Reach 750+ for premium rewards cards',
    icon: '💳',
    targetScore: 750,
    color: 'emerald',
    tips: [
      'Premium cards typically require 750+',
      'Excellent payment history is key',
      'Low utilization shows responsibility',
    ],
  },
];

export const getGoalTemplate = (id) => {
  return goalTemplates.find(template => template.id === id);
};

export const getRecommendedGoal = (currentScore) => {
  // Find the next appropriate goal based on current score
  const sorted = [...goalTemplates].sort((a, b) => a.targetScore - b.targetScore);
  
  for (const template of sorted) {
    if (currentScore < template.targetScore) {
      return template;
    }
  }
  
  // If already at max, return the highest
  return sorted[sorted.length - 1];
};

