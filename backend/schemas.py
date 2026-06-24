from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional, Any
from datetime import datetime

# Profile schemas
class UserProfileBase(BaseModel):
    role: Optional[str] = "USER"
    age: Optional[int] = None
    income: Optional[float] = None
    education: Optional[str] = None
    category: Optional[str] = None
    skills: Optional[str] = None

class UserProfileCreate(UserProfileBase):
    pass

class UserProfileDisplay(UserProfileBase):
    id: int
    user_id: int
    is_verified: int

    class Config:
        orm_mode = True

# User schemas
class UserBase(BaseModel):
    username: str
    email: EmailStr

class UserCreate(UserBase):
    password: str
    profile: Optional[UserProfileBase] = None

class UserDisplay(UserBase):
    id: int
    profile: Optional[UserProfileDisplay] = None

    class Config:
        orm_mode = True

# Token schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

class LoginRequest(BaseModel):
    username: str
    password: str

# Job schemas
class JobBase(BaseModel):
    title: str
    description: Optional[str] = None
    company_name: Optional[str] = None
    location: Optional[str] = None
    salary: Optional[str] = None
    deadline: Optional[str] = None
    job_type: Optional[str] = "PRIVATE"
    listing_type: Optional[str] = "JOB"
    gov_link: Optional[str] = None
    category: Optional[str] = None
    industry: Optional[str] = None
    contact_email: Optional[str] = None
    linkedin_url: Optional[str] = None
    company_url: Optional[str] = None
    eligibility_criteria: Optional[Any] = None

class JobCreate(JobBase):
    pass

class JobDisplay(JobBase):
    id: int
    employer_id: int
    is_verified: int
    created_at: datetime

    class Config:
        orm_mode = True

# Scheme schemas
class SchemeBase(BaseModel):
    title: str
    description: Optional[str] = None
    department: Optional[str] = None
    eligibility_criteria: Optional[Any] = None
    gov_link: Optional[str] = None
    deadline: Optional[str] = None

class SchemeDisplay(SchemeBase):
    id: int
    created_at: datetime

    class Config:
        orm_mode = True

# Application schemas
class ApplicationBase(BaseModel):
    job_id: Optional[int] = None
    scheme_id: Optional[int] = None

class ApplicationDisplay(ApplicationBase):
    id: int
    user_id: int
    resume_score: Optional[int] = None
    status: str
    applied_at: datetime

    class Config:
        orm_mode = True

class JobReportCreate(BaseModel):
    reason: str

# Mentor schemas
class MentorBase(BaseModel):
    name: str
    phone: str
    email: EmailStr
    profession: str
    people_guided: Optional[int] = 0
    bio: Optional[str] = None
    linkedin_url: Optional[str] = None

class MentorCreate(MentorBase):
    pass

class MentorDisplay(MentorBase):
    id: int
    user_id: int
    created_at: datetime

    class Config:
        orm_mode = True
