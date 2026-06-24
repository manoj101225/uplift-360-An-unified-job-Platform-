from sqlalchemy.orm import Session
import json
import models, schemas, security

# User CRUD
def get_user_by_username(db: Session, username: str):
    return db.query(models.User).filter(models.User.username == username).first()

def get_user_by_email(db: Session, email: str):
    return db.query(models.User).filter(models.User.email == email).first()

def create_user(db: Session, user: schemas.UserCreate):
    hashed_password = security.get_password_hash(user.password)
    db_user = models.User(
        username=user.username,
        email=user.email,
        password=hashed_password
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    # Create profile
    profile_data = user.profile.dict() if user.profile else {}
    db_profile = models.UserProfile(
        user_id=db_user.id,
        role=profile_data.get("role", "USER"),
        age=profile_data.get("age"),
        income=profile_data.get("income"),
        education=profile_data.get("education"),
        category=profile_data.get("category"),
        skills=profile_data.get("skills")
    )
    db.add(db_profile)
    db.commit()
    db.refresh(db_profile)
    
    return db_user

# Job CRUD
def get_jobs(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Job).filter(models.Job.is_verified >= 0).order_by(models.Job.created_at.desc(), models.Job.id.desc()).offset(skip).limit(limit).all()

def create_job(db: Session, job: schemas.JobCreate, employer_id: int):
    eligibility = json.dumps(job.eligibility_criteria) if job.eligibility_criteria else json.dumps({"min_age": 18})
    db_job = models.Job(
        employer_id=employer_id,
        title=job.title,
        description=job.description,
        company_name=job.company_name,
        location=job.location,
        salary=job.salary,
        deadline=job.deadline,
        job_type=job.job_type,
        listing_type=job.listing_type or "JOB",
        gov_link=job.gov_link,
        category=job.category,
        industry=job.industry,
        contact_email=job.contact_email,
        linkedin_url=job.linkedin_url,
        company_url=job.company_url,
        eligibility_criteria=eligibility
    )
    db.add(db_job)
    db.commit()
    db.refresh(db_job)
    return db_job

def get_job(db: Session, job_id: int):
    return db.query(models.Job).filter(models.Job.id == job_id).first()

def compute_trust_score(db: Session, job):
    """Compute a trust score (0-100) for a job posting."""
    score = 30  # Base score

    # Government source bonus
    if job.job_type == "GOVERNMENT":
        score += 40
    
    # Has official link
    if job.gov_link:
        score += 10

    # Verified status
    if job.is_verified == 1:
        score += 15

    # Employer posting history (more jobs = more trustworthy)
    employer_job_count = db.query(models.Job).filter(
        models.Job.employer_id == job.employer_id,
        models.Job.is_verified >= 0
    ).count()
    if employer_job_count >= 5:
        score += 15
    elif employer_job_count >= 2:
        score += 8

    # Report penalty
    report_count = db.query(models.JobReport).filter(
        models.JobReport.job_id == job.id
    ).count()
    score -= report_count * 15

    # Clamp
    score = max(0, min(100, score))

    # Label
    if job.job_type == "GOVERNMENT":
        label = "Gov Official"
    elif score >= 70:
        label = "Verified"
    elif score >= 40:
        label = "Standard"
    else:
        label = "New Poster"

    return {"score": score, "label": label}

# Scheme CRUD
def get_schemes(db: Session):
    return db.query(models.Scheme).all()

# Application CRUD
def get_applications_by_user(db: Session, user_id: int):
    return db.query(models.Application).filter(models.Application.user_id == user_id).all()

def create_application(db: Session, application: schemas.ApplicationBase, user_id: int):
    db_app = models.Application(
        user_id=user_id,
        job_id=application.job_id,
        scheme_id=application.scheme_id,
        status="Applied"
    )
    db.add(db_app)
    db.commit()
    db.refresh(db_app)
    return db_app

def get_application(db: Session, user_id: int, job_id: int = None, scheme_id: int = None):
    query = db.query(models.Application).filter(models.Application.user_id == user_id)
    if job_id:
        query = query.filter(models.Application.job_id == job_id)
    if scheme_id:
        query = query.filter(models.Application.scheme_id == scheme_id)
    return query.first()

def create_job_report(db: Session, job_id: int, user_id: int, report: schemas.JobReportCreate):
    db_report = models.JobReport(job_id=job_id, user_id=user_id, reason=report.reason)
    db.add(db_report)
    db.commit()
    db.refresh(db_report)

    # Check if threshold is reached to auto-hide job
    report_count = db.query(models.JobReport).filter(models.JobReport.job_id == job_id).count()
    if report_count >= 3:
        job = db.query(models.Job).filter(models.Job.id == job_id).first()
        if job and job.is_verified >= 0:
            job.is_verified = -1
            db.commit()
            
    return db_report

# Mentor CRUD
def get_mentors(db: Session):
    return db.query(models.Mentor).order_by(models.Mentor.created_at.desc()).all()

def get_mentor(db: Session, mentor_id: int):
    return db.query(models.Mentor).filter(models.Mentor.id == mentor_id).first()

def get_mentor_by_user(db: Session, user_id: int):
    return db.query(models.Mentor).filter(models.Mentor.user_id == user_id).first()

def create_mentor(db: Session, mentor: schemas.MentorCreate, user_id: int):
    db_mentor = models.Mentor(
        user_id=user_id,
        name=mentor.name,
        phone=mentor.phone,
        email=mentor.email,
        profession=mentor.profession,
        people_guided=mentor.people_guided or 0,
        bio=mentor.bio,
        linkedin_url=mentor.linkedin_url
    )
    db.add(db_mentor)
    db.commit()
    db.refresh(db_mentor)
    return db_mentor
