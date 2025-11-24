from pydantic import BaseModel, EmailStr, Field, validator
from typing import List, Optional
from datetime import datetime
from uuid import UUID


# ========== AUTH SCHEMAS ==========

class UserRegister(BaseModel):
    """Schema for user registration"""
    email: EmailStr
    password: str = Field(..., min_length=6, description="Password must be at least 6 characters")

    @validator('password')
    def password_strength(cls, v):
        if len(v) < 6:
            raise ValueError('Password must be at least 6 characters')
        return v


class UserLogin(BaseModel):
    """Schema for user login"""
    email: EmailStr
    password: str


class Token(BaseModel):
    """Schema for JWT token response"""
    access_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    """Schema for token payload data"""
    email: Optional[str] = None


# ========== USER SCHEMAS ==========

class UserProfile(BaseModel):
    """Schema for user profile response"""
    id: UUID
    email: str
    created_at: datetime

    class Config:
        from_attributes = True


# ========== SIMULATION SCHEMAS ==========

class SimulationInput(BaseModel):
    """Schema for simulation request"""
    current_score: int = Field(default=700, ge=300, le=850, description="Current credit score (300-850)")
    utilization: float = Field(..., ge=0, le=100, description="Credit utilization percentage (0-100)")
    payment_history: float = Field(..., ge=0, le=100, description="On-time payment percentage (0-100)")
    account_age: int = Field(..., ge=0, le=300, description="Average account age in months")
    inquiries: int = Field(default=0, ge=0, le=10, description="Number of hard inquiries")
    # Original actions
    add_card: bool = Field(default=False, description="Action: Add new credit card")
    missed_payment: bool = Field(default=False, description="Action: Miss a payment")
    pay_off_debt: bool = Field(default=False, description="Action: Pay off debt")
    # New life events (optional for backwards compatibility)
    close_old_account: bool = Field(default=False, description="Action: Close oldest account")
    pay_down_balance: bool = Field(default=False, description="Action: Pay down 50% of balance")
    max_out_card: bool = Field(default=False, description="Action: Max out credit card")
    consolidate_debt: bool = Field(default=False, description="Action: Consolidate debt")
    become_authorized_user: bool = Field(default=False, description="Action: Become authorized user")
    dispute_error: bool = Field(default=False, description="Action: Dispute and remove error")
    apply_for_mortgage: bool = Field(default=False, description="Action: Apply for mortgage")

    @validator('utilization', 'payment_history')
    def validate_percentage(cls, v):
        if v < 0 or v > 100:
            raise ValueError('Value must be between 0 and 100')
        return v

    @validator('current_score')
    def validate_score(cls, v):
        if v < 300 or v > 850:
            raise ValueError('Credit score must be between 300 and 850')
        return v


class SimulationResult(BaseModel):
    """Schema for simulation result"""
    final_score: int = Field(..., description="Calculated credit score after simulation")
    score_change: int = Field(..., description="Change from current score")
    timeline: List[int] = Field(..., description="12-month projection of credit scores")
    insights: str = Field(..., description="AI-generated insights about the simulation")


class SimulationResponse(BaseModel):
    """Schema for complete simulation response"""
    id: UUID
    user_id: UUID
    current_score: int
    utilization: float
    payment_history: float
    account_age: int
    inquiries: int
    add_card: bool
    missed_payment: bool
    pay_off_debt: bool
    result_score: int
    score_change: int
    projected_timeline: List[int]
    insights: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True


class SimulationHistory(BaseModel):
    """Schema for list of user simulations"""
    simulations: List[SimulationResponse]
    total: int

