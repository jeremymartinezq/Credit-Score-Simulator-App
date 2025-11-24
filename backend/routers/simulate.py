"""
Credit Score Simulation Routes

Handles credit score simulations and simulation history.
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from database import get_db
from models import User, Simulation
from schemas import SimulationInput, SimulationResult, SimulationResponse, SimulationHistory
from routers.user import get_current_user
from credit_model import simulate_credit_score

router = APIRouter(prefix="/api", tags=["Simulations"])


@router.post("/simulate", response_model=SimulationResponse, status_code=status.HTTP_201_CREATED)
async def run_simulation(
    simulation_data: SimulationInput,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Run a credit score simulation.
    
    Requires authentication.
    
    Takes user-provided credit factors and actions, runs the simulation engine,
    and stores the results in the database.
    
    **Parameters:**
    - **current_score**: Current credit score (300-850)
    - **utilization**: Credit utilization % (0-100)
    - **payment_history**: On-time payment % (0-100)
    - **account_age**: Average account age in months
    - **inquiries**: Number of hard inquiries (0-10)
    - **add_card**: Boolean - adding a new credit card
    - **missed_payment**: Boolean - missing a payment
    - **pay_off_debt**: Boolean - paying off debt
    
    **Returns:**
    - Simulation results with projected score, timeline, and insights
    """
    
    # Run the simulation engine
    result = simulate_credit_score(
        current_score=simulation_data.current_score,
        utilization=simulation_data.utilization,
        payment_history=simulation_data.payment_history,
        account_age=simulation_data.account_age,
        inquiries=simulation_data.inquiries,
        add_card=simulation_data.add_card,
        missed_payment=simulation_data.missed_payment,
        pay_off_debt=simulation_data.pay_off_debt
    )
    
    # Create simulation record
    new_simulation = Simulation(
        user_id=current_user.id,
        current_score=simulation_data.current_score,
        utilization=simulation_data.utilization,
        payment_history=simulation_data.payment_history,
        account_age=simulation_data.account_age,
        inquiries=simulation_data.inquiries,
        add_card=simulation_data.add_card,
        missed_payment=simulation_data.missed_payment,
        pay_off_debt=simulation_data.pay_off_debt,
        result_score=result["final_score"],
        score_change=result["score_change"],
        projected_timeline=result["timeline"],
        insights=result["insights"]
    )
    
    db.add(new_simulation)
    db.commit()
    db.refresh(new_simulation)
    
    return new_simulation


@router.get("/simulations", response_model=SimulationHistory)
async def get_simulations(
    limit: int = 20,
    offset: int = 0,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get user's simulation history.
    
    Requires authentication.
    
    Returns a paginated list of all simulations run by the current user,
    ordered by creation date (most recent first).
    
    **Parameters:**
    - **limit**: Maximum number of results to return (default: 20)
    - **offset**: Number of results to skip for pagination (default: 0)
    
    **Returns:**
    - List of simulation records with complete details
    """
    
    # Get total count
    total = db.query(Simulation).filter(Simulation.user_id == current_user.id).count()
    
    # Get simulations with pagination
    simulations = (
        db.query(Simulation)
        .filter(Simulation.user_id == current_user.id)
        .order_by(Simulation.created_at.desc())
        .limit(limit)
        .offset(offset)
        .all()
    )
    
    return {"simulations": simulations, "total": total}


@router.get("/simulations/{simulation_id}", response_model=SimulationResponse)
async def get_simulation(
    simulation_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get a specific simulation by ID.
    
    Requires authentication.
    
    Returns the complete details of a single simulation.
    Users can only access their own simulations.
    
    **Parameters:**
    - **simulation_id**: UUID of the simulation
    
    **Returns:**
    - Complete simulation record
    """
    
    simulation = (
        db.query(Simulation)
        .filter(Simulation.id == simulation_id, Simulation.user_id == current_user.id)
        .first()
    )
    
    if not simulation:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Simulation not found"
        )
    
    return simulation

