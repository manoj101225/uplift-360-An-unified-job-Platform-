import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from dotenv import load_dotenv

load_dotenv()

EMAIL_USER = os.getenv("EMAIL_HOST_USER")
EMAIL_PASS = os.getenv("EMAIL_HOST_PASSWORD")

def _safe_print(msg: str):
    """Print a message safely on Windows (avoids UnicodeEncodeError with emojis)."""
    try:
        print(msg)
    except UnicodeEncodeError:
        print(msg.encode('ascii', 'replace').decode('ascii'))

def _send_email(to_email: str, subject: str, html_content: str):
    """Internal helper to send an email via Gmail SMTP."""
    if not EMAIL_USER or not EMAIL_PASS:
        _safe_print("Warning: Email credentials not configured. Skipping email.")
        return
    
    msg = MIMEMultipart("alternative")
    msg["Subject"] = subject
    msg["From"] = f"Uplift 360 <{EMAIL_USER}>"
    msg["To"] = to_email
    msg.attach(MIMEText(html_content, "html"))
    
    try:
        with smtplib.SMTP("smtp.gmail.com", 587) as smtp:
            smtp.starttls()
            smtp.login(EMAIL_USER, EMAIL_PASS)
            smtp.send_message(msg)
        safe_subject = subject.encode('ascii', 'ignore').decode('ascii')
        _safe_print(f"[EMAIL OK] Sent to {to_email}: {safe_subject}")
        return True
    except Exception as e:
        _safe_print(f"[EMAIL ERROR] Failed to send to {to_email}: {str(e)}")
        import traceback
        traceback.print_exc()
        return False

def send_welcome_email(user_data: dict, jobs: list = None):
    """Send welcome email on registration."""
    if jobs is None:
        jobs = []
        
    jobs_html = ""
    for job in jobs[:5]:
        jobs_html += f"""
        <div style="background: rgba(255,255,255,0.05); border: 1px solid rgba(99,102,241,0.2); 
             border-radius: 12px; padding: 16px; margin-bottom: 12px;">
            <h3 style="margin: 0 0 4px; color: #818cf8; font-size: 16px;">{job.get('title', 'N/A')}</h3>
            <p style="margin: 0 0 8px; color: #f8fafc; font-size: 15px;">🏢 {job.get('company_name', 'N/A')}</p>
            <p style="margin: 0; color: #94a3b8; font-size: 14px;">
                📍 {job.get('location', 'N/A')} · 💰 {job.get('salary', 'Competitive')}
            </p>
            <div style="margin-top: 10px;">
                <a href="{job.get('gov_link', 'http://localhost:5173/jobs')}" style="color: #6366f1; font-size: 13px; text-decoration: none; font-weight: 600;">
                    View Details →
                </a>
            </div>
        </div>
        """
        
    jobs_section = ""
    if jobs_html:
        jobs_section = f"""
        <div style="margin-top: 30px; text-align: left;">
            <h3 style="color: #818cf8; font-size: 18px; border-bottom: 1px solid rgba(99,102,241,0.3); padding-bottom: 8px; margin-bottom: 16px;">🎯 Suggested Jobs for You</h3>
            {jobs_html}
        </div>
        """

    html = f"""
    <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; 
         background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); color: #f8fafc; 
         border-radius: 16px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #6366f1, #a855f7); padding: 40px 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 28px; color: white;">🚀 Welcome to Uplift 360!</h1>
        </div>
        <div style="padding: 30px;">
            <p style="font-size: 16px; line-height: 1.8; color: #cbd5e1;">
                Hi <strong style="color: #818cf8;">{user_data['username']}</strong>,
            </p>
            <p style="font-size: 16px; line-height: 1.8; color: #cbd5e1;">
                Your account has been created successfully! Here's what you can do:
            </p>
            <ul style="color: #94a3b8; line-height: 2.2; font-size: 15px;">
                <li>🔍 Browse <strong>100+ job opportunities</strong> across IT, Government, Banking & more</li>
                <li>📋 Access <strong>verified government schemes</strong> with official links</li>
                <li>📄 Use our <strong>AI Resume Analyzer</strong> to match your skills with jobs</li>
                <li>📚 Get <strong>personalized career path</strong> recommendations</li>
            </ul>
            
            {jobs_section}

            <div style="text-align: center; margin: 30px 0;">
                <a href="http://localhost:5173/jobs" style="background: linear-gradient(135deg, #6366f1, #a855f7); 
                   color: white; padding: 14px 32px; border-radius: 10px; text-decoration: none; 
                   font-weight: 600; font-size: 16px; display: inline-block;">
                    Explore Jobs Now →
                </a>
            </div>
            <p style="color: #64748b; font-size: 13px; text-align: center; margin-top: 30px;">
                © 2026 Uplift 360. Empowering Careers & Citizens.
            </p>
        </div>
    </div>
    """
    _send_email(user_data["email"], "🚀 Welcome to Uplift 360 - Your Account is Ready!", html)

def send_login_email(user_data: dict, jobs: list = None):
    """Send login notification email."""
    if jobs is None:
        jobs = []
        
    jobs_html = ""
    for job in jobs[:5]:
        jobs_html += f"""
        <div style="background: rgba(255,255,255,0.05); border: 1px solid rgba(99,102,241,0.2); 
             border-radius: 12px; padding: 16px; margin-bottom: 12px;">
            <h3 style="margin: 0 0 4px; color: #818cf8; font-size: 16px;">{job.get('title', 'N/A')}</h3>
            <p style="margin: 0 0 8px; color: #f8fafc; font-size: 15px;">🏢 {job.get('company_name', 'N/A')}</p>
            <p style="margin: 0; color: #94a3b8; font-size: 14px;">
                📍 {job.get('location', 'N/A')} · 💰 {job.get('salary', 'Competitive')}
            </p>
            <div style="margin-top: 10px;">
                <a href="{job.get('gov_link', 'http://localhost:5173/jobs')}" style="color: #6366f1; font-size: 13px; text-decoration: none; font-weight: 600;">
                    View Details →
                </a>
            </div>
        </div>
        """
        
    jobs_section = ""
    if jobs_html:
        jobs_section = f"""
        <div style="margin-top: 30px; text-align: left;">
            <h3 style="color: #3b82f6; font-size: 18px; border-bottom: 1px solid rgba(59,130,246,0.3); padding-bottom: 8px; margin-bottom: 16px;">🔥 Latest Opportunities For You</h3>
            {jobs_html}
        </div>
        """

    html = f"""
    <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; 
         background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); color: #f8fafc; 
         border-radius: 16px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #3b82f6, #2dd4bf); padding: 35px 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 24px; color: white;">👋 Welcome Back, {user_data['username']}!</h1>
        </div>
        <div style="padding: 30px;">
            <p style="font-size: 16px; line-height: 1.8; color: #cbd5e1;">
                You've successfully signed into <strong style="color: #2dd4bf;">Uplift 360</strong>.
            </p>
            <p style="font-size: 15px; color: #94a3b8; line-height: 1.8;">
                Continue exploring job opportunities, apply to government schemes, and upload your resume
                to get AI-powered career recommendations.
            </p>
            
            {jobs_section}

            <div style="text-align: center; margin: 25px 0;">
                <a href="http://localhost:5173/jobs" style="background: linear-gradient(135deg, #3b82f6, #2dd4bf); 
                   color: white; padding: 12px 28px; border-radius: 10px; text-decoration: none; 
                   font-weight: 600; font-size: 15px; display: inline-block;">
                    View Latest Jobs →
                </a>
            </div>
            <p style="color: #64748b; font-size: 13px; text-align: center; margin-top: 30px;">
                © 2026 Uplift 360. Empowering Careers & Citizens.
            </p>
        </div>
    </div>
    """
    _send_email(user_data["email"], f"👋 Welcome back to Uplift 360, {user_data['username']}!", html)

def send_resume_analysis_email(user_data: dict, analysis: dict, matching_jobs: list):
    """Send resume analysis results with matching jobs via email."""
    _safe_print(f"[EMAIL] Preparing resume analysis email for {user_data.get('email', 'unknown')}")
    _safe_print(f"[EMAIL] Analysis score: {analysis.get('score', 0)}, matching_jobs count: {len(matching_jobs)}")
    
    try:
        # Build matching jobs HTML
        jobs_html = ""
        for job in matching_jobs[:5]:
            jobs_html += f"""
            <div style="background: rgba(255,255,255,0.05); border: 1px solid rgba(99,102,241,0.2); 
                 border-radius: 12px; padding: 16px; margin-bottom: 12px;">
                <h3 style="margin: 0 0 4px; color: #818cf8; font-size: 16px;">{job.get('title', 'N/A')}</h3>
                <p style="margin: 0; color: #94a3b8; font-size: 14px;">
                    {job.get('company_name', 'N/A')} | {job.get('location', 'N/A')} | {job.get('salary', 'Competitive')}
                </p>
                <div style="margin-top: 8px;">
                    <a href="{job.get('gov_link', 'http://localhost:5173/jobs')}" style="color: #6366f1; font-size: 13px; text-decoration: none; font-weight: 600;">View Details</a>
                </div>
            </div>
            """
        
        if not jobs_html:
            jobs_html = '<p style="color: #94a3b8;">No strongly matching jobs found. Keep building your skills!</p>'
        
        # Build skills HTML
        matched_skills = ", ".join(analysis.get("matched_skills", [])[:8]) or "None detected"
        missing_skills = ", ".join(analysis.get("missing_skills", [])[:6]) or "None - great job!"
        score = analysis.get("score", 0)
        
        score_color = "#ef4444" if score < 40 else "#f59e0b" if score < 70 else "#10b981"
        
        html = f"""
        <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; 
             background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); color: #f8fafc; 
             border-radius: 16px; overflow: hidden;">
            <div style="background: linear-gradient(135deg, #6366f1, #a855f7); padding: 35px 30px; text-align: center;">
                <h1 style="margin: 0; font-size: 24px; color: white;">Resume Analysis Results</h1>
                <p style="margin: 8px 0 0; color: rgba(255,255,255,0.8); font-size: 14px;">Your AI-powered career insights</p>
            </div>
            <div style="padding: 30px;">
                <div style="text-align: center; margin-bottom: 25px;">
                    <div style="font-size: 48px; font-weight: 800; color: {score_color};">{score}%</div>
                    <div style="color: #94a3b8; font-size: 14px;">Resume Match Score</div>
                </div>
                
                <div style="background: rgba(16,185,129,0.08); border: 1px solid rgba(16,185,129,0.2);
                     border-radius: 12px; padding: 16px; margin-bottom: 16px;">
                    <h3 style="margin: 0 0 8px; color: #10b981; font-size: 15px;">Matched Skills</h3>
                    <p style="margin: 0; color: #cbd5e1; font-size: 14px;">{matched_skills}</p>
                </div>
                
                <div style="background: rgba(245,158,11,0.08); border: 1px solid rgba(245,158,11,0.2);
                     border-radius: 12px; padding: 16px; margin-bottom: 16px;">
                    <h3 style="margin: 0 0 8px; color: #f59e0b; font-size: 15px;">Skills to Learn</h3>
                    <p style="margin: 0; color: #cbd5e1; font-size: 14px;">{missing_skills}</p>
                </div>
                
                <h3 style="color: #818cf8; font-size: 16px; margin: 25px 0 12px;">Top Matching Jobs For You</h3>
                {jobs_html}
                
                <div style="background: rgba(99,102,241,0.08); border: 1px solid rgba(99,102,241,0.2);
                     border-radius: 12px; padding: 16px; margin-top: 20px;">
                    <h3 style="margin: 0 0 8px; color: #818cf8; font-size: 15px;">Career Path</h3>
                    <p style="margin: 0; color: #cbd5e1; font-size: 14px;">{analysis.get('career_path', 'Keep learning and applying!')}</p>
                </div>
                
                <div style="text-align: center; margin: 30px 0 10px;">
                    <a href="http://localhost:5173/jobs" style="background: linear-gradient(135deg, #6366f1, #a855f7);
                       color: white; padding: 12px 28px; border-radius: 10px; text-decoration: none;
                       font-weight: 600; font-size: 15px; display: inline-block;">
                        Browse All Jobs
                    </a>
                </div>
                <p style="color: #64748b; font-size: 13px; text-align: center; margin-top: 25px;">
                    2026 Uplift 360. Empowering Careers and Citizens.
                </p>
            </div>
        </div>
        """
        result = _send_email(user_data["email"], f"Your Resume Analysis Results - Score: {score}%", html)
        if result:
            _safe_print(f"[EMAIL] Resume analysis email sent successfully to {user_data['email']}")
        else:
            _safe_print(f"[EMAIL] Resume analysis email FAILED for {user_data['email']}")
    except Exception as e:
        _safe_print(f"[EMAIL CRITICAL] Exception in send_resume_analysis_email: {str(e)}")
        import traceback
        traceback.print_exc()

def send_job_list_email(user_data: dict, jobs: list):
    """Send a list of jobs to the user."""
    jobs_html = ""
    for job in jobs[:15]:
        jobs_html += f"""
        <div style="background: rgba(255,255,255,0.05); border: 1px solid rgba(99,102,241,0.2); 
             border-radius: 12px; padding: 16px; margin-bottom: 12px;">
            <h3 style="margin: 0 0 4px; color: #818cf8; font-size: 16px;">{job.get('title', 'N/A')}</h3>
            <p style="margin: 0 0 8px; color: #f8fafc; font-size: 15px;">🏢 {job.get('company_name', 'N/A')}</p>
            <p style="margin: 0; color: #94a3b8; font-size: 14px;">
                📍 {job.get('location', 'N/A')} · 💰 {job.get('salary', 'Competitive')}
            </p>
            <div style="margin-top: 10px;">
                <a href="{job.get('gov_link', 'http://localhost:5173/jobs')}" style="color: #6366f1; font-size: 13px; text-decoration: none; font-weight: 600;">
                    View Details →
                </a>
            </div>
        </div>
        """
    
    html = f"""
    <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; 
         background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); color: #f8fafc; 
         border-radius: 16px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #6366f1, #a855f7); padding: 35px 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 24px; color: white;">🎯 Your Personalized Job List</h1>
            <p style="margin: 8px 0 0; color: rgba(255,255,255,0.8); font-size: 14px;">Handpicked opportunities for you</p>
        </div>
        <div style="padding: 30px;">
            <p style="font-size: 16px; line-height: 1.8; color: #cbd5e1;">
                Hi <strong style="color: #818cf8;">{user_data['username']}</strong>,
            </p>
            <p style="font-size: 16px; line-height: 1.8; color: #cbd5e1;">
                As requested, here are the latest job opportunities matching your interests:
            </p>
            
            <div style="margin: 25px 0;">
                {jobs_html}
            </div>
            
            <div style="text-align: center; margin: 30px 0 10px;">
                <a href="http://localhost:5173/jobs" style="background: linear-gradient(135deg, #6366f1, #a855f7);
                   color: white; padding: 12px 28px; border-radius: 10px; text-decoration: none;
                   font-weight: 600; font-size: 15px; display: inline-block;">
                    Explore All 100+ Jobs →
                </a>
            </div>
            <p style="color: #64748b; font-size: 13px; text-align: center; margin-top: 25px;">
                © 2026 Uplift 360. Empowering Careers & Citizens.
            </p>
        </div>
    </div>
    """
    _send_email(user_data["email"], "🎯 Latest Job Opportunities from Uplift 360", html)
