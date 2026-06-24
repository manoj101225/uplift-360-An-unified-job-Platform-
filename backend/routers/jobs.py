from fastapi import APIRouter, Depends, HTTPException, status, BackgroundTasks
from sqlalchemy.orm import Session
from typing import List
import crud, schemas, security, database, models
import json
from utils.email_helper import send_job_list_email

router = APIRouter(prefix="/api/jobs", tags=["jobs"])

@router.get("/")
def get_jobs(db: Session = Depends(database.get_db)):
    jobs = crud.get_jobs(db)
    result = []
    for job in jobs:
        trust = crud.compute_trust_score(db, job)
        job_data = {
            "id": job.id,
            "employer_id": job.employer_id,
            "title": job.title,
            "description": job.description,
            "company_name": job.company_name,
            "location": job.location,
            "salary": job.salary,
            "deadline": job.deadline,
            "job_type": job.job_type,
            "gov_link": job.gov_link,
            "category": job.category,
            "industry": job.industry,
            "contact_email": job.contact_email,
            "linkedin_url": job.linkedin_url,
            "company_url": job.company_url,
            "listing_type": job.listing_type or "JOB",
            "eligibility_criteria": job.eligibility_criteria,
            "is_verified": job.is_verified,
            "created_at": job.created_at.isoformat() if job.created_at else None,
            "trust_score": trust["score"],
            "trust_label": trust["label"],
        }
        result.append(job_data)
    return result

# List of known spam/scam keywords or phrases
SCAM_KEYWORDS = [
    "wire transfer", "cash a check", "western union", 
    "investment required", "money gram", "pay upfront",
    "bank details required", "deposit funds"
]

@router.post("/create/", response_model=schemas.JobDisplay)
def create_job(job: schemas.JobCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(security.get_current_user)):
    content_to_check = f"{job.title} {job.description}".lower()
    for keyword in SCAM_KEYWORDS:
        if keyword in content_to_check:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Job posting flagged for suspicious content."
            )
    return crud.create_job(db, job, current_user.id)

@router.post("/{job_id}/apply/")
def apply_to_job(job_id: int, db: Session = Depends(database.get_db), current_user: models.User = Depends(security.get_current_user)):
    job = crud.get_job(db, job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    # Check eligibility
    criteria = json.loads(job.eligibility_criteria or "{}")
    errors = []
    
    if criteria.get("min_age") and current_user.profile.age and current_user.profile.age < criteria["min_age"]:
        errors.append(f"Minimum age required is {criteria['min_age']}, but you are {current_user.profile.age}.")
    
    if errors:
        return {
            "error": "Eligibility requirements not met.",
            "reasons": errors,
            "suggestions": ["Update your profile", "Search for other jobs"]
        }
    
    existing = crud.get_application(db, current_user.id, job_id=job_id)
    if existing:
        return {
            "message": "Already applied",
            "application": schemas.ApplicationDisplay.from_orm(existing),
            "already_applied": True,
            "gov_link": job.gov_link
        }
    
    new_app = crud.create_application(db, schemas.ApplicationBase(job_id=job_id), current_user.id)
    
    return {
        "message": "Application recorded!",
        "application": schemas.ApplicationDisplay.from_orm(new_app),
        "already_applied": False,
        "gov_link": job.gov_link
    }

@router.post("/{job_id}/report/")
def report_job(job_id: int, report: schemas.JobReportCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(security.get_current_user)):
    job = crud.get_job(db, job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
        
    crud.create_job_report(db, job_id, current_user.id, report)
    return {"message": "Job reported successfully."}

@router.post("/email-list/")
def email_job_list(
    background_tasks: BackgroundTasks,
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(security.get_current_user)
):
    """Send the current list of jobs to the user's email."""
    jobs = crud.get_jobs(db)
    # Convert to serializable format for email
    job_list = []
    for job in jobs[:20]: # Limit to top 20
        job_list.append({
            "title": job.title,
            "company_name": job.company_name,
            "location": job.location,
            "salary": job.salary,
            "gov_link": job.gov_link
        })
    
    background_tasks.add_task(
        send_job_list_email,
        {"username": current_user.username, "email": current_user.email},
        job_list
    )
    
    return {"message": "Job list has been sent to your email."}
