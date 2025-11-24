from sqlalchemy import Column, String, Integer, Float, Boolean, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid
from database import Base


class User(Base):
    """
    User model for authentication and profile management.
    """
    __tablename__ = "users"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()), index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    # Relationship to simulations
    simulations = relationship("Simulation", back_populates="user", cascade="all, delete-orphan")

    def __repr__(self):
        return f"<User(email={self.email})>"


class Simulation(Base):
    """
    Simulation model to store credit score simulation data and history.
    """
    __tablename__ = "simulations"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()), index=True)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False, index=True)
    
    # Input parameters
    current_score = Column(Integer, nullable=False, default=700)
    utilization = Column(Float, nullable=False)  # 0-100%
    payment_history = Column(Float, nullable=False)  # 0-100%
    account_age = Column(Integer, nullable=False)  # months
    inquiries = Column(Integer, nullable=False, default=0)  # number of hard inquiries
    add_card = Column(Boolean, default=False)  # action: add new credit card
    missed_payment = Column(Boolean, default=False)  # action: miss a payment
    pay_off_debt = Column(Boolean, default=False)  # action: pay off debt
    
    # Output results
    result_score = Column(Integer, nullable=False)
    projected_timeline = Column(JSON, nullable=False)  # 12-month projection
    score_change = Column(Integer, nullable=False)  # difference from current score
    insights = Column(String, nullable=True)  # AI-style insights
    
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    # Relationship to user
    user = relationship("User", back_populates="simulations")

    def __repr__(self):
        return f"<Simulation(user_id={self.user_id}, result_score={self.result_score})>"

