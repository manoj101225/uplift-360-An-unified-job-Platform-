from sqlalchemy import Column, Integer, String, Float, Boolean, ForeignKey, DateTime, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password = Column(String, nullable=False)

    profile = relationship("UserProfile", back_populates="user", uselist=False)
    jobs_posted = relationship("Job", back_populates="employer")
    applications = relationship("Application", back_populates="user")

class UserProfile(Base):
    __tablename__ = "user_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False)
    role = Column(String, default="USER")
    age = Column(Integer)
    income = Column(Float)
    education = Column(Text)
    category = Column(String)
    skills = Column(Text)
    is_verified = Column(Integer, default=0)

    user = relationship("User", back_populates="profile")

class Job(Base):
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)
    employer_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text)
    company_name = Column(String)
    location = Column(String)
    salary = Column(String)
    deadline = Column(String)
    job_type = Column(String, default="PRIVATE")
    listing_type = Column(String, default="JOB")  # "JOB" or "INTERNSHIP"
    gov_link = Column(Text)
    category = Column(String)
    industry = Column(String)
    contact_email = Column(String)
    linkedin_url = Column(String)
    company_url = Column(String)
    is_verified = Column(Integer, default=0)
    eligibility_criteria = Column(Text)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    employer = relationship("User", back_populates="jobs_posted")
    applications = relationship("Application", back_populates="job")
    reports = relationship("JobReport", back_populates="job", cascade="all, delete-orphan")

class Mentor(Base):
    __tablename__ = "mentors"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    name = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    email = Column(String, nullable=False)
    profession = Column(String, nullable=False)
    people_guided = Column(Integer, default=0)
    bio = Column(Text)
    linkedin_url = Column(String)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User")

class Scheme(Base):
    __tablename__ = "schemes"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text)
    department = Column(String)
    eligibility_criteria = Column(Text)
    gov_link = Column(Text)
    deadline = Column(String)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    applications = relationship("Application", back_populates="scheme")

class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    job_id = Column(Integer, ForeignKey("jobs.id", ondelete="CASCADE"), nullable=True)
    scheme_id = Column(Integer, ForeignKey("schemes.id", ondelete="CASCADE"), nullable=True)
    resume_score = Column(Integer)
    status = Column(String, default="Applied")
    applied_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="applications")
    job = relationship("Job", back_populates="applications")
    scheme = relationship("Scheme", back_populates="applications")

class JobReport(Base):
    __tablename__ = "job_reports"

    id = Column(Integer, primary_key=True, index=True)
    job_id = Column(Integer, ForeignKey("jobs.id", ondelete="CASCADE"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    reason = Column(String, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    job = relationship("Job", back_populates="reports")
    user = relationship("User")
