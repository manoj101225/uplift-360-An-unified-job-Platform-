from sqlalchemy.orm import Session
import json
import random
from models import User, Job, Scheme, UserProfile
from security import get_password_hash

# ── DIVERSE JOB DATA ──────────────────────────────────────────────────────
job_data = [
    # Software / IT
    {"title": "Software Development Engineer", "category": "IT", "industry": "Technology",
     "desc": "Skills: Python, Java, JavaScript, data structures, algorithms, system design, REST API, SQL, Git, Docker, AWS, agile."},
    {"title": "Full Stack Developer", "category": "IT", "industry": "Technology",
     "desc": "Skills: React, Node.js, JavaScript, TypeScript, HTML, CSS, MongoDB, PostgreSQL, REST API, GraphQL, Docker, Git, CI/CD."},
    {"title": "Data Scientist", "category": "IT", "industry": "Technology",
     "desc": "Skills: Python, R, machine learning, deep learning, TensorFlow, PyTorch, pandas, NumPy, SQL, Tableau, NLP, data analysis."},
    {"title": "Data Analyst", "category": "IT", "industry": "Technology",
     "desc": "Skills: SQL, Python, Excel, data analysis, data visualization, Tableau, Power BI, statistics, ETL, reporting."},
    {"title": "DevOps Engineer", "category": "IT", "industry": "Technology",
     "desc": "Skills: Docker, Kubernetes, AWS, Azure, Terraform, Jenkins, CI/CD, Linux, Bash, Git, Ansible, monitoring."},
    {"title": "Mobile App Developer", "category": "IT", "industry": "Technology",
     "desc": "Skills: React Native, Flutter, Android, iOS, Kotlin, Swift, JavaScript, REST API, Firebase, mobile UI/UX."},
    {"title": "Cyber Security Analyst", "category": "IT", "industry": "Technology",
     "desc": "Skills: Cybersecurity, penetration testing, ethical hacking, SIEM, firewall, encryption, network security, Linux, Python."},
    {"title": "QA Automation Engineer", "category": "IT", "industry": "Technology",
     "desc": "Skills: Selenium, Cypress, Jest, Python, JavaScript, unit testing, integration testing, CI/CD, Postman, QA."},
    {"title": "Cloud Solutions Architect", "category": "IT", "industry": "Technology",
     "desc": "Skills: AWS, Azure, GCP, Docker, Kubernetes, Terraform, serverless, microservices, system design, networking."},
    {"title": "UI/UX Designer", "category": "IT", "industry": "Design",
     "desc": "Skills: Figma, Adobe XD, Sketch, Photoshop, user research, wireframing, prototyping, HTML, CSS, UX design."},

    # Banking & Finance
    {"title": "Bank Probationary Officer (PO)", "category": "Banking", "industry": "Finance",
     "desc": "IBPS PO recruitment. Skills: banking, finance, accounting, economics, quantitative aptitude, reasoning, English, computer awareness."},
    {"title": "Bank Clerk", "category": "Banking", "industry": "Finance",
     "desc": "Bank Clerk position. Skills: banking operations, accounting, tally, customer service, data entry, Excel, communication."},
    {"title": "Financial Analyst", "category": "Finance", "industry": "Finance",
     "desc": "Skills: financial analysis, Excel, accounting, auditing, financial modeling, valuation, SQL, Bloomberg, SAP, CFA."},
    {"title": "Chartered Accountant", "category": "Finance", "industry": "Finance",
     "desc": "CA position. Skills: accounting, auditing, taxation, GST, income tax, tally, Excel, financial reporting, compliance, IFRS."},
    {"title": "Tax Consultant", "category": "Finance", "industry": "Finance",
     "desc": "Skills: taxation, GST, income tax, TDS, accounting, tally, Excel, financial advisory, compliance, auditing."},

    # Government Jobs
    {"title": "UPSC Civil Services (IAS/IPS)", "category": "Government", "industry": "Administration",
     "desc": "Government administrative position. Skills: public administration, Indian polity, economics, geography, history, ethics, essay writing."},
    {"title": "SSC CGL - Tax Assistant", "category": "Government", "industry": "Administration",
     "desc": "Staff Selection Commission post. Skills: quantitative aptitude, reasoning, English, general awareness, data entry, computer proficiency."},
    {"title": "Railway Recruitment (RRB NTPC)", "category": "Government", "industry": "Railways",
     "desc": "Indian Railways position. Skills: general awareness, mathematics, reasoning, computer proficiency, current affairs."},
    {"title": "State Police Constable", "category": "Government", "industry": "Law Enforcement",
     "desc": "Police department recruitment. Skills: physical fitness, general knowledge, reasoning, Hindi/English, law enforcement, discipline."},
    {"title": "Defence (Army/Navy/Air Force)", "category": "Government", "industry": "Defence",
     "desc": "Armed forces recruitment. Skills: physical fitness, leadership, discipline, NDA exam, CDS exam, SSB interview, teamwork."},

    # Delivery / Logistics
    {"title": "Delivery Executive", "category": "Logistics", "industry": "E-commerce",
     "desc": "Last-mile delivery partner. Requirements: valid driving license, smartphone, navigation, customer service, physical stamina."},
    {"title": "Warehouse Associate", "category": "Logistics", "industry": "E-commerce",
     "desc": "Warehouse operations. Skills: inventory management, packaging, order processing, physical stamina, attention to detail."},
    {"title": "Supply Chain Coordinator", "category": "Logistics", "industry": "E-commerce",
     "desc": "Skills: supply chain management, inventory, procurement, logistics, Excel, SAP, ERP, vendor management, data analysis."},

    # Teaching / Education
    {"title": "Primary School Teacher (TET)", "category": "Education", "industry": "Education",
     "desc": "Government school teacher. Skills: teaching, pedagogy, child psychology, classroom management, lesson planning."},
    {"title": "College Lecturer", "category": "Education", "industry": "Education",
     "desc": "University/College faculty. Skills: teaching, research, subject expertise, NET/SET exam, publication, curriculum development."},
    {"title": "Online Tutor", "category": "Education", "industry": "EdTech",
     "desc": "Online tutoring position. Skills: teaching, communication, subject expertise, online tools, video presentation."},

    # Healthcare
    {"title": "Staff Nurse", "category": "Healthcare", "industry": "Healthcare",
     "desc": "Hospital nursing. Skills: nursing, patient care, clinical skills, BLS/ACLS, medication administration, healthcare, empathy."},
    {"title": "Pharmacist", "category": "Healthcare", "industry": "Healthcare",
     "desc": "Pharmacy position. Skills: pharmacology, drug dispensing, prescription verification, pharmaceutical knowledge, patient counseling."},
    {"title": "Hospital Administrator", "category": "Healthcare", "industry": "Healthcare",
     "desc": "Hospital management. Skills: healthcare management, administration, budgeting, Excel, HR, patient relations, leadership."},

    # Sales & Marketing
    {"title": "Digital Marketing Executive", "category": "Marketing", "industry": "Marketing",
     "desc": "Skills: SEO, SEM, Google Ads, Facebook Ads, social media, content marketing, email marketing, Google Analytics, CRM."},
    {"title": "Sales Executive", "category": "Sales", "industry": "Various",
     "desc": "Sales position. Skills: sales, negotiation, CRM, Salesforce, communication, lead generation, cold calling, presentation."},
    {"title": "Content Writer", "category": "Marketing", "industry": "Media",
     "desc": "Content creation role. Skills: writing, SEO, content strategy, WordPress, blogging, copywriting, editing, research, social media."},

    # Engineering (Non-IT)
    {"title": "Civil Engineer", "category": "Engineering", "industry": "Construction",
     "desc": "Skills: AutoCAD, Revit, STAAD, structural analysis, construction management, surveying, concrete design, project management."},
    {"title": "Mechanical Engineer", "category": "Engineering", "industry": "Manufacturing",
     "desc": "Skills: SolidWorks, AutoCAD, CATIA, ANSYS, manufacturing, quality control, thermodynamics, material science, project management."},
    {"title": "Electrical Engineer", "category": "Engineering", "industry": "Power",
     "desc": "Skills: electrical design, AutoCAD, PLC, SCADA, power systems, circuit design, maintenance, safety protocols."},

    # Legal
    {"title": "Legal Advisor", "category": "Legal", "industry": "Legal",
     "desc": "Legal advisory role. Skills: law, legal research, contract drafting, litigation, compliance, corporate law, communication."},

    # Agriculture
    {"title": "Agriculture Officer", "category": "Agriculture", "industry": "Government",
     "desc": "Government agriculture post. Skills: agronomy, horticulture, soil science, crop management, pest control, irrigation."},

    # Hospitality
    {"title": "Hotel Front Desk Executive", "category": "Hospitality", "industry": "Hospitality",
     "desc": "Hotel reception. Skills: hospitality, customer service, communication, reservation systems, MS Office, front office operations."},
    {"title": "Restaurant Manager", "category": "Hospitality", "industry": "Food & Beverage",
     "desc": "Restaurant management. Skills: food service management, customer service, inventory, team management, hygiene standards."},
]

# ── REAL VERIFIED INTERNSHIP DATA ─────────────────────────────────────────
internship_data = [
    {"title": "Software Engineering Intern", "company": "Google India", "location": "Bangalore, Karnataka",
     "desc": "Work on core Google products. Skills: DSA, Python/C++/Java, problem solving. Stipend: Rs.80,000-1,00,000/month.", "salary": "Rs.80K-1L/month",
     "link": "https://careers.google.com/jobs/results/?location=India&q=intern", "category": "IT", "industry": "Technology"},
    {"title": "SDE Intern", "company": "Amazon", "location": "Hyderabad, Telangana",
     "desc": "Build scalable distributed systems at Amazon. Skills: DSA, OOP, Java/C++, system design basics. 6-month internship.", "salary": "Rs.80,000/month",
     "link": "https://www.amazon.jobs/en/locations/india", "category": "IT", "industry": "Technology"},
    {"title": "Software Engineering Intern", "company": "Microsoft", "location": "Noida, Uttar Pradesh",
     "desc": "Contribute to Azure, Office 365 or Windows teams. Skills: C#, Python, algorithms, cloud computing.", "salary": "Rs.75,000/month",
     "link": "https://careers.microsoft.com/students/", "category": "IT", "industry": "Technology"},
    {"title": "Data Science Intern", "company": "Flipkart", "location": "Bangalore, Karnataka",
     "desc": "Work on ML models for recommendations, search ranking. Skills: Python, ML, statistics, SQL.", "salary": "Rs.60,000/month",
     "link": "https://www.flipkartcareers.com/", "category": "IT", "industry": "Technology"},
    {"title": "Product Design Intern", "company": "Swiggy", "location": "Bangalore, Karnataka",
     "desc": "Design user experiences for food delivery app. Skills: Figma, user research, prototyping, UI/UX.", "salary": "Rs.40,000/month",
     "link": "https://careers.swiggy.com/", "category": "IT", "industry": "Technology"},
    {"title": "Backend Engineering Intern", "company": "Razorpay", "location": "Bangalore, Karnataka",
     "desc": "Build payment infrastructure at scale. Skills: Go/Python/Ruby, REST APIs, databases, microservices.", "salary": "Rs.50,000/month",
     "link": "https://razorpay.com/careers/", "category": "IT", "industry": "FinTech"},
    {"title": "Frontend Developer Intern", "company": "PhonePe", "location": "Pune, Maharashtra",
     "desc": "Build React-based fintech interfaces. Skills: React, JavaScript, TypeScript, HTML/CSS.", "salary": "Rs.40,000/month",
     "link": "https://www.phonepe.com/careers/", "category": "IT", "industry": "FinTech"},
    {"title": "Machine Learning Intern", "company": "TCS Research", "location": "Pune, Maharashtra",
     "desc": "Research in NLP, computer vision, deep learning. Skills: Python, TensorFlow/PyTorch, research papers.", "salary": "Rs.35,000/month",
     "link": "https://www.tcs.com/careers/india", "category": "IT", "industry": "Technology"},
    {"title": "Cloud Engineering Intern", "company": "IBM India", "location": "Bangalore, Karnataka",
     "desc": "Work on IBM Cloud and Watson AI services. Skills: AWS/Azure/GCP, Docker, Kubernetes, Python.", "salary": "Rs.40,000/month",
     "link": "https://www.ibm.com/in-en/employment/", "category": "IT", "industry": "Technology"},
    {"title": "Cybersecurity Intern", "company": "Infosys", "location": "Mysore, Karnataka",
     "desc": "Security operations, vulnerability assessment, SIEM monitoring. Skills: networking, Linux, security tools.", "salary": "Rs.25,000/month",
     "link": "https://www.infosys.com/careers/", "category": "IT", "industry": "Technology"},
    {"title": "Marketing Intern", "company": "Zomato", "location": "Gurgaon, Haryana",
     "desc": "Social media campaigns, content strategy, market research. Skills: digital marketing, analytics, creativity.", "salary": "Rs.20,000/month",
     "link": "https://www.zomato.com/careers", "category": "Marketing", "industry": "Food Tech"},
    {"title": "Finance Intern", "company": "Deloitte", "location": "Mumbai, Maharashtra",
     "desc": "Financial analysis, audit support, client engagement. Skills: accounting, Excel, financial modeling.", "salary": "Rs.35,000/month",
     "link": "https://www2.deloitte.com/in/en/careers.html", "category": "Finance", "industry": "Consulting"},
    {"title": "Content Writing Intern", "company": "BYJU'S", "location": "Remote",
     "desc": "Create educational content for K-12 students. Skills: writing, research, subject knowledge, SEO.", "salary": "Rs.15,000/month",
     "link": "https://byjus.com/careers/", "category": "Education", "industry": "EdTech"},
    {"title": "HR Intern", "company": "Wipro", "location": "Bangalore, Karnataka",
     "desc": "Recruitment support, employee engagement, HR analytics. Skills: communication, Excel, HR processes.", "salary": "Rs.20,000/month",
     "link": "https://careers.wipro.com/", "category": "IT", "industry": "Technology"},
    {"title": "Civil Engineering Intern", "company": "L&T", "location": "Mumbai, Maharashtra",
     "desc": "Site supervision, AutoCAD drawings, project planning. Skills: AutoCAD, STAAD, structural analysis.", "salary": "Rs.20,000/month",
     "link": "https://www.larsentoubro.com/careers/", "category": "Engineering", "industry": "Construction"},
    {"title": "UI/UX Design Intern", "company": "Zomato", "location": "Gurgaon, Haryana",
     "desc": "Design next-gen food delivery experiences. Skills: Figma, Adobe Creative Suite, user empathy.", "salary": "Rs.30,000/month",
     "link": "https://www.zomato.com/careers", "category": "IT", "industry": "Design"},
    {"title": "Summer Analyst", "company": "Goldman Sachs", "location": "Bangalore, Karnataka",
     "desc": "Finance and technology intersection. Skills: Python, SQL, finance, quantitative analysis.", "salary": "Rs.1,00,000/month",
     "link": "https://www.goldmansachs.com/careers/", "category": "Finance", "industry": "Banking"},
    {"title": "Operations Intern", "company": "Uber India", "location": "Hyderabad, Telangana",
     "desc": "Optimize city operations and driver partner experiences. Skills: Data analysis, Excel, problem solving.", "salary": "Rs.45,000/month",
     "link": "https://www.uber.com/in/en/careers/", "category": "Logistics", "industry": "Technology"},
    {"title": "AI Research Intern", "company": "NVIDIA", "location": "Pune, Maharashtra",
     "desc": "Push the boundaries of AI with NVIDIA research teams. Skills: CUDA, PyTorch, Deep Learning.", "salary": "Rs.90,000/month",
     "link": "https://www.nvidia.com/en-in/about-nvidia/careers/", "category": "IT", "industry": "Hardware/AI"},

]

companies = {
    "IT": ["Google India", "Microsoft", "Amazon", "TCS", "Infosys", "Wipro", "HCL", "IBM India", "Cognizant", "Accenture", "Flipkart", "Paytm"],
    "Banking": ["State Bank of India (SBI)", "Punjab National Bank", "Bank of Baroda", "HDFC Bank", "ICICI Bank", "Axis Bank", "Canara Bank"],
    "Finance": ["Deloitte", "Ernst & Young", "PwC India", "KPMG", "HDFC Ltd", "Bajaj Finance", "ICICI Prudential"],
    "Government": ["UPSC", "SSC", "State Public Service Commission", "Central Government", "State Government"],
    "Logistics": ["Amazon Logistics", "Flipkart", "Swiggy", "Zomato", "Delhivery", "BlueDart", "Ecom Express"],
    "Education": ["Kendriya Vidyalaya", "BYJU'S", "Unacademy", "Vedantu", "Delhi University", "State Education Dept"],
    "Healthcare": ["AIIMS", "Apollo Hospitals", "Fortis Healthcare", "Max Healthcare", "Medanta", "Government Hospital"],
    "Marketing": ["Dentsu", "Ogilvy India", "WPP", "PhonePe", "Razorpay", "Freshworks"],
    "Sales": ["HDFC Life", "Reliance Retail", "Tata Motors", "Maruti Suzuki", "Asian Paints"],
    "Agriculture": ["ICAR", "State Agriculture Dept", "Mahindra Agri", "UPL Ltd", "Bayer CropScience"],
    "Hospitality": ["Taj Hotels", "ITC Hotels", "OYO Rooms", "Marriott India", "Zomato", "Swiggy"],
    "Engineering": ["L&T", "Tata Steel", "BHEL", "NTPC", "Adani Group", "Reliance Industries"],
    "Legal": ["High Court", "Supreme Court", "Cyril Amarchand Mangaldas", "AZB & Partners", "Khaitan & Co"],
}

company_links = {
    "Google India": "https://careers.google.com/jobs/results/?location=India",
    "Microsoft": "https://careers.microsoft.com/",
    "Amazon": "https://www.amazon.jobs/en/locations/india",
    "TCS": "https://www.tcs.com/careers/india",
    "Infosys": "https://www.infosys.com/careers/",
    "Wipro": "https://careers.wipro.com/",
    "HCL": "https://www.hcltech.com/careers",
    "IBM India": "https://www.ibm.com/in-en/employment/",
    "Cognizant": "https://careers.cognizant.com/",
    "Flipkart": "https://www.flipkartcareers.com/",
    "Accenture": "https://www.accenture.com/in-en/careers",
    "Paytm": "https://paytm.com/careers/",
    "Zomato": "https://www.zomato.com/careers",
    "Swiggy": "https://careers.swiggy.com/",
    "State Bank of India (SBI)": "https://www.sbi.co.in/web/careers",
    "HDFC Bank": "https://www.hdfcbank.com/personal/useful-links/careers",
    "ICICI Bank": "https://www.icicicareers.com/",
    "UPSC": "https://www.upsc.gov.in/",
    "SSC": "https://ssc.nic.in/",
    "AIIMS": "https://www.aiims.edu/en/recruitment.html",
    "Apollo Hospitals": "https://www.apollohospitals.com/careers/",
    "L&T": "https://www.larsentoubro.com/careers/",
    "BYJU'S": "https://byjus.com/careers/",
    "Deloitte": "https://www2.deloitte.com/in/en/careers.html",
    "LIC": "https://www.licindia.in/",
    "Reliance Retail": "https://careers.ril.com/",
    "Taj Hotels": "https://www.tajhotels.com/en-in/careers/",
    "Delhivery": "https://www.delhivery.com/careers/",
    "Amazon Logistics": "https://www.amazon.jobs/en/locations/india",
}

locations = [
    "Bangalore, Karnataka", "Hyderabad, Telangana", "Mumbai, Maharashtra",
    "Pune, Maharashtra", "Chennai, Tamil Nadu", "Delhi (NCR)", "Remote",
    "Gurgaon, Haryana", "Noida, Uttar Pradesh", "Kolkata, West Bengal",
    "Ahmedabad, Gujarat", "Jaipur, Rajasthan", "Lucknow, Uttar Pradesh",
    "Chandigarh", "Bhopal, Madhya Pradesh", "Kochi, Kerala",
    "Thiruvananthapuram, Kerala", "Indore, Madhya Pradesh", "Pan India"
]

# ── GOVERNMENT SCHEMES DATA ──────────────────────────────────────────────
schemes_data = [
    {
        "title": "Pradhan Mantri Mudra Yojana (PMMY)",
        "description": "Loans up to ₹10 lakh for micro and small businesses. Three categories: Shishu (up to ₹50,000), Kishore (₹50,000 to ₹5 lakh), and Tarun (₹5 lakh to ₹10 lakh). No collateral required.",
        "department": "Ministry of Finance",
        "eligibility": {"min_age": 18, "category": "All", "description": "Any Indian citizen with a business plan"},
        "gov_link": "https://www.mudra.org.in/",
        "deadline": "2026-12-31"
    },
    {
        "title": "PM Kisan Samman Nidhi",
        "description": "Direct income support of ₹6,000 per year in three installments to small and marginal farmer families.",
        "department": "Ministry of Agriculture",
        "eligibility": {"category": "Farmers", "description": "Small and marginal farmers with cultivable land up to 2 hectares"},
        "gov_link": "https://pmkisan.gov.in/",
        "deadline": "2026-12-31"
    },
    {
        "title": "Startup India Seed Fund Scheme",
        "description": "Financial assistance up to ₹50 lakh for startups for proof of concept, prototype development, product trials.",
        "department": "DPIIT - Ministry of Commerce",
        "eligibility": {"description": "DPIIT recognized startups not older than 2 years"},
        "gov_link": "https://seedfund.startupindia.gov.in/",
        "deadline": "2026-12-31"
    },
    {
        "title": "National Apprenticeship Promotion Scheme (NAPS)",
        "description": "Government shares 25% of stipend (up to ₹1,500/month) with employers for apprentices.",
        "department": "Ministry of Skill Development",
        "eligibility": {"min_age": 14, "description": "ITI pass-outs, diploma holders, graduates seeking industry training"},
        "gov_link": "https://www.apprenticeshipindia.gov.in/",
        "deadline": "2026-12-31"
    },
    {
        "title": "PM Vishwakarma Yojana",
        "description": "End-to-end support for traditional artisans through skill training, toolkit incentive (₹15,000), collateral-free loans up to ₹3 lakh.",
        "department": "Ministry of MSME",
        "eligibility": {"min_age": 18, "category": "Artisans/Craftspeople"},
        "gov_link": "https://pmvishwakarma.gov.in/",
        "deadline": "2026-12-31"
    },
    {
        "title": "Atal Innovation Mission (AIM)",
        "description": "Establishment of Atal Tinkering Labs and Atal Incubation Centers. Grants up to ₹10 crore for setting up incubation centers.",
        "department": "NITI Aayog",
        "eligibility": {"description": "Schools, universities, and institutions for tinkering labs; startups for incubation"},
        "gov_link": "https://aim.gov.in/",
        "deadline": "2026-12-31"
    },
    {
        "title": "PM Awas Yojana (Urban & Rural)",
        "description": "Affordable housing for all. Subsidy on home loans: up to ₹2.67 lakh for EWS/LIG categories.",
        "department": "Ministry of Housing & Urban Affairs",
        "eligibility": {"description": "EWS/LIG/MIG families without a pucca house"},
        "gov_link": "https://pmaymis.gov.in/",
        "deadline": "2026-12-31"
    },
    {
        "title": "Digital India Internship Scheme",
        "description": "Internship opportunities in government departments under Digital India initiative. Stipend of ₹10,000/month.",
        "department": "Ministry of Electronics & IT",
        "eligibility": {"description": "Students enrolled in B.Tech/MCA/M.Tech programs", "min_age": 18},
        "gov_link": "https://www.digitalindia.gov.in/",
        "deadline": "2026-12-31"
    },
    {
        "title": "Stand Up India Scheme",
        "description": "Bank loans between ₹10 lakh and ₹1 crore for SC/ST and women entrepreneurs for greenfield enterprises.",
        "department": "Ministry of Finance",
        "eligibility": {"min_age": 18, "category": "SC/ST/Women"},
        "gov_link": "https://www.standupmitra.in/",
        "deadline": "2026-12-31"
    },
    {
        "title": "Ayushman Bharat - PM Jan Arogya Yojana",
        "description": "Health insurance cover of ₹5 lakh per family per year for secondary and tertiary care hospitalization.",
        "department": "Ministry of Health & Family Welfare",
        "eligibility": {"description": "Families identified as per SECC 2011 database"},
        "gov_link": "https://pmjay.gov.in/",
        "deadline": "2026-12-31"
    },
    {
        "title": "National Scholarship Portal (NSP)",
        "description": "Centralized portal for various scholarships. Pre-matric, post-matric, and merit-cum-means scholarships.",
        "department": "Ministry of Electronics & IT",
        "eligibility": {"description": "Students from EWS, SC/ST/OBC, minority communities, and meritorious students"},
        "gov_link": "https://scholarships.gov.in/",
        "deadline": "2026-12-31"
    },
    {
        "title": "Skill India Mission (PMKVY)",
        "description": "Free skill training and certification in 300+ job roles across 40+ sectors. Includes placement assistance.",
        "department": "Ministry of Skill Development",
        "eligibility": {"min_age": 15, "description": "Indian nationals, school/college dropouts or unemployed youth"},
        "gov_link": "https://www.pmkvyofficial.org/",
        "deadline": "2026-12-31"
    },
    {
        "title": "Agnipath Scheme (Agniveer)",
        "description": "Short-term military recruitment for Indian Armed Forces. 4-year service with attractive pay. Seva Nidhi of ₹11.71 lakh+ on completion.",
        "department": "Ministry of Defence",
        "eligibility": {"min_age": 17, "description": "Indian citizens aged 17.5 to 23 years, 10th/12th pass"},
        "gov_link": "https://www.joinindianarmy.nic.in/",
        "deadline": "2026-12-31"
    },
]

# ── MENTOR DATA ──────────────────────────────────────────────────────────
mentor_data = [
    {"name": "Ananya Sharma", "profession": "Senior SDE at Google", "email": "ananya.google@example.com",
     "bio": "Experienced backend developer with 8+ years in cloud infrastructure. I love mentoring students on system design and scalable architectures.",
     "linkedin": "https://linkedin.com/in/ananya-sharma-google", "people": 124},
    {"name": "Rahul Verma", "profession": "HR Manager at Amazon", "email": "rahul.amazon@example.com",
     "bio": "Expert in recruitment and talent acquisition. Helping candidates crack FAANG interviews with mock sessions and resume reviews.",
     "linkedin": "https://linkedin.com/in/rahul-verma-amazon", "people": 256},
    {"name": "Dr. Smitha Reddy", "profession": "Senior Scientist at ISRO", "email": "smitha.isro@example.com",
     "bio": "Working on satellite communication systems. Happy to guide aspiring engineers in aerospace and communications.",
     "linkedin": "https://linkedin.com/in/smitha-reddy-isro", "people": 89},
    {"name": "Amit Goel", "profession": "IAS Officer, Govt. of India", "email": "amit.ias@example.com",
     "bio": "Cracked UPSC in 2015. Offering guidance on preparation strategies, ethics, and public administration for civil services aspirants.",
     "linkedin": "https://linkedin.com/in/amit-goel-ias", "people": 412},
    {"name": "Priya Kapoor", "profession": "UX Lead at Flipkart", "email": "priya.flipkart@example.com",
     "bio": "Passionate about user-centric design. Mentoring junior designers on portfolio building and design thinking.",
     "linkedin": "https://linkedin.com/in/priya-kapoor-flipkart", "people": 67},
    {"name": "Vikram Singh", "profession": "Cybersecurity Expert", "email": "vikram.sec@example.com",
     "bio": "Certified Ethical Hacker helping organizations secure their infrastructure. Guiding students in network security and forensics.",
     "linkedin": "https://linkedin.com/in/vikram-singh-security", "people": 145},
    {"name": "Sneha Patil", "profession": "Data Science Lead at Zomato", "email": "sneha.zomato@example.com",
     "bio": "Building ML models for logistics and recommendations. Mentoring on Python, SQL, and predictive analytics.",
     "linkedin": "https://linkedin.com/in/sneha-patil-zomato", "people": 92},
]

def seed_mentors(db: Session, admin_id: int):
    from models import Mentor
    # Clear existing mentors
    db.query(Mentor).delete()
    db.commit()

    for m in mentor_data:
        mentor = Mentor(
            user_id=admin_id, # Linking to admin for now
            name=m["name"],
            profession=m["profession"],
            email=m["email"],
            phone=f"+91 {random.randint(7000000000, 9999999999)}",
            bio=m["bio"],
            linkedin_url=m["linkedin"],
            people_guided=m["people"]
        )
        db.add(mentor)
    db.commit()
    print(f"Seeded {len(mentor_data)} mentor profiles.")

def _get_link(company):
    # Fallback to a google search for their careers page if not explicitly listed
    return company_links.get(company, f"https://www.google.com/search?q={company.replace(' ', '+')}+careers")


def scrape_ncs_jobs(db: Session, force_refresh: bool = False):
    try:
        admin = db.query(User).filter(User.username == "system_admin").first()
        if not admin:
            admin = User(username="system_admin", email="admin@uplift360.gov", password=get_password_hash("placeholder"))
            db.add(admin)
            db.commit()
            db.refresh(admin)
            # Create profile for admin
            profile = UserProfile(user_id=admin.id, role="ADMIN")
            db.add(profile)
            db.commit()

        if force_refresh:
            db.query(Job).delete()
            db.query(Scheme).delete()
            db.commit()
            print("Cleared all jobs & schemes.")

        job_count = db.query(Job).count()
        if not force_refresh and job_count > 20:
            return

        # Seed Jobs — 2-3 copies of each template
        for j in job_data:
            copies = random.randint(2, 3)
            for _ in range(copies):
                cat = j["category"]
                company_list = companies.get(cat, companies["IT"])
                company = random.choice(company_list)
                location = random.choice(locations)
                is_govt = cat in ["Government", "Banking"] or j["industry"] == "Government"
                job_type = "GOVERNMENT" if is_govt else "PRIVATE"
                gov_link = _get_link(company)
                salary = "As per Govt. Norms" if is_govt else f"{random.randint(3, 28)}LPA"

                job = Job(
                    employer_id=admin.id,
                    title=j["title"],
                    company_name=company,
                    location=location,
                    description=j["desc"],
                    job_type=job_type,
                    salary=salary,
                    deadline="2026-12-31",
                    gov_link=gov_link,
                    category=cat,
                    industry=j["industry"],
                    eligibility_criteria=json.dumps({"min_age": 18, "degree": "10th/12th/Graduate"}),
                    is_verified=1
                )
                db.add(job)

        # Seed Internships
        for intern in internship_data:
            job = Job(
                employer_id=admin.id,
                title=intern["title"],
                company_name=intern["company"],
                location=intern["location"],
                description=intern["desc"],
                job_type="PRIVATE",
                listing_type="INTERNSHIP",
                salary=intern["salary"],
                deadline="2026-12-31",
                gov_link=intern["link"],
                category=intern["category"],
                industry=intern["industry"],
                eligibility_criteria=json.dumps({"min_age": 18, "degree": "Pursuing/Graduate"}),
                is_verified=1
            )
            db.add(job)

        # Seed Schemes
        scheme_count = db.query(Scheme).count()
        if force_refresh or scheme_count == 0:
            for s in schemes_data:
                scheme = Scheme(
                    title=s["title"],
                    description=s["description"],
                    department=s["department"],
                    eligibility_criteria=json.dumps(s["eligibility"]),
                    gov_link=s["gov_link"],
                    deadline=s["deadline"]
                )
                db.add(scheme)
            print(f"Seeded {len(schemes_data)} government schemes.")

        # Seed Mentors
        seed_mentors(db, admin.id)

        db.commit()
        final = db.query(Job).count()
        print(f"Seeded {final} diverse jobs successfully.")
    except Exception as e:
        db.rollback()
        print(f"Scraper error: {e}")
