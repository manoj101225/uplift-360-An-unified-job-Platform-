from fastapi import APIRouter, Depends, HTTPException, status, BackgroundTasks
from sqlalchemy.orm import Session
import crud, schemas, security, database, models
from datetime import timedelta
from utils.email_helper import send_welcome_email, send_login_email

router = APIRouter(prefix="/api", tags=["auth"])

@router.post("/register/")
def register(user: schemas.UserCreate, background_tasks: BackgroundTasks, db: Session = Depends(database.get_db)):
    db_user = crud.get_user_by_username(db, username=user.username)
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    db_user_email = crud.get_user_by_email(db, email=user.email)
    if db_user_email:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    new_user = crud.create_user(db, user)
    
    # Fetch top 5 jobs
    jobs = crud.get_jobs(db)[:5]
    job_list = [
        {
            "title": j.title,
            "company_name": j.company_name,
            "location": j.location,
            "salary": j.salary,
            "gov_link": j.gov_link
        } for j in jobs
    ]
    
    # Send welcome email in background
    background_tasks.add_task(send_welcome_email, {"username": new_user.username, "email": new_user.email}, job_list)
    
    # Auto-generate token so frontend can auto-login after register
    access_token = security.create_access_token(data={"sub": new_user.username})
    
    profile_data = None
    if new_user.profile:
        profile_data = {
            "id": new_user.profile.id,
            "user_id": new_user.profile.user_id,
            "role": new_user.profile.role,
            "age": new_user.profile.age,
            "income": new_user.profile.income,
            "education": new_user.profile.education,
            "category": new_user.profile.category,
            "skills": new_user.profile.skills,
            "is_verified": new_user.profile.is_verified
        }

    return {
        "id": new_user.id,
        "username": new_user.username,
        "email": new_user.email,
        "access": access_token,
        "user": {
            "id": new_user.id,
            "username": new_user.username,
            "email": new_user.email,
            "profile": profile_data
        }
    }

@router.post("/login/")
def login(login_request: schemas.LoginRequest, background_tasks: BackgroundTasks, db: Session = Depends(database.get_db)):
    print(f"[LOGIN] Attempt for: '{login_request.username}'")
    
    # Allow login with either email or username
    if "@" in login_request.username:
        user = crud.get_user_by_email(db, email=login_request.username)
    else:
        user = crud.get_user_by_username(db, username=login_request.username)
        
    if not user:
        print(f"[LOGIN] FAILED - User '{login_request.username}' not found in database")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email/username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    print(f"[LOGIN] User found: id={user.id}, email={user.email}")
    
    password_ok = security.verify_password(login_request.password, user.password)
    print(f"[LOGIN] Password verification result: {password_ok}")
    
    if not password_ok:
        print(f"[LOGIN] FAILED - Password mismatch for '{login_request.username}'")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email/username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token = security.create_access_token(data={"sub": user.username})
    print(f"[LOGIN] SUCCESS - Token generated for '{user.username}'")
    
    profile_data = None
    if user.profile:
        profile_data = {
            "id": user.profile.id,
            "user_id": user.profile.user_id,
            "role": user.profile.role,
            "age": user.profile.age,
            "income": user.profile.income,
            "education": user.profile.education,
            "category": user.profile.category,
            "skills": user.profile.skills,
            "is_verified": user.profile.is_verified
        }
    
    # Fetch top 5 jobs
    jobs = crud.get_jobs(db)[:5]
    job_list = [
        {
            "title": j.title,
            "company_name": j.company_name,
            "location": j.location,
            "salary": j.salary,
            "gov_link": j.gov_link
        } for j in jobs
    ]
    
    # Send login email in background
    background_tasks.add_task(send_login_email, {"username": user.username, "email": user.email}, job_list)
    
    return {
        "access": access_token,
        "refresh": access_token,
        "user": {
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "profile": profile_data
        }
    }

@router.post("/reset-password/")
def reset_password(data: schemas.LoginRequest, db: Session = Depends(database.get_db)):
    """Reset a user's password by email or username. No auth required."""
    if "@" in data.username:
        user = db.query(models.User).filter(models.User.email == data.username).first()
    else:
        user = db.query(models.User).filter(models.User.username == data.username).first()
        
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    user.password = security.get_password_hash(data.password)
    db.commit()
    print(f"[RESET] Password reset for user '{data.username}'")
    return {"message": "Password reset successful. You can now login with your new password."}
