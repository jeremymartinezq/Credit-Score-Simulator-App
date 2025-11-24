"""
Credit Score Simulation Engine

This module implements a realistic credit scoring model based on the five major factors
that affect credit scores: payment history, credit utilization, credit history length,
new credit inquiries, and credit mix.

Weights are based on industry-standard FICO scoring methodology.
"""

from typing import Dict, List


def simulate_credit_score(
    current_score: int,
    utilization: float,
    payment_history: float,
    account_age: int,
    inquiries: int,
    add_card: bool = False,
    missed_payment: bool = False,
    pay_off_debt: bool = False
) -> Dict:
    """
    Simulate credit score based on various factors and actions.
    
    Args:
        current_score: Starting credit score (300-850)
        utilization: Credit utilization percentage (0-100)
        payment_history: On-time payment percentage (0-100)
        account_age: Average age of credit accounts in months
        inquiries: Number of hard inquiries
        add_card: Whether adding a new credit card
        missed_payment: Whether missing a payment
        pay_off_debt: Whether paying off debt
        
    Returns:
        Dictionary containing final_score, score_change, timeline, and insights
    """
    
    # Industry-standard weight distribution
    weights = {
        "payment_history": 0.35,  # 35%
        "utilization": 0.30,       # 30%
        "account_age": 0.15,       # 15%
        "inquiries": 0.10,         # 10%
        "credit_mix": 0.10         # 10%
    }
    
    score = float(current_score)
    insights = []
    
    # ========== MAJOR ACTIONS (Immediate Impact) ==========
    
    if missed_payment:
        penalty = 60 + (payment_history / 100 * 40)  # 60-100 point drop
        score -= penalty
        insights.append(f"⚠️ Missing a payment dropped your score by {int(penalty)} points. Payment history is the most important factor.")
    
    if add_card:
        # New card = hard inquiry + lower average account age
        inquiry_penalty = 5 + (inquiries * 2)
        score -= inquiry_penalty
        insights.append(f"📉 Opening a new card temporarily reduced your score by {int(inquiry_penalty)} points due to the hard inquiry and lower average account age.")
    
    if pay_off_debt:
        # Paying off debt improves utilization significantly
        if utilization > 30:
            boost = min(50, (utilization - 30) * 1.5)
            score += boost
            insights.append(f"✅ Paying off debt can boost your score by up to {int(boost)} points by reducing your utilization ratio.")
    
    # ========== PAYMENT HISTORY IMPACT (35%) ==========
    
    # Optimal: 95-100%, each point below reduces score
    payment_impact = (payment_history - 95) * weights["payment_history"] * 3
    score += payment_impact
    
    if payment_history < 95:
        insights.append(f"💡 Your payment history is at {payment_history:.0f}%. Aim for 100% on-time payments to maximize this 35% factor.")
    elif payment_history == 100:
        insights.append("⭐ Excellent! 100% on-time payments is the best thing for your credit score.")
    
    # ========== CREDIT UTILIZATION IMPACT (30%) ==========
    
    # Optimal: under 30%, exponential penalty above
    if utilization <= 30:
        utilization_impact = (30 - utilization) * weights["utilization"] * 1.5
        score += utilization_impact
        if utilization <= 10:
            insights.append(f"🎯 Outstanding! Your {utilization:.0f}% utilization is in the ideal range (under 10%).")
    else:
        utilization_impact = -(utilization - 30) * weights["utilization"] * 2.5
        score += utilization_impact
        potential_gain = int((utilization - 30) * 0.75)
        insights.append(f"📊 Reducing utilization from {utilization:.0f}% to 30% could raise your score by ~{potential_gain} points.")
    
    # ========== ACCOUNT AGE IMPACT (15%) ==========
    
    # Optimal: 7+ years (84+ months)
    age_years = account_age / 12
    if age_years < 2:
        age_impact = (age_years / 2) * weights["account_age"] * 20
    elif age_years < 7:
        age_impact = (age_years / 7) * weights["account_age"] * 40
    else:
        age_impact = weights["account_age"] * 40
    
    score += age_impact
    
    if age_years < 7:
        insights.append(f"⏳ Your {age_years:.1f} year credit history will naturally improve over time. Older accounts are valuable—keep them open!")
    
    # ========== INQUIRIES IMPACT (10%) ==========
    
    # Each inquiry costs 5-10 points depending on total
    inquiry_impact = -(inquiries * (5 + inquiries * 0.5)) * weights["inquiries"]
    score += inquiry_impact
    
    if inquiries > 2:
        insights.append(f"🔍 You have {inquiries} hard inquiries. Avoid applying for new credit for 6-12 months to minimize impact.")
    
    # ========== CREDIT MIX BONUS (10%) ==========
    
    # Simplified: assume average mix
    credit_mix_bonus = weights["credit_mix"] * 20
    score += credit_mix_bonus
    
    # ========== FINALIZE SCORE ==========
    
    final_score = max(300, min(850, round(score)))
    score_change = final_score - current_score
    
    # ========== GENERATE 12-MONTH PROJECTION ==========
    
    timeline = generate_timeline(final_score, score_change, utilization, payment_history, missed_payment)
    
    # ========== GENERATE PRIMARY INSIGHT ==========
    
    primary_insight = generate_primary_insight(
        current_score=current_score,
        final_score=final_score,
        score_change=score_change,
        utilization=utilization,
        payment_history=payment_history,
        missed_payment=missed_payment,
        pay_off_debt=pay_off_debt
    )
    
    insights.insert(0, primary_insight)
    
    return {
        "final_score": final_score,
        "score_change": score_change,
        "timeline": timeline,
        "insights": " ".join(insights)
    }


def generate_timeline(
    final_score: int,
    score_change: int,
    utilization: float,
    payment_history: float,
    missed_payment: bool
) -> List[int]:
    """
    Generate a 12-month credit score projection.
    
    Models realistic recovery or growth patterns based on the scenario.
    """
    timeline = [final_score]
    
    if missed_payment:
        # Recovery from missed payment: gradual improvement over 12+ months
        recovery_rate = abs(score_change) / 24  # Full recovery in 2 years
        for month in range(1, 12):
            projected = min(850, round(final_score + (recovery_rate * month)))
            timeline.append(projected)
    elif score_change < 0:
        # Negative change: gradual recovery
        recovery_rate = abs(score_change) / 12
        for month in range(1, 12):
            projected = min(850, round(final_score + (recovery_rate * month * 0.5)))
            timeline.append(projected)
    else:
        # Positive change: continued gradual improvement with good habits
        if utilization <= 30 and payment_history >= 95:
            growth_rate = 2  # 2 points per month with excellent habits
        else:
            growth_rate = 1  # 1 point per month with average habits
        
        for month in range(1, 12):
            projected = min(850, round(final_score + (growth_rate * month)))
            timeline.append(projected)
    
    return timeline


def generate_primary_insight(
    current_score: int,
    final_score: int,
    score_change: int,
    utilization: float,
    payment_history: float,
    missed_payment: bool,
    pay_off_debt: bool
) -> str:
    """
    Generate a primary insight message based on simulation results.
    """
    if missed_payment:
        return f"⚠️ Missing a payment caused a {abs(score_change)}-point drop. It may take 12-24 months to fully recover with perfect payment history."
    
    if pay_off_debt and utilization > 30:
        return f"✅ Paying down debt and reducing utilization to under 30% could increase your score by {score_change} points!"
    
    if score_change > 20:
        return f"🎉 Great news! These changes could boost your score by {score_change} points to {final_score}."
    
    if score_change > 0:
        return f"📈 Your score increased by {score_change} points to {final_score}. Keep up the good habits!"
    
    if score_change < -20:
        return f"⚠️ This scenario would decrease your score by {abs(score_change)} points. Consider alternative options."
    
    if score_change < 0:
        return f"📉 Your score decreased by {abs(score_change)} points to {final_score}."
    
    return f"Your credit score remains stable at {final_score}. Focus on reducing utilization and maintaining perfect payment history for growth."


# ========== HELPER FUNCTIONS ==========

def get_score_rating(score: int) -> str:
    """Get a text rating for a credit score."""
    if score >= 800:
        return "Exceptional"
    elif score >= 740:
        return "Very Good"
    elif score >= 670:
        return "Good"
    elif score >= 580:
        return "Fair"
    else:
        return "Poor"


def get_utilization_rating(utilization: float) -> str:
    """Get a text rating for credit utilization."""
    if utilization <= 10:
        return "Excellent"
    elif utilization <= 30:
        return "Good"
    elif utilization <= 50:
        return "Fair"
    elif utilization <= 75:
        return "Poor"
    else:
        return "Very Poor"

