import sys
import os

sys.path.append(os.path.join(os.path.dirname(__file__), 'backend'))

from backend.database import SessionLocal
from backend.utils.scraper import scrape_ncs_jobs

def run():
    db = SessionLocal()
    try:
        scrape_ncs_jobs(db, force_refresh=True)
        print("Successfully re-seeded jobs and schemes!")
    finally:
        db.close()

if __name__ == "__main__":
    run()
