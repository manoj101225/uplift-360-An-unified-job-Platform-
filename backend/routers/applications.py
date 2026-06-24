from fastapi import APIRouter, Depends, UploadFile, File, Form, BackgroundTasks, Query
from sqlalchemy.orm import Session
from typing import List, Optional
import crud, schemas, security, database, models
import os
import shutil
import json
from utils.resume_analyzer import extract_text_from_pdf, analyze_resume
from utils.email_helper import send_resume_analysis_email

router = APIRouter(prefix="/api/applications", tags=["applications"])

@router.get("/")
def get_user_applications(db: Session = Depends(database.get_db), current_user: models.User = Depends(security.get_current_user)):
    apps = crud.get_applications_by_user(db, current_user.id)
    result = []
    for app in apps:
        app_data = {
            "id": app.id,
            "user_id": app.user_id,
            "job_id": app.job_id,
            "scheme_id": app.scheme_id,
            "resume_score": app.resume_score,
            "status": app.status,
            "applied_at": app.applied_at.isoformat() if app.applied_at else None,
        }
        # Include job details if it's a job application
        if app.job_id and app.job:
            app_data["job_title"] = app.job.title
            app_data["job_detail"] = {
                "title": app.job.title,
                "company_name": app.job.company_name,
                "description": app.job.description,
                "location": app.job.location,
                "salary": app.job.salary,
                "deadline": app.job.deadline,
                "gov_link": app.job.gov_link,
            }
        # Include scheme details if it's a scheme application
        if app.scheme_id and app.scheme:
            app_data["scheme_title"] = app.scheme.title
            app_data["scheme_detail"] = {
                "title": app.scheme.title,
                "department": app.scheme.department,
                "description": app.scheme.description,
                "eligibility_criteria": app.scheme.eligibility_criteria,
                "gov_link": app.scheme.gov_link,
                "deadline": app.scheme.deadline,
            }
        result.append(app_data)
    return result

@router.post("/analyze-resume/")
async def analyze_resume_endpoint(
    background_tasks: BackgroundTasks,
    resume: UploadFile = File(...),
    job_name: Optional[str] = Form(None),
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(security.get_current_user)
):
    # Save the uploaded file
    upload_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), "uploads")
    if not os.path.exists(upload_dir):
        os.makedirs(upload_dir)
    
    file_path = os.path.join(upload_dir, resume.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(resume.file, buffer)
    
    # Extract text from PDF
    resume_text = extract_text_from_pdf(file_path)
    
    if not resume_text or len(resume_text.strip()) < 20:
        return {
            "error": "Could not extract text from PDF. Please upload a text-based PDF.",
            "score": 0,
            "matched_skills": [],
            "missing_skills": [],
            "suggestions": [],
            "career_path": "Upload a valid resume to get career suggestions."
        }
    
    # Get job description for comparison
    job_description = ""
    target_job_title = job_name.strip() if job_name else ""
    target_company = ""
    
    if target_job_title:
        # Search for a job by title (case-insensitive partial match)
        job = db.query(models.Job).filter(
            models.Job.title.ilike(f"%{target_job_title}%")
        ).first()
        if job:
            job_description = job.description or ""
            target_job_title = job.title
            target_company = job.company_name or ""
    
    if not job_description:
        # Use a generic tech job description if no specific job found
        job_description = "Skills: Python, JavaScript, React, Node.js, SQL, Docker, AWS, Git, REST API, data analysis, machine learning, communication, teamwork, agile, project management."
    
    # Analyze resume
    results = analyze_resume(resume_text, job_description)
    results["target_job"] = target_job_title or "General Tech Role"
    results["target_company"] = target_company or "Multiple Companies"
    
    # Find matching jobs from database
    from utils.resume_analyzer import extract_tokens
    all_jobs = db.query(models.Job).limit(200).all()
    resume_skills = extract_tokens(resume_text)
    matching_jobs = []
    
    print(f"[RESUME] Found {len(resume_skills)} skills in resume: {', '.join(sorted(list(resume_skills))[:15])}")
    
    for j in all_jobs:
        job_skills = extract_tokens(j.description or "")
        overlap = len(resume_skills.intersection(job_skills))
        
        # Also boost jobs whose title matches the target job
        title_boost = 0
        if target_job_title and target_job_title.lower() in (j.title or "").lower():
            title_boost = 3
        
        total_score = overlap + title_boost
        if total_score >= 1:  # Lowered threshold from 2 to 1
            matching_jobs.append({
                "id": j.id,
                "title": j.title,
                "company_name": j.company_name,
                "location": j.location,
                "salary": j.salary,
                "gov_link": j.gov_link,
                "match_count": total_score
            })
    
    # Sort by match count descending
    matching_jobs.sort(key=lambda x: x["match_count"], reverse=True)
    
    # If still very few matches, add top jobs from same category as fallback
    if len(matching_jobs) < 5 and target_job_title:
        existing_ids = {m["id"] for m in matching_jobs}
        fallback_jobs = db.query(models.Job).filter(
            models.Job.title.ilike(f"%{target_job_title.split()[0]}%")
        ).limit(10).all()
        for fj in fallback_jobs:
            if fj.id not in existing_ids:
                matching_jobs.append({
                    "id": fj.id,
                    "title": fj.title,
                    "company_name": fj.company_name,
                    "location": fj.location,
                    "salary": fj.salary,
                    "gov_link": fj.gov_link,
                    "match_count": 0
                })
    
    top_matches = matching_jobs[:10]
    print(f"[RESUME] Found {len(matching_jobs)} matching jobs, sending top {len(top_matches)} in email")
    
    results["matching_jobs"] = top_matches
    
    # Send email with results in background
    print(f"[RESUME] Scheduling resume analysis email to {current_user.email}")
    background_tasks.add_task(
        send_resume_analysis_email,
        {"username": current_user.username, "email": current_user.email},
        results,
        top_matches
    )
    
    return results
