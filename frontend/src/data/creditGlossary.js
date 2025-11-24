export const creditGlossary = {
  "Credit Score": {
    definition: "A numerical representation of your creditworthiness, ranging from 300 to 850",
    example: "A score of 720 is considered 'Good' and qualifies you for most loans",
    optimalRange: "670+ for good credit, 800+ for exceptional",
    impact: "Affects loan approval, interest rates, and even job applications"
  },
  
  "Credit Utilization": {
    definition: "The percentage of your available credit that you're currently using",
    example: "If you have a $10,000 credit limit and owe $3,000, your utilization is 30%",
    optimalRange: "Under 30%, ideally under 10%",
    impact: "30% of your credit score - Second most important factor"
  },
  
  "Payment History": {
    definition: "Your track record of making payments on time",
    example: "Missing one payment can drop your score by 60-100 points",
    optimalRange: "100% on-time payments",
    impact: "35% of your credit score - THE most important factor"
  },
  
  "Credit Age": {
    definition: "The average age of all your credit accounts",
    example: "If you have a 5-year-old card and a new card, your average age is 2.5 years",
    optimalRange: "7+ years is ideal",
    impact: "15% of your credit score - Older is better"
  },
  
  "Hard Inquiry": {
    definition: "A credit check that occurs when you apply for new credit",
    example: "Applying for a new credit card, car loan, or mortgage",
    optimalRange: "0-2 per year",
    impact: "10% of your credit score, stays on report for 2 years"
  },
  
  "Soft Inquiry": {
    definition: "A credit check that doesn't affect your score",
    example: "Checking your own credit, pre-approved offers, background checks",
    optimalRange: "Unlimited - doesn't hurt your score",
    impact: "0% impact on credit score"
  },
  
  "Credit Mix": {
    definition: "The variety of credit types you have (cards, loans, mortgage)",
    example: "Having both credit cards and an auto loan shows you can manage different types",
    optimalRange: "2-3 different types",
    impact: "10% of your credit score"
  },
  
  "Missed Payment": {
    definition: "A payment that is 30+ days past due",
    example: "Forgetting to pay your credit card bill for over a month",
    optimalRange: "Zero missed payments",
    impact: "Can drop score by 60-100 points, stays on report for 7 years"
  },
  
  "Debt-to-Income Ratio": {
    definition: "Your monthly debt payments divided by your monthly gross income",
    example: "If you earn $5,000/month and pay $1,500 in debt, your DTI is 30%",
    optimalRange: "Under 36%, under 28% for mortgage",
    impact: "Doesn't affect credit score, but affects loan approval"
  },
  
  "Available Credit": {
    definition: "The total amount of credit you can use across all accounts",
    example: "If you have 3 cards with $5,000 limits each, you have $15,000 available",
    optimalRange: "More is better (keeps utilization low)",
    impact: "Indirectly affects score through utilization ratio"
  }
};

export const getTip = (key) => {
  return creditGlossary[key] || null;
};

export const getQuickTip = (key) => {
  const item = creditGlossary[key];
  if (!item) return '';
  return `${item.definition} Optimal: ${item.optimalRange}`;
};

