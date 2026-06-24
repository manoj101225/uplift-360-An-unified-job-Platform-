import sys
import os

# Add backend directory to module path
sys.path.append(os.path.join(os.path.dirname(__file__), 'backend'))

from backend.database import SessionLocal
from backend import crud, schemas

try:
    db = SessionLocal()
    u = schemas.UserCreate(
        username='tester123',
        email='tester123@abc.com',
        password='mypassword',
        profile=schemas.UserProfileBase(role='USER')
    )
    result = crud.create_user(db, u)
    print("SUCCESS", result.id)
except Exception as e:
    import traceback
    traceback.print_exc()
