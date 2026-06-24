from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os
import database, models
import routers.auth, routers.jobs, routers.schemes, routers.applications, routers.mentors
from utils.scraper import scrape_ncs_jobs

app = FastAPI(title="Uplift 360 API", description="Career & Citizen Empowerment Platform")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Uploads directory
upload_dir = os.path.join(os.path.dirname(__file__), "uploads")
if not os.path.exists(upload_dir):
    os.makedirs(upload_dir)

app.mount("/uploads", StaticFiles(directory=upload_dir), name="uploads")

# Include routers
app.include_router(routers.auth.router)
app.include_router(routers.jobs.router)
app.include_router(routers.schemes.router)
app.include_router(routers.applications.router)
app.include_router(routers.mentors.router)

@app.get("/")
def welcome():
    return {"message": "Welcome to Uplift 360 API (Python/FastAPI)"}

@app.on_event("startup")
def startup_event():
    # Create all tables
    models.Base.metadata.create_all(bind=database.engine)
    
    # Seed database with jobs and schemes
    db = database.SessionLocal()
    try:
        scrape_ncs_jobs(db, force_refresh=False)
    finally:
        db.close()
