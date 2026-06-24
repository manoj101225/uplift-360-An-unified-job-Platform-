from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import crud, schemas, database, security, models

router = APIRouter(prefix="/api/schemes", tags=["schemes"])

@router.get("/", response_model=List[schemas.SchemeDisplay])
def get_schemes(db: Session = Depends(database.get_db)):
    return crud.get_schemes(db)

@router.post("/{scheme_id}/apply/")
def apply_to_scheme(scheme_id: int, db: Session = Depends(database.get_db), current_user: models.User = Depends(security.get_current_user)):
    # Check if scheme exists
    scheme = db.query(models.Scheme).filter(models.Scheme.id == scheme_id).first()
    if not scheme:
        raise HTTPException(status_code=404, detail="Scheme not found")
        
    existing = crud.get_application(db, current_user.id, scheme_id=scheme_id)
    if existing:
        return {"message": "Already enrolled", "already_applied": True}
        
    new_app = crud.create_application(db, schemas.ApplicationBase(scheme_id=scheme_id), current_user.id)
    return {"message": "Enrolled successfully!", "application": schemas.ApplicationDisplay.from_orm(new_app)}
