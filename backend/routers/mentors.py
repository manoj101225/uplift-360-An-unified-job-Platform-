from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
import crud, schemas, security, database, models

router = APIRouter(prefix="/api/mentors", tags=["mentors"])

@router.get("/")
def get_mentors(db: Session = Depends(database.get_db)):
    mentors = crud.get_mentors(db)
    result = []
    for mentor in mentors:
        result.append({
            "id": mentor.id,
            "user_id": mentor.user_id,
            "name": mentor.name,
            "phone": mentor.phone,
            "email": mentor.email,
            "profession": mentor.profession,
            "people_guided": mentor.people_guided,
            "bio": mentor.bio,
            "linkedin_url": mentor.linkedin_url,
            "created_at": mentor.created_at.isoformat() if mentor.created_at else None,
        })
    return result

@router.get("/{mentor_id}")
def get_mentor(mentor_id: int, db: Session = Depends(database.get_db)):
    mentor = crud.get_mentor(db, mentor_id)
    if not mentor:
        raise HTTPException(status_code=404, detail="Mentor not found")
    return {
        "id": mentor.id,
        "user_id": mentor.user_id,
        "name": mentor.name,
        "phone": mentor.phone,
        "email": mentor.email,
        "profession": mentor.profession,
        "people_guided": mentor.people_guided,
        "bio": mentor.bio,
        "linkedin_url": mentor.linkedin_url,
        "created_at": mentor.created_at.isoformat() if mentor.created_at else None,
    }

@router.post("/register/", response_model=schemas.MentorDisplay)
def register_mentor(
    mentor: schemas.MentorCreate,
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(security.get_current_user)
):
    # Check if user is already a mentor
    existing = crud.get_mentor_by_user(db, current_user.id)
    if existing:
        raise HTTPException(
            status_code=400,
            detail="You are already registered as a mentor."
        )
    return crud.create_mentor(db, mentor, current_user.id)
