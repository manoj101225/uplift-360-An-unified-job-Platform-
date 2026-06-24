import os
import re
from typing import Set, List, Dict
from pypdf import PdfReader

KNOWN_SKILLS = {
    # Programming Languages
    "python", "java", "javascript", "typescript", "c", "c++", "c#", "go", "rust",
    "kotlin", "swift", "php", "ruby", "scala", "r", "matlab", "dart", "perl",
    "sql", "bash", "shell", "powershell", "lua", "haskell",
    # Frontend
    "react", "angular", "vue", "html", "css", "sass", "less", "webpack", "vite",
    "nextjs", "next.js", "gatsby", "redux", "jquery", "svelte",
    "tailwind", "tailwindcss", "bootstrap", "material ui",
    # Backend
    "django", "flask", "fastapi", "nodejs", "node.js", "express", "expressjs",
    "spring", "spring boot", "rails", "laravel", "asp.net", "nestjs",
    # APIs
    "graphql", "rest", "restful", "api", "grpc", "websocket",
    # Databases
    "mysql", "postgresql", "postgres", "mongodb", "redis", "elasticsearch",
    "sqlite", "oracle", "cassandra", "dynamodb", "firebase", "supabase",
    # Cloud & DevOps
    "aws", "azure", "gcp", "google cloud", "docker", "kubernetes", "k8s",
    "terraform", "ansible", "jenkins", "ci/cd", "cicd", "github actions",
    "git", "github", "gitlab", "linux", "unix", "nginx",
    "heroku", "vercel", "netlify",
    # Data Science & AI/ML
    "machine learning", "deep learning", "artificial intelligence", "ai", "ml",
    "tensorflow", "pytorch", "keras", "pandas", "numpy", "scipy",
    "scikit-learn", "nlp", "natural language processing",
    "opencv", "computer vision", "data science", "data engineering",
    "tableau", "powerbi", "power bi", "spark", "hadoop",
    "data analysis", "data analytics", "data visualization",
    "big data", "etl", "airflow", "kafka", "snowflake",
    # Mobile
    "react native", "flutter", "android", "ios", "xamarin",
    # Methodologies
    "agile", "scrum", "kanban", "jira",
    "leadership", "communication", "teamwork", "problem solving",
    "management", "project management", "product management",
    # Business & Finance
    "accounting", "auditing", "tally", "excel", "ms excel",
    "gst", "taxation", "banking", "finance", "financial analysis",
    "sap", "erp",
    # Engineering
    "autocad", "revit", "staad", "solidworks", "catia", "ansys",
    # Healthcare
    "nursing", "pharmacology", "healthcare",
    # Marketing
    "seo", "sem", "google ads", "social media", "content marketing",
    "digital marketing", "email marketing", "crm", "salesforce",
    "google analytics",
    # Cybersecurity
    "cybersecurity", "penetration testing", "ethical hacking",
    "firewall", "encryption", "oauth", "jwt",
    # Testing
    "selenium", "cypress", "jest", "mocha", "junit", "pytest", "postman",
    "unit testing", "integration testing", "qa", "quality assurance",
    # Misc
    "blockchain", "web3", "microservices", "serverless",
    "figma", "sketch", "adobe xd", "photoshop",
    "ux", "ui", "ux design", "ui design",
    "wordpress", "shopify",
}

DISPLAY_MAP = {
    "python": "Python", "javascript": "JavaScript", "typescript": "TypeScript",
    "react": "React.js", "nodejs": "Node.js", "node.js": "Node.js",
    "nextjs": "Next.js", "next.js": "Next.js",
    "vue": "Vue.js", "angular": "Angular",
    "aws": "AWS", "gcp": "GCP", "sql": "SQL", "css": "CSS", "html": "HTML",
    "mongodb": "MongoDB", "postgresql": "PostgreSQL", "mysql": "MySQL",
    "graphql": "GraphQL", "rest": "REST", "api": "API",
    "docker": "Docker", "kubernetes": "Kubernetes", "k8s": "K8s",
    "git": "Git", "github": "GitHub", "gitlab": "GitLab",
    "ci/cd": "CI/CD", "cicd": "CI/CD",
    "ai": "AI", "ml": "ML", "nlp": "NLP",
    "seo": "SEO", "sem": "SEM", "crm": "CRM",
    "excel": "Excel", "gst": "GST",
    "jwt": "JWT", "oauth": "OAuth",
    "qa": "QA", "ux": "UX", "ui": "UI",
}

# Career path suggestions based on detected skill domains
CAREER_PATHS = {
    "web_fullstack": {
        "skills": {"react", "angular", "vue", "nodejs", "node.js", "express", "html", "css", "javascript", "typescript", "nextjs", "next.js", "mongodb", "postgresql"},
        "title": "Full Stack Web Developer",
        "path": "You're well-suited for Full Stack Development. Next steps: master system design, learn cloud deployment (AWS/GCP), and explore microservices architecture. Consider roles like Senior Full Stack Developer or Technical Lead."
    },
    "data_science": {
        "skills": {"python", "r", "machine learning", "deep learning", "tensorflow", "pytorch", "pandas", "numpy", "data analysis", "data science", "tableau", "sql"},
        "title": "Data Scientist / ML Engineer",
        "path": "Your skills align with Data Science & ML. Deepen expertise in MLOps, experiment with LLMs and generative AI, and learn cloud ML services (AWS SageMaker, GCP Vertex AI). Target roles: ML Engineer, Data Scientist, AI Researcher."
    },
    "devops": {
        "skills": {"docker", "kubernetes", "aws", "azure", "gcp", "terraform", "jenkins", "ci/cd", "linux", "ansible", "git"},
        "title": "DevOps / Cloud Engineer",
        "path": "You're on the DevOps/Cloud track. Focus on infrastructure as code, monitoring (Prometheus, Grafana), and multi-cloud strategies. Target: Cloud Architect, SRE, Platform Engineer."
    },
    "mobile": {
        "skills": {"react native", "flutter", "android", "ios", "kotlin", "swift", "dart"},
        "title": "Mobile App Developer",
        "path": "Strong mobile development foundation. Learn app performance optimization, push notifications, and app store deployment. Target: Senior Mobile Developer, Mobile Architect."
    },
    "cybersecurity": {
        "skills": {"cybersecurity", "penetration testing", "ethical hacking", "firewall", "encryption", "linux"},
        "title": "Cybersecurity Analyst",
        "path": "You have cybersecurity skills. Get certified (CEH, CompTIA Security+, OSCP), learn SIEM tools, and practice on CTF platforms. Target: Security Engineer, Penetration Tester, SOC Analyst."
    },
    "finance": {
        "skills": {"accounting", "auditing", "tally", "excel", "gst", "taxation", "banking", "finance", "financial analysis", "sap"},
        "title": "Finance & Accounting Professional",
        "path": "Your profile suits Finance/Accounting. Pursue CA/CFA/CMA certifications, learn financial modeling, and master ERP systems. Target: Financial Analyst, CA, Tax Consultant."
    },
    "marketing": {
        "skills": {"seo", "sem", "google ads", "social media", "content marketing", "digital marketing", "crm", "google analytics"},
        "title": "Digital Marketing Specialist",
        "path": "Strong digital marketing foundation. Learn marketing automation, A/B testing, and analytics. Get Google/HubSpot certified. Target: Marketing Manager, Growth Hacker, SEO Specialist."
    },
}

def extract_text_from_pdf(file_path: str) -> str:
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"File not found: {file_path}")
    
    text = ""
    try:
        reader = PdfReader(file_path)
        for page in reader.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
    except Exception as e:
        print(f"Error parsing PDF: {e}")
    
    print(f"Extracted {len(text)} characters from PDF")
    return text

def extract_tokens(text: str) -> Set[str]:
    if not text:
        return set()
    text_lower = text.lower()
    found = set()
    
    # Check multi-word skills first
    for skill in KNOWN_SKILLS:
        if ' ' in skill and skill in text_lower:
            found.add(skill)
    
    # Single-word token matching
    tokens = re.findall(r"\b[a-z][a-z0-9+#._/-]{1,}\b", text_lower)
    for token in tokens:
        if token in KNOWN_SKILLS:
            found.add(token)
    
    # Special single-char skills
    if re.search(r'\bc\b.*(?:programming|language|\+\+|#)', text_lower):
        found.add("c")
    if re.search(r'\br\b.*(?:programming|language|studio)', text_lower):
        found.add("r")
    
    return found

def format_skill(skill: str) -> str:
    return DISPLAY_MAP.get(skill.lower(), skill.replace("_", " ").title())

def suggest_career_path(resume_skills: Set[str]) -> dict:
    best_match = None
    best_score = 0
    
    for key, career in CAREER_PATHS.items():
        overlap = len(resume_skills.intersection(career["skills"]))
        if overlap > best_score:
            best_score = overlap
            best_match = career
    
    if best_match and best_score >= 2:
        return {
            "title": best_match["title"],
            "description": best_match["path"],
            "match_strength": min(best_score * 15, 100)
        }
    
    return {
        "title": "Generalist / Entry Level",
        "description": "Build foundational skills in your area of interest. Consider picking a specialization: Web Dev, Data Science, DevOps, or Mobile Development. Start with free courses on platforms like freeCodeCamp, Coursera, or Khan Academy.",
        "match_strength": 20
    }

def analyze_resume(resume_text: str, job_description: str) -> Dict:
    resume_skills = extract_tokens(resume_text)
    job_skills = extract_tokens(job_description)
    
    print(f"Resume skills: [{', '.join(sorted(resume_skills))}]")
    print(f"Job skills: [{', '.join(sorted(job_skills))}]")
    
    matched = resume_skills.intersection(job_skills)
    missing = job_skills.difference(resume_skills)
    
    score = 0
    if job_skills:
        score = round((len(matched) / len(job_skills)) * 100)
    else:
        score = 50 if resume_skills else 0
    
    # Bonus for extra skills
    if resume_skills and score > 0:
        bonus = min(len(resume_skills - job_skills) * 2, 15)
        score = min(score + bonus, 100)
    
    suggestions = []
    for skill in sorted(missing)[:6]:
        suggestions.append({
            "skill": format_skill(skill),
            "message": f"Add '{format_skill(skill)}' to your skillset — it's explicitly required for this role.",
            "resource_url": f"https://www.google.com/search?q=learn+{skill.replace(' ', '+')}",
            "resource_label": f"Learn {format_skill(skill)} →"
        })
    
    career = suggest_career_path(resume_skills)
    
    return {
        "score": min(score, 100),
        "matched_skills": sorted([format_skill(s) for s in matched]),
        "missing_skills": sorted([format_skill(s) for s in missing]),
        "resume_skills_found": sorted([format_skill(s) for s in resume_skills]),
        "suggestions": suggestions,
        "career_path": career["description"],
        "career_title": career["title"],
        "career_match_strength": career["match_strength"],
        "learning_path": f"Focus on mastering: {', '.join([format_skill(s) for s in sorted(missing)[:3]])}." if missing else "Excellent match! Your resume covers all key skills."
    }
