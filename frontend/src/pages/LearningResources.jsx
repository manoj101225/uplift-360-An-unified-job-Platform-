import React, { useState, useEffect } from 'react';
import { useSearchParams, Link, NavLink } from 'react-router-dom';
import { BookOpen, ExternalLink, Code, Database, Cloud, Shield, BarChart2, Target, Award, Briefcase, CheckCircle, Lock, Play, ArrowRight, ChevronRight } from 'lucide-react';
import api from '../api/client';

// ─── Full Learning Data Map ────────────────────────────────────────────────────
const LEARNING_DB = {
    // ══════════════════════════════════════════════════════════════════════════
    //  IT / SOFTWARE
    // ══════════════════════════════════════════════════════════════════════════
    "Software Development Engineer": {
        icon: <Code size={24} />,
        color: "#0f1b2d",
        company: "Government e-Marketplace (GeM)",
        exam: null,
        tracks: [
            {
                name: "Programming Foundation",
                skills: [
                    { name: "Python", url: "https://docs.python.org/3/tutorial/", badge: "Essential" },
                    { name: "Data Structures & Algorithms", url: "https://leetcode.com/study-plan/data-structure/", badge: "Essential" },
                    { name: "System Design", url: "https://github.com/donnemartin/system-design-primer", badge: "Advanced" },
                ],
            },
            {
                name: "Web Development",
                skills: [
                    { name: "React.js", url: "https://react.dev/learn", badge: "Essential" },
                    { name: "Django / FastAPI", url: "https://docs.djangoproject.com/", badge: "Essential" },
                    { name: "REST APIs", url: "https://restfulapi.net/", badge: "Essential" },
                ],
            },
            {
                name: "DevOps & Cloud",
                skills: [
                    { name: "Docker", url: "https://docs.docker.com/get-started/", badge: "Recommended" },
                    { name: "Git & GitHub", url: "https://learngitbranching.js.org/", badge: "Essential" },
                    { name: "AWS Basics", url: "https://aws.amazon.com/training/", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["AWS Solutions Architect Associate", "Google Associate Cloud Engineer"],
        timeline: "6–12 months",
    },
    "Software Development Engineer (SDE I)": {
        icon: <Code size={24} />,
        color: "#0f1b2d",
        company: "Government e-Marketplace (GeM)",
        exam: null,
        tracks: [
            {
                name: "Programming Foundation",
                skills: [
                    { name: "Python", url: "https://docs.python.org/3/tutorial/", badge: "Essential" },
                    { name: "Data Structures & Algorithms", url: "https://leetcode.com/study-plan/data-structure/", badge: "Essential" },
                    { name: "System Design", url: "https://github.com/donnemartin/system-design-primer", badge: "Advanced" },
                ],
            },
            {
                name: "Web Development",
                skills: [
                    { name: "React.js", url: "https://react.dev/learn", badge: "Essential" },
                    { name: "Django / FastAPI", url: "https://docs.djangoproject.com/", badge: "Essential" },
                    { name: "REST APIs", url: "https://restfulapi.net/", badge: "Essential" },
                ],
            },
            {
                name: "DevOps & Cloud",
                skills: [
                    { name: "Docker", url: "https://docs.docker.com/get-started/", badge: "Recommended" },
                    { name: "Git & GitHub", url: "https://learngitbranching.js.org/", badge: "Essential" },
                    { name: "AWS Basics", url: "https://aws.amazon.com/training/", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["AWS Solutions Architect Associate", "Google Associate Cloud Engineer"],
        timeline: "6–12 months",
    },
    "Full Stack Developer": {
        icon: <Code size={24} />,
        color: "#0f1b2d",
        company: "Google India",
        exam: null,
        tracks: [
            {
                name: "Core CS (Must!)",
                skills: [
                    { name: "DSA — LeetCode 150+ problems", url: "https://leetcode.com/studyplan/leetcode-75/", badge: "Critical" },
                    { name: "System Design", url: "https://www.educative.io/courses/grokking-the-system-design-interview", badge: "Critical" },
                    { name: "OOP & Design Patterns", url: "https://refactoring.guru/design-patterns", badge: "Essential" },
                ],
            },
            {
                name: "Frontend",
                skills: [
                    { name: "React / Angular", url: "https://react.dev/learn", badge: "Essential" },
                    { name: "TypeScript", url: "https://www.typescriptlang.org/docs/", badge: "Essential" },
                    { name: "CSS & Performance", url: "https://web.dev/learn/css/", badge: "Recommended" },
                ],
            },
            {
                name: "Backend & Cloud",
                skills: [
                    { name: "Java or Python — pick one deeply", url: "https://roadmap.sh/java", badge: "Essential" },
                    { name: "Kubernetes & Docker", url: "https://kubernetes.io/docs/tutorials/", badge: "Recommended" },
                    { name: "Google Cloud", url: "https://cloud.google.com/learn/training", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["Google Cloud Professional Developer", "AWS Developer Associate"],
        timeline: "12–18 months (with consistent practice)",
    },
    "Data Scientist": {
        icon: <BarChart2 size={24} />,
        color: "#059669",
        company: "NITI Aayog",
        exam: null,
        tracks: [
            {
                name: "Math & Statistics",
                skills: [
                    { name: "Linear Algebra & Probability", url: "https://www.khanacademy.org/math/linear-algebra", badge: "Essential" },
                    { name: "Statistics for Data Science", url: "https://www.coursera.org/learn/statistics-for-data-science-python", badge: "Essential" },
                ],
            },
            {
                name: "Data Tools",
                skills: [
                    { name: "Python (Pandas, NumPy)", url: "https://pandas.pydata.org/docs/getting_started/", badge: "Essential" },
                    { name: "SQL", url: "https://sqlzoo.net/", badge: "Essential" },
                    { name: "Tableau / Power BI", url: "https://www.tableau.com/learn/training", badge: "Recommended" },
                ],
            },
            {
                name: "Machine Learning",
                skills: [
                    { name: "Scikit-Learn", url: "https://scikit-learn.org/stable/tutorial/index.html", badge: "Essential" },
                    { name: "Deep Learning (fast.ai)", url: "https://www.fast.ai/", badge: "Advanced" },
                    { name: "ML Ops", url: "https://mlflow.org/", badge: "Advanced" },
                ],
            },
        ],
        certifications: ["Google Professional Data Engineer", "IBM Data Science Professional"],
        timeline: "8–14 months",
    },
    "Data Analyst": {
        icon: <BarChart2 size={24} />,
        color: "#059669",
        company: "Various Companies",
        exam: null,
        tracks: [
            {
                name: "Data Fundamentals",
                skills: [
                    { name: "SQL — Joins, CTEs, Window Functions", url: "https://sqlzoo.net/", badge: "Critical" },
                    { name: "Excel — PivotTables, VLOOKUP, Macros", url: "https://support.microsoft.com/en-us/office/excel-video-training-9bc05390-e94c-46af-a5b3-d7c22f6990bb", badge: "Essential" },
                    { name: "Statistics & Probability", url: "https://www.khanacademy.org/math/statistics-probability", badge: "Essential" },
                ],
            },
            {
                name: "Visualization & Reporting",
                skills: [
                    { name: "Tableau", url: "https://www.tableau.com/learn/training", badge: "Essential" },
                    { name: "Power BI", url: "https://learn.microsoft.com/en-us/power-bi/", badge: "Essential" },
                    { name: "Google Data Studio (Looker)", url: "https://lookerstudio.google.com/", badge: "Recommended" },
                ],
            },
            {
                name: "Python for Analysis",
                skills: [
                    { name: "Pandas & Matplotlib", url: "https://pandas.pydata.org/docs/getting_started/", badge: "Essential" },
                    { name: "ETL & Data Pipelines", url: "https://www.coursera.org/learn/python-data-pipelines", badge: "Advanced" },
                    { name: "A/B Testing & Experimentation", url: "https://www.coursera.org/learn/ab-testing", badge: "Advanced" },
                ],
            },
        ],
        certifications: ["Google Data Analytics Professional Certificate", "Microsoft PL-300 (Power BI)", "Tableau Desktop Specialist"],
        timeline: "4–8 months",
    },
    "DevOps Engineer": {
        icon: <Cloud size={24} />,
        color: "#2563eb",
        company: "Various Tech Companies",
        exam: null,
        tracks: [
            {
                name: "Linux & Scripting",
                skills: [
                    { name: "Linux Administration", url: "https://linuxjourney.com/", badge: "Critical" },
                    { name: "Bash Scripting", url: "https://www.gnu.org/software/bash/manual/", badge: "Essential" },
                    { name: "Python for Automation", url: "https://automatetheboringstuff.com/", badge: "Essential" },
                ],
            },
            {
                name: "Containers & Orchestration",
                skills: [
                    { name: "Docker", url: "https://docs.docker.com/get-started/", badge: "Critical" },
                    { name: "Kubernetes", url: "https://kubernetes.io/docs/tutorials/", badge: "Critical" },
                    { name: "Helm Charts", url: "https://helm.sh/docs/", badge: "Advanced" },
                ],
            },
            {
                name: "Cloud & CI/CD",
                skills: [
                    { name: "AWS / Azure / GCP", url: "https://aws.amazon.com/training/", badge: "Essential" },
                    { name: "Terraform (IaC)", url: "https://developer.hashicorp.com/terraform/tutorials", badge: "Essential" },
                    { name: "Jenkins / GitHub Actions", url: "https://www.jenkins.io/doc/tutorials/", badge: "Essential" },
                    { name: "Monitoring — Prometheus & Grafana", url: "https://prometheus.io/docs/introduction/overview/", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["AWS DevOps Engineer Professional", "CKA (Certified Kubernetes Administrator)", "HashiCorp Terraform Associate"],
        timeline: "8–14 months",
    },
    "Mobile App Developer": {
        icon: <Code size={24} />,
        color: "#7c3aed",
        company: "Various Companies",
        exam: null,
        tracks: [
            {
                name: "Cross-Platform",
                skills: [
                    { name: "Flutter & Dart", url: "https://flutter.dev/docs/get-started/codelab", badge: "Essential" },
                    { name: "React Native", url: "https://reactnative.dev/docs/getting-started", badge: "Essential" },
                    { name: "State Management (Bloc/Redux)", url: "https://bloclibrary.dev/", badge: "Recommended" },
                ],
            },
            {
                name: "Native Development",
                skills: [
                    { name: "Kotlin (Android)", url: "https://developer.android.com/courses", badge: "Essential" },
                    { name: "Swift (iOS)", url: "https://developer.apple.com/tutorials/swiftui", badge: "Essential" },
                    { name: "Firebase & Push Notifications", url: "https://firebase.google.com/docs", badge: "Recommended" },
                ],
            },
            {
                name: "App Store & Quality",
                skills: [
                    { name: "App Performance & Profiling", url: "https://developer.android.com/topic/performance", badge: "Advanced" },
                    { name: "CI/CD for Mobile (Fastlane)", url: "https://fastlane.tools/", badge: "Advanced" },
                    { name: "Play Store / App Store Publishing", url: "https://developer.android.com/distribute", badge: "Essential" },
                ],
            },
        ],
        certifications: ["Google Associate Android Developer", "Meta React Native Certification"],
        timeline: "6–12 months",
    },
    "Cyber Security Analyst": {
        icon: <Shield size={24} />,
        color: "#dc2626",
        company: "ISRO",
        exam: null,
        tracks: [
            {
                name: "Foundations",
                skills: [
                    { name: "Networking (CompTIA Network+)", url: "https://www.comptia.org/certifications/network", badge: "Essential" },
                    { name: "Linux Administration", url: "https://overthewire.org/wargames/", badge: "Essential" },
                    { name: "Python for Security", url: "https://automatetheboringstuff.com/", badge: "Recommended" },
                ],
            },
            {
                name: "Ethical Hacking",
                skills: [
                    { name: "TryHackMe — Beginner Path", url: "https://tryhackme.com/path/outline/beginner", badge: "Essential" },
                    { name: "Hack The Box", url: "https://www.hackthebox.com/", badge: "Advanced" },
                    { name: "Penetration Testing", url: "https://www.offensive-security.com/", badge: "Advanced" },
                ],
            },
            {
                name: "Security Operations",
                skills: [
                    { name: "SIEM Tools (Splunk / ELK)", url: "https://www.splunk.com/en_us/training.html", badge: "Essential" },
                    { name: "Incident Response", url: "https://www.sans.org/cyber-security-courses/incident-handling-step-by-step/", badge: "Advanced" },
                    { name: "Cloud Security (AWS/Azure)", url: "https://aws.amazon.com/training/learn-about/security/", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["CEH (Certified Ethical Hacker)", "OSCP", "CompTIA Security+", "CISSP"],
        timeline: "10–18 months",
    },
    "QA Automation Engineer": {
        icon: <CheckCircle size={24} />,
        color: "#059669",
        company: "Various Tech Companies",
        exam: null,
        tracks: [
            {
                name: "Testing Fundamentals",
                skills: [
                    { name: "Manual Testing & Test Case Design", url: "https://www.guru99.com/software-testing.html", badge: "Essential" },
                    { name: "ISTQB Foundation Level", url: "https://www.istqb.org/certifications/certified-tester-foundation-level", badge: "Essential" },
                    { name: "API Testing with Postman", url: "https://learning.postman.com/docs/getting-started/introduction/", badge: "Essential" },
                ],
            },
            {
                name: "Automation Frameworks",
                skills: [
                    { name: "Selenium WebDriver (Java/Python)", url: "https://www.selenium.dev/documentation/", badge: "Critical" },
                    { name: "Cypress (JavaScript)", url: "https://docs.cypress.io/guides/overview/why-cypress", badge: "Essential" },
                    { name: "Jest & React Testing Library", url: "https://jestjs.io/docs/getting-started", badge: "Recommended" },
                ],
            },
            {
                name: "CI/CD & Performance",
                skills: [
                    { name: "CI/CD Pipelines for Tests", url: "https://docs.github.com/en/actions", badge: "Recommended" },
                    { name: "JMeter — Load Testing", url: "https://jmeter.apache.org/usermanual/get-started.html", badge: "Advanced" },
                    { name: "BDD with Cucumber", url: "https://cucumber.io/docs/guides/10-minute-tutorial/", badge: "Advanced" },
                ],
            },
        ],
        certifications: ["ISTQB Certified Tester", "Selenium WebDriver Certification", "Postman API Fundamentals"],
        timeline: "4–8 months",
    },
    "Cloud Solutions Architect": {
        icon: <Cloud size={24} />,
        color: "#2563eb",
        company: "Various Companies",
        exam: null,
        tracks: [
            {
                name: "Cloud Platforms",
                skills: [
                    { name: "AWS — EC2, S3, Lambda, RDS, VPC", url: "https://aws.amazon.com/training/", badge: "Critical" },
                    { name: "Azure — VMs, AKS, Functions", url: "https://learn.microsoft.com/en-us/training/azure/", badge: "Essential" },
                    { name: "GCP — Compute, BigQuery, Cloud Run", url: "https://cloud.google.com/learn/training", badge: "Essential" },
                ],
            },
            {
                name: "Architecture & Design",
                skills: [
                    { name: "Microservices Architecture", url: "https://microservices.io/patterns/microservices.html", badge: "Critical" },
                    { name: "Serverless Design Patterns", url: "https://www.serverless.com/learn/", badge: "Essential" },
                    { name: "High Availability & Disaster Recovery", url: "https://aws.amazon.com/architecture/well-architected/", badge: "Essential" },
                ],
            },
            {
                name: "Infrastructure as Code",
                skills: [
                    { name: "Terraform", url: "https://developer.hashicorp.com/terraform/tutorials", badge: "Essential" },
                    { name: "CloudFormation / Pulumi", url: "https://docs.aws.amazon.com/AWSCloudFormation/", badge: "Recommended" },
                    { name: "Cost Optimization Strategies", url: "https://aws.amazon.com/aws-cost-management/", badge: "Advanced" },
                ],
            },
        ],
        certifications: ["AWS Solutions Architect Professional", "Azure Solutions Architect Expert", "Google Cloud Professional Architect"],
        timeline: "12–18 months",
    },
    "UI/UX Designer": {
        icon: <Target size={24} />,
        color: "#e11d48",
        company: "Various Companies",
        exam: null,
        tracks: [
            {
                name: "Design Tools",
                skills: [
                    { name: "Figma — Full Design Workflow", url: "https://www.figma.com/resources/learn-design/", badge: "Critical" },
                    { name: "Adobe XD / Sketch", url: "https://helpx.adobe.com/xd/tutorials.html", badge: "Essential" },
                    { name: "Photoshop & Illustrator Basics", url: "https://helpx.adobe.com/photoshop/tutorials.html", badge: "Recommended" },
                ],
            },
            {
                name: "UX Research & Strategy",
                skills: [
                    { name: "User Research Methods", url: "https://www.nngroup.com/articles/ux-research-cheat-sheet/", badge: "Essential" },
                    { name: "Wireframing & Prototyping", url: "https://www.coursera.org/learn/high-fidelity-designs-prototype", badge: "Essential" },
                    { name: "Information Architecture", url: "https://www.nngroup.com/articles/ia-vs-navigation/", badge: "Recommended" },
                ],
            },
            {
                name: "UI Design & Handoff",
                skills: [
                    { name: "Design Systems & Component Libraries", url: "https://www.designsystems.com/", badge: "Essential" },
                    { name: "Responsive & Accessible Design", url: "https://web.dev/accessible/", badge: "Essential" },
                    { name: "Developer Handoff (Zeplin / Figma Dev)", url: "https://zeplin.io/", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["Google UX Design Professional Certificate", "Nielsen Norman UX Certification", "Interaction Design Foundation"],
        timeline: "6–10 months",
    },

    // ══════════════════════════════════════════════════════════════════════════
    //  BANKING & FINANCE
    // ══════════════════════════════════════════════════════════════════════════
    "Junior Associate": {
        icon: <Briefcase size={24} />,
        color: "#d97706",
        company: "State Bank of India (SBI)",
        exam: "SBI Junior Associates Exam",
        tracks: [
            {
                name: "Exam Preparation",
                skills: [
                    { name: "Quantitative Aptitude", url: "https://testbook.com/bank-exams/quant-for-sbi-clerk", badge: "Essential" },
                    { name: "Reasoning Ability", url: "https://oliveboard.in/bank/sbi-clerk/", badge: "Essential" },
                    { name: "English Language", url: "https://www.gradeup.co/exams/sbi-clerk", badge: "Essential" },
                    { name: "General/Financial Awareness", url: "https://www.bankersadda.com/", badge: "Essential" },
                ],
            },
            {
                name: "Banking Knowledge",
                skills: [
                    { name: "Banking Awareness", url: "https://www.gktoday.in/banking-awareness/", badge: "Recommended" },
                    { name: "Computer Basics", url: "https://www.bankersadda.com/computers-quiz/", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["JAIIB (after joining)", "CAIIB (after joining)"],
        timeline: "4–6 months exam prep",
    },
    "Bank Probationary Officer (PO)": {
        icon: <Briefcase size={24} />,
        color: "#d97706",
        company: "IBPS / SBI",
        exam: "IBPS PO / SBI PO Exam",
        tracks: [
            {
                name: "Prelims Preparation",
                skills: [
                    { name: "Quantitative Aptitude", url: "https://testbook.com/bank-exams/ibps-po-quant", badge: "Critical" },
                    { name: "Logical Reasoning", url: "https://oliveboard.in/ibps-po-reasoning/", badge: "Critical" },
                    { name: "English Language", url: "https://www.bankersadda.com/english-quiz/", badge: "Essential" },
                ],
            },
            {
                name: "Mains Preparation",
                skills: [
                    { name: "Data Interpretation & Analysis", url: "https://www.gradeup.co/ibps-po-data-analysis", badge: "Essential" },
                    { name: "General/Economy/Banking Awareness", url: "https://www.gktoday.in/banking-awareness/", badge: "Essential" },
                    { name: "Computer Knowledge", url: "https://www.bankersadda.com/computers-quiz/", badge: "Recommended" },
                    { name: "Descriptive Paper (Letter/Essay)", url: "https://www.bankersadda.com/descriptive-paper/", badge: "Essential" },
                ],
            },
            {
                name: "Interview Preparation",
                skills: [
                    { name: "Banking & Finance Basics", url: "https://www.investopedia.com/terms/b/banking.asp", badge: "Essential" },
                    { name: "Current Affairs — Monthly Digest", url: "https://www.gktoday.in/current-affairs/", badge: "Essential" },
                ],
            },
        ],
        certifications: ["JAIIB (Junior Associate of Indian Institute of Bankers)", "CAIIB"],
        timeline: "6–10 months",
    },
    "Bank Clerk": {
        icon: <Briefcase size={24} />,
        color: "#d97706",
        company: "Various Banks",
        exam: "IBPS Clerk Exam",
        tracks: [
            {
                name: "Exam Preparation",
                skills: [
                    { name: "Quantitative Aptitude (Speed Math)", url: "https://testbook.com/bank-exams/ibps-clerk-quant", badge: "Critical" },
                    { name: "Reasoning Ability", url: "https://oliveboard.in/ibps-clerk-reasoning/", badge: "Critical" },
                    { name: "English Language", url: "https://www.bankersadda.com/english-for-ibps-clerk/", badge: "Essential" },
                ],
            },
            {
                name: "Banking Skills",
                skills: [
                    { name: "Core Banking Operations (CBS)", url: "https://www.bankersadda.com/banking-awareness/", badge: "Essential" },
                    { name: "Tally & Accounting Basics", url: "https://tallysolutions.com/learning-hub/", badge: "Recommended" },
                    { name: "Customer Service Skills", url: "https://www.coursera.org/learn/customer-service", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["JAIIB", "Computer Proficiency Certificate"],
        timeline: "4–6 months",
    },
    "Financial Analyst": {
        icon: <BarChart2 size={24} />,
        color: "#059669",
        company: "Deloitte / KPMG / PwC",
        exam: null,
        tracks: [
            {
                name: "Core Finance",
                skills: [
                    { name: "Financial Accounting & Reporting", url: "https://www.coursera.org/learn/wharton-accounting", badge: "Critical" },
                    { name: "Financial Modeling in Excel", url: "https://www.coursera.org/learn/financial-modeling", badge: "Critical" },
                    { name: "Valuation Techniques (DCF, Comps)", url: "https://www.wallstreetprep.com/", badge: "Essential" },
                ],
            },
            {
                name: "Analysis Tools",
                skills: [
                    { name: "Advanced Excel (Macros, VBA)", url: "https://support.microsoft.com/en-us/office/excel-video-training-9bc05390-e94c-46af-a5b3-d7c22f6990bb", badge: "Essential" },
                    { name: "SQL for Financial Data", url: "https://sqlzoo.net/", badge: "Recommended" },
                    { name: "Bloomberg Terminal Basics", url: "https://www.bloomberg.com/professional/solution/bloomberg-terminal/", badge: "Recommended" },
                ],
            },
            {
                name: "Certifications Track",
                skills: [
                    { name: "CFA Level I Preparation", url: "https://www.cfainstitute.org/en/programs/cfa", badge: "Advanced" },
                    { name: "FMVA — Financial Modeling", url: "https://corporatefinanceinstitute.com/certifications/fmva/", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["CFA (Chartered Financial Analyst) Level I", "FMVA (Financial Modeling & Valuation Analyst)", "FRM"],
        timeline: "8–14 months",
    },
    "Chartered Accountant": {
        icon: <Award size={24} />,
        color: "#d97706",
        company: "Big Four / Independent Practice",
        exam: "ICAI CA Exam",
        tracks: [
            {
                name: "CA Foundation",
                skills: [
                    { name: "Accounting Principles", url: "https://www.icai.org/post/ca-foundation-study-material", badge: "Critical" },
                    { name: "Business Mathematics & Statistics", url: "https://www.khanacademy.org/math/statistics-probability", badge: "Essential" },
                    { name: "Mercantile Law", url: "https://www.icai.org/post/ca-foundation-study-material", badge: "Essential" },
                ],
            },
            {
                name: "CA Intermediate",
                skills: [
                    { name: "Advanced Accounting", url: "https://www.icai.org/post/ca-intermediate-study-material", badge: "Critical" },
                    { name: "Taxation (Direct & Indirect)", url: "https://www.icai.org/post/ca-intermediate-study-material", badge: "Critical" },
                    { name: "Auditing & Assurance", url: "https://www.icai.org/post/ca-intermediate-study-material", badge: "Essential" },
                ],
            },
            {
                name: "Practical & Tools",
                skills: [
                    { name: "Tally ERP 9 / Tally Prime", url: "https://tallysolutions.com/learning-hub/", badge: "Essential" },
                    { name: "GST Filing & Compliance", url: "https://www.gst.gov.in/", badge: "Essential" },
                    { name: "Excel for Auditing", url: "https://support.microsoft.com/en-us/office/excel-video-training-9bc05390-e94c-46af-a5b3-d7c22f6990bb", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["CA Final (ICAI)", "CMA (Cost & Management Accountant)", "ACCA (optional global)"],
        timeline: "3–5 years (full CA journey)",
    },
    "Tax Consultant": {
        icon: <Briefcase size={24} />,
        color: "#d97706",
        company: "Various CA Firms",
        exam: null,
        tracks: [
            {
                name: "Tax Laws",
                skills: [
                    { name: "GST — Registration, Filing, Returns", url: "https://www.gst.gov.in/", badge: "Critical" },
                    { name: "Income Tax — Sections, Deductions, TDS", url: "https://www.incometax.gov.in/iec/foportal/", badge: "Critical" },
                    { name: "Corporate Tax Planning", url: "https://www.icai.org/post/direct-tax-study-material", badge: "Essential" },
                ],
            },
            {
                name: "Tools & Filing",
                skills: [
                    { name: "Tally Prime for Tax", url: "https://tallysolutions.com/learning-hub/", badge: "Essential" },
                    { name: "E-Filing Portal", url: "https://www.incometax.gov.in/iec/foportal/", badge: "Essential" },
                    { name: "GST Suvidha Provider (GSP)", url: "https://www.gst.gov.in/", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["GST Practitioner Certificate", "Certified Tax Advisor (CTA)", "CA Inter (Tax specialization)"],
        timeline: "4–8 months",
    },

    // ══════════════════════════════════════════════════════════════════════════
    //  GOVERNMENT JOBS
    // ══════════════════════════════════════════════════════════════════════════
    "UPSC Civil Services (IAS/IPS)": {
        icon: <Award size={24} />,
        color: "#0f1b2d",
        company: "Government of India",
        exam: "UPSC CSE (Prelims + Mains + Interview)",
        tracks: [
            {
                name: "Prelims Preparation",
                skills: [
                    { name: "Indian Polity — Laxmikanth", url: "https://www.drishtiias.com/to-the-points/Paper2/indian-polity", badge: "Critical" },
                    { name: "Geography — NCERT + Current", url: "https://www.drishtiias.com/to-the-points/Paper1/geography", badge: "Essential" },
                    { name: "Economy — Indian Economy (Ramesh Singh)", url: "https://www.drishtiias.com/to-the-points/Paper3/economy", badge: "Essential" },
                    { name: "CSAT — Aptitude & Comprehension", url: "https://www.drishtiias.com/prelims/csat", badge: "Essential" },
                ],
            },
            {
                name: "Mains — GS Papers",
                skills: [
                    { name: "Ethics, Integrity & Aptitude (GS4)", url: "https://www.drishtiias.com/mains/gs-paper-4", badge: "Essential" },
                    { name: "Essay Writing Practice", url: "https://www.drishtiias.com/mains/essay", badge: "Essential" },
                    { name: "Answer Writing — 250 word format", url: "https://www.insightsonindia.com/answer-writing-practice/", badge: "Critical" },
                ],
            },
            {
                name: "Interview (Personality Test)",
                skills: [
                    { name: "Current Affairs — Daily Reading", url: "https://www.thehindu.com/", badge: "Essential" },
                    { name: "Mock Interview Practice", url: "https://www.drishtiias.com/interview-guidance", badge: "Essential" },
                ],
            },
        ],
        certifications: ["No certification required — exam-based selection"],
        timeline: "12–24 months dedicated preparation",
    },
    "SSC CGL - Tax Assistant": {
        icon: <Award size={24} />,
        color: "#6b7280",
        company: "Staff Selection Commission",
        exam: "SSC CGL (Tier I, II, III, IV)",
        tracks: [
            {
                name: "Tier I & II Preparation",
                skills: [
                    { name: "Quantitative Aptitude (Speed Math)", url: "https://testbook.com/ssc-cgl/quantitative-aptitude", badge: "Critical" },
                    { name: "General Intelligence & Reasoning", url: "https://testbook.com/ssc-cgl/reasoning", badge: "Critical" },
                    { name: "English Comprehension", url: "https://testbook.com/ssc-cgl/english", badge: "Essential" },
                    { name: "General Awareness / GK", url: "https://www.gktoday.in/ssc/", badge: "Essential" },
                ],
            },
            {
                name: "Advanced Preparation",
                skills: [
                    { name: "Statistics (for Tier II)", url: "https://www.khanacademy.org/math/statistics-probability", badge: "Advanced" },
                    { name: "Descriptive Paper (Essay/Letter)", url: "https://testbook.com/ssc-cgl/descriptive", badge: "Recommended" },
                    { name: "Computer Proficiency Test (DEST)", url: "https://www.ssc.nic.in/", badge: "Essential" },
                ],
            },
        ],
        certifications: ["No certification — competitive exam selection", "Computer Typing Test (35 WPM English)"],
        timeline: "6–12 months",
    },
    "Railway Recruitment (RRB NTPC)": {
        icon: <Award size={24} />,
        color: "#6b7280",
        company: "Indian Railways",
        exam: "RRB NTPC CBT 1 & 2",
        tracks: [
            {
                name: "CBT-1 Preparation",
                skills: [
                    { name: "Mathematics — Arithmetic & Number System", url: "https://testbook.com/rrb-ntpc/mathematics", badge: "Critical" },
                    { name: "General Intelligence & Reasoning", url: "https://testbook.com/rrb-ntpc/reasoning", badge: "Critical" },
                    { name: "General Awareness — Current Affairs & GK", url: "https://www.gktoday.in/railways/", badge: "Essential" },
                ],
            },
            {
                name: "CBT-2 & Skill Test",
                skills: [
                    { name: "Advanced Mathematics", url: "https://www.gradeup.co/rrb-ntpc-maths", badge: "Essential" },
                    { name: "Computer Proficiency", url: "https://www.tutorialspoint.com/computer_fundamentals/", badge: "Recommended" },
                    { name: "Typing Test (30 WPM)", url: "https://www.typingtest.com/", badge: "Essential" },
                ],
            },
        ],
        certifications: ["No certification required — exam-based", "12th Pass / Graduate depending on post"],
        timeline: "4–8 months preparation",
    },
    "State Police Constable": {
        icon: <Shield size={24} />,
        color: "#6b7280",
        company: "State Police Department",
        exam: "State Police Constable Exam",
        tracks: [
            {
                name: "Written Exam",
                skills: [
                    { name: "General Knowledge & Current Affairs", url: "https://www.gktoday.in/", badge: "Essential" },
                    { name: "Reasoning & Mental Ability", url: "https://testbook.com/police-exams/reasoning", badge: "Essential" },
                    { name: "State Language Proficiency", url: "https://www.duolingo.com/", badge: "Essential" },
                ],
            },
            {
                name: "Physical & Medical",
                skills: [
                    { name: "Physical Fitness Training (Running, Endurance)", url: "https://www.nerdfitness.com/blog/beginner-body-weight-workout-burn-fat-build-muscle/", badge: "Critical" },
                    { name: "Law & Order Basics", url: "https://www.legalserviceindia.com/legal/article-383-basic-laws-of-india.html", badge: "Recommended" },
                    { name: "First Aid & Safety", url: "https://www.redcross.org/take-a-class/first-aid", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["No certification — competitive exam + physical test", "Valid Driving License (preferred)"],
        timeline: "3–6 months",
    },
    "Defence (Army/Navy/Air Force)": {
        icon: <Shield size={24} />,
        color: "#0f1b2d",
        company: "Indian Armed Forces",
        exam: "NDA / CDS / AFCAT / SSB",
        tracks: [
            {
                name: "Written Exam",
                skills: [
                    { name: "Mathematics (for NDA)", url: "https://testbook.com/nda-exam/mathematics", badge: "Critical" },
                    { name: "General Ability Test — History, Geography, Science", url: "https://www.drishtiias.com/defence-exams", badge: "Essential" },
                    { name: "English — Comprehension & Grammar", url: "https://testbook.com/nda-exam/english", badge: "Essential" },
                ],
            },
            {
                name: "SSB Interview",
                skills: [
                    { name: "OIR (Officer Intelligence Rating)", url: "https://www.ssbcrack.com/ssb-oir-test/", badge: "Essential" },
                    { name: "PPDT & Group Discussion", url: "https://www.ssbcrack.com/ppdt-test/", badge: "Essential" },
                    { name: "GTO Tasks & Personal Interview", url: "https://www.ssbcrack.com/gto-tasks/", badge: "Critical" },
                ],
            },
            {
                name: "Physical Fitness",
                skills: [
                    { name: "Endurance Running (1.6km in 6 mins)", url: "https://www.nerdfitness.com/blog/beginner-body-weight-workout-burn-fat-build-muscle/", badge: "Critical" },
                    { name: "Pull-ups, Push-ups & Obstacle Course", url: "https://www.military.com/military-fitness/workouts", badge: "Critical" },
                ],
            },
        ],
        certifications: ["NDA / CDS / AFCAT Certificate (upon selection)", "Agniveer Certificate"],
        timeline: "6–12 months exam + SSB prep",
    },

    // ══════════════════════════════════════════════════════════════════════════
    //  LOGISTICS & DELIVERY
    // ══════════════════════════════════════════════════════════════════════════
    "Delivery Executive": {
        icon: <Briefcase size={24} />,
        color: "#d97706",
        company: "Swiggy / Zomato / Amazon",
        exam: null,
        tracks: [
            {
                name: "Essential Skills",
                skills: [
                    { name: "Google Maps & Navigation", url: "https://support.google.com/maps/answer/144349", badge: "Essential" },
                    { name: "Customer Service Communication", url: "https://www.coursera.org/learn/customer-service", badge: "Essential" },
                    { name: "Smartphone & App Proficiency", url: "https://support.google.com/android/answer/2819522", badge: "Essential" },
                ],
            },
            {
                name: "Career Growth",
                skills: [
                    { name: "Basic English Communication", url: "https://www.duolingo.com/", badge: "Recommended" },
                    { name: "Financial Literacy & Savings", url: "https://www.khanacademy.org/college-careers-more/financial-literacy", badge: "Recommended" },
                    { name: "Two-Wheeler Maintenance", url: "https://www.youtube.com/results?search_query=two+wheeler+maintenance+basics", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["Valid Driving License (LMV/MCWG)", "Food Safety Training (FSSAI)"],
        timeline: "Immediate start — 1 month skill-up",
    },
    "Warehouse Associate": {
        icon: <Briefcase size={24} />,
        color: "#6b7280",
        company: "Amazon / Flipkart / Delhivery",
        exam: null,
        tracks: [
            {
                name: "Core Skills",
                skills: [
                    { name: "Inventory Management Basics", url: "https://www.coursera.org/learn/supply-chain-management", badge: "Essential" },
                    { name: "Packaging & Quality Control", url: "https://www.youtube.com/results?search_query=warehouse+packaging+training", badge: "Essential" },
                    { name: "Safety & Compliance (OSHA basics)", url: "https://www.osha.gov/training/outreach", badge: "Essential" },
                ],
            },
            {
                name: "Growth Path",
                skills: [
                    { name: "Forklift Operation", url: "https://www.youtube.com/results?search_query=forklift+training", badge: "Recommended" },
                    { name: "Data Entry & Excel Basics", url: "https://support.microsoft.com/en-us/office/excel-video-training-9bc05390-e94c-46af-a5b3-d7c22f6990bb", badge: "Recommended" },
                    { name: "Supply Chain Fundamentals", url: "https://www.coursera.org/learn/supply-chain-management", badge: "Advanced" },
                ],
            },
        ],
        certifications: ["Warehouse Safety Certification", "Forklift License (if applicable)"],
        timeline: "1–3 months",
    },
    "Supply Chain Coordinator": {
        icon: <Briefcase size={24} />,
        color: "#6b7280",
        company: "Various E-commerce Companies",
        exam: null,
        tracks: [
            {
                name: "Supply Chain Management",
                skills: [
                    { name: "Supply Chain Fundamentals", url: "https://www.coursera.org/learn/supply-chain-management", badge: "Essential" },
                    { name: "Procurement & Vendor Management", url: "https://www.coursera.org/learn/procurement-negotiation", badge: "Essential" },
                    { name: "Demand Forecasting", url: "https://www.coursera.org/learn/demand-forecasting", badge: "Recommended" },
                ],
            },
            {
                name: "Tools & Analytics",
                skills: [
                    { name: "SAP / ERP Systems", url: "https://learning.sap.com/", badge: "Essential" },
                    { name: "Advanced Excel for Logistics", url: "https://support.microsoft.com/en-us/office/excel-video-training-9bc05390-e94c-46af-a5b3-d7c22f6990bb", badge: "Essential" },
                    { name: "Data Analysis with Python", url: "https://pandas.pydata.org/docs/getting_started/", badge: "Advanced" },
                ],
            },
        ],
        certifications: ["APICS CSCP (Certified Supply Chain Professional)", "SAP Certified Application Associate", "Six Sigma Green Belt"],
        timeline: "6–12 months",
    },

    // ══════════════════════════════════════════════════════════════════════════
    //  TEACHING / EDUCATION
    // ══════════════════════════════════════════════════════════════════════════
    "Primary School Teacher (TET)": {
        icon: <BookOpen size={24} />,
        color: "#059669",
        company: "Government Schools",
        exam: "CTET / State TET",
        tracks: [
            {
                name: "TET Exam Preparation",
                skills: [
                    { name: "Child Development & Pedagogy", url: "https://www.drishtiias.com/state-pcs-syllabus/ctet-exam", badge: "Critical" },
                    { name: "Mathematics Teaching Methods", url: "https://www.ncert.nic.in/textbook.php", badge: "Essential" },
                    { name: "Environmental Studies (EVS)", url: "https://www.ncert.nic.in/textbook.php", badge: "Essential" },
                    { name: "Language Proficiency (Hindi/English)", url: "https://www.duolingo.com/", badge: "Essential" },
                ],
            },
            {
                name: "Teaching Skills",
                skills: [
                    { name: "Classroom Management", url: "https://www.coursera.org/learn/classroom-management", badge: "Essential" },
                    { name: "Lesson Planning & Curriculum Design", url: "https://www.edutopia.org/topic/lesson-planning", badge: "Recommended" },
                    { name: "Digital Teaching Tools", url: "https://edu.google.com/intl/ALL_in/for-educators/", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["CTET (Central Teacher Eligibility Test)", "State TET", "B.Ed / D.El.Ed (mandatory)"],
        timeline: "3–6 months exam prep (after B.Ed)",
    },
    "College Lecturer": {
        icon: <BookOpen size={24} />,
        color: "#059669",
        company: "Universities / Colleges",
        exam: "UGC NET / State SET",
        tracks: [
            {
                name: "UGC NET Preparation",
                skills: [
                    { name: "Paper I — Teaching Aptitude, Research", url: "https://ugcnet.nta.nic.in/", badge: "Critical" },
                    { name: "Paper II — Subject Expertise", url: "https://ugcnet.nta.nic.in/", badge: "Critical" },
                    { name: "Research Methodology", url: "https://www.coursera.org/learn/research-methods", badge: "Essential" },
                ],
            },
            {
                name: "Academic Skills",
                skills: [
                    { name: "Research Paper Writing (IEEE / ACM)", url: "https://www.coursera.org/learn/sciwrite", badge: "Essential" },
                    { name: "LaTeX for Academic Documents", url: "https://www.overleaf.com/learn/latex/Learn_LaTeX_in_30_minutes", badge: "Recommended" },
                    { name: "Publication in Journals", url: "https://www.elsevier.com/researcher/author/submit-your-paper", badge: "Advanced" },
                ],
            },
        ],
        certifications: ["UGC NET (mandatory)", "PhD (preferred)", "State SET"],
        timeline: "6–12 months (NET prep after PG)",
    },
    "Online Tutor": {
        icon: <BookOpen size={24} />,
        color: "#059669",
        company: "BYJU'S / Unacademy / Vedantu",
        exam: null,
        tracks: [
            {
                name: "Teaching & Presentation",
                skills: [
                    { name: "Subject Mastery — Deep Knowledge", url: "https://www.khanacademy.org/", badge: "Critical" },
                    { name: "Video Presentation Skills", url: "https://www.coursera.org/learn/presentation-skills", badge: "Essential" },
                    { name: "Digital Whiteboard Tools (Jamboard)", url: "https://jamboard.google.com/", badge: "Essential" },
                ],
            },
            {
                name: "Online Tools",
                skills: [
                    { name: "Zoom / Google Meet — Advanced Features", url: "https://support.zoom.us/hc/en-us/articles/206618765", badge: "Essential" },
                    { name: "Content Creation (Canva / OBS Studio)", url: "https://www.canva.com/designschool/", badge: "Recommended" },
                    { name: "Student Engagement Techniques", url: "https://www.edutopia.org/topic/student-engagement", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["Google Certified Educator", "Subject-specific Certification", "Teaching Certificate (TEFL for English)"],
        timeline: "1–3 months",
    },

    // ══════════════════════════════════════════════════════════════════════════
    //  HEALTHCARE
    // ══════════════════════════════════════════════════════════════════════════
    "Staff Nurse": {
        icon: <Award size={24} />,
        color: "#dc2626",
        company: "AIIMS / Apollo / Government Hospitals",
        exam: "Nursing Registration Exam",
        tracks: [
            {
                name: "Clinical Skills",
                skills: [
                    { name: "Patient Assessment & Care Planning", url: "https://www.nurseslearning.com/", badge: "Critical" },
                    { name: "BLS / ACLS Certification", url: "https://www.heart.org/en/professional/quality-improvement/bls-cpr-first-aid", badge: "Critical" },
                    { name: "Medication Administration", url: "https://www.nursingworld.org/", badge: "Essential" },
                ],
            },
            {
                name: "Specializations",
                skills: [
                    { name: "ICU / Critical Care Nursing", url: "https://www.aacn.org/education", badge: "Advanced" },
                    { name: "Infection Control & Prevention", url: "https://www.cdc.gov/infectioncontrol/training/", badge: "Essential" },
                    { name: "Healthcare Documentation (EHR)", url: "https://www.healthit.gov/topic/health-it-and-health-information-exchange-basics", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["State Nursing Council Registration", "BLS/ACLS Certification", "Critical Care Nursing Certificate"],
        timeline: "Degree (GNM/B.Sc Nursing) + 6 months",
    },
    "Pharmacist": {
        icon: <Award size={24} />,
        color: "#dc2626",
        company: "Hospitals / Pharmacy Chains",
        exam: "Pharmacy Council Registration",
        tracks: [
            {
                name: "Core Pharmacy",
                skills: [
                    { name: "Pharmacology & Drug Interactions", url: "https://www.pharmacology2000.com/", badge: "Critical" },
                    { name: "Prescription Verification & Dispensing", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2723237/", badge: "Critical" },
                    { name: "Pharmaceutical Chemistry", url: "https://www.coursera.org/learn/drug-discovery", badge: "Essential" },
                ],
            },
            {
                name: "Regulations & Practice",
                skills: [
                    { name: "Drug Regulatory Affairs (CDSCO)", url: "https://cdsco.gov.in/", badge: "Essential" },
                    { name: "Patient Counseling Skills", url: "https://www.coursera.org/learn/patient-communication", badge: "Recommended" },
                    { name: "Pharmacy Software & Inventory", url: "https://www.youtube.com/results?search_query=pharmacy+management+software", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["D.Pharm / B.Pharm License", "Pharmacy Council Registration", "Clinical Pharmacy Certificate"],
        timeline: "Degree + Registration (D.Pharm: 2 yrs, B.Pharm: 4 yrs)",
    },
    "Hospital Administrator": {
        icon: <Briefcase size={24} />,
        color: "#dc2626",
        company: "Hospitals / Healthcare Chains",
        exam: null,
        tracks: [
            {
                name: "Healthcare Management",
                skills: [
                    { name: "Hospital Operations & Quality", url: "https://www.coursera.org/learn/healthcare-management", badge: "Essential" },
                    { name: "Healthcare Finance & Budgeting", url: "https://www.coursera.org/learn/healthcare-finance", badge: "Essential" },
                    { name: "Patient Relations & Experience", url: "https://www.coursera.org/learn/patient-experience", badge: "Recommended" },
                ],
            },
            {
                name: "Tools & Compliance",
                skills: [
                    { name: "Hospital Information Systems (HIS)", url: "https://www.healthit.gov/", badge: "Essential" },
                    { name: "NABH Accreditation Standards", url: "https://www.nabh.co/", badge: "Essential" },
                    { name: "HR & Staff Management", url: "https://www.coursera.org/specializations/people-analytics-hr", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["MHA (Master in Hospital Administration)", "PMP (Project Management Professional)", "NABH Standards Training"],
        timeline: "MHA Degree (2 yrs) or 6–12 months certifications",
    },
    "District Medical Officer": {
        icon: <Award size={24} />,
        color: "#dc2626",
        company: "Ministry of Health",
        exam: "UPSC CMS / State PSC",
        tracks: [
            {
                name: "Medical Knowledge",
                skills: [
                    { name: "Clinical Medicine (MBBS/PG)", url: "https://prepladder.com/", badge: "Essential" },
                    { name: "Public Health & Epidemiology", url: "https://www.coursera.org/learn/epidemiology", badge: "Essential" },
                    { name: "Hospital Administration", url: "https://www.iimb.ac.in/executive-education/", badge: "Recommended" },
                ],
            },
            {
                name: "Exam Preparation",
                skills: [
                    { name: "NEXT (National Exit Test)", url: "https://prepladder.com/next-exam/", badge: "Essential" },
                    { name: "UPSC CMS Prep", url: "https://www.drishtiias.com/", badge: "Essential" },
                ],
            },
        ],
        certifications: ["MBBS (mandatory)", "Postgraduate Degree preferred", "UPSC CMS Rank"],
        timeline: "Degree + 6–12 months exam prep",
    },

    // ══════════════════════════════════════════════════════════════════════════
    //  SALES & MARKETING
    // ══════════════════════════════════════════════════════════════════════════
    "Marketing Manager": {
        icon: <Target size={24} />,
        color: "#d97706",
        company: "Zomato",
        exam: null,
        tracks: [
            {
                name: "Digital Marketing",
                skills: [
                    { name: "Google Digital Garage", url: "https://learndigital.withgoogle.com/digitalgarage/", badge: "Essential" },
                    { name: "Google Analytics 4", url: "https://analytics.google.com/analytics/academy/", badge: "Essential" },
                    { name: "Facebook / Meta Ads", url: "https://www.facebook.com/business/learn", badge: "Essential" },
                ],
            },
            {
                name: "Growth & Strategy",
                skills: [
                    { name: "HubSpot Marketing Certification", url: "https://academy.hubspot.com/", badge: "Recommended" },
                    { name: "Consumer Behaviour", url: "https://www.coursera.org/learn/customer-behavior-marketing", badge: "Recommended" },
                    { name: "Brand Management (Wharton)", url: "https://www.coursera.org/specializations/wharton-customer-analytics", badge: "Advanced" },
                ],
            },
        ],
        certifications: ["Google Analytics Certified", "HubSpot Content Marketing", "Meta Blueprint"],
        timeline: "6–10 months",
    },
    "Digital Marketing Executive": {
        icon: <Target size={24} />,
        color: "#d97706",
        company: "Various Companies",
        exam: null,
        tracks: [
            {
                name: "Core Digital Marketing",
                skills: [
                    { name: "SEO — On-page, Off-page, Technical", url: "https://moz.com/beginners-guide-to-seo", badge: "Critical" },
                    { name: "Google Ads (Search, Display, Video)", url: "https://skillshop.withgoogle.com/", badge: "Critical" },
                    { name: "Social Media Marketing", url: "https://www.facebook.com/business/learn", badge: "Essential" },
                ],
            },
            {
                name: "Analytics & Content",
                skills: [
                    { name: "Google Analytics 4", url: "https://analytics.google.com/analytics/academy/", badge: "Essential" },
                    { name: "Email Marketing (Mailchimp)", url: "https://mailchimp.com/resources/email-marketing-field-guide/", badge: "Recommended" },
                    { name: "Content Strategy & Copywriting", url: "https://academy.hubspot.com/courses/content-marketing", badge: "Recommended" },
                ],
            },
            {
                name: "Advanced Growth",
                skills: [
                    { name: "Marketing Automation (HubSpot)", url: "https://academy.hubspot.com/", badge: "Advanced" },
                    { name: "CRM & Sales Funnel Optimization", url: "https://www.salesforce.com/in/resources/articles/crm/", badge: "Advanced" },
                    { name: "A/B Testing & CRO", url: "https://www.optimizely.com/optimization-glossary/ab-testing/", badge: "Advanced" },
                ],
            },
        ],
        certifications: ["Google Ads Certification", "HubSpot Inbound Marketing", "Meta Blueprint Certification", "Google Analytics Individual Qualification"],
        timeline: "4–8 months",
    },
    "Sales Executive": {
        icon: <Target size={24} />,
        color: "#d97706",
        company: "Various Companies",
        exam: null,
        tracks: [
            {
                name: "Sales Fundamentals",
                skills: [
                    { name: "Consultative Selling Techniques", url: "https://www.coursera.org/learn/sales-fundamentals", badge: "Essential" },
                    { name: "Negotiation Skills", url: "https://www.coursera.org/learn/negotiation", badge: "Essential" },
                    { name: "Cold Calling & Lead Generation", url: "https://www.linkedin.com/learning/topics/sales-skills", badge: "Essential" },
                ],
            },
            {
                name: "CRM & Tools",
                skills: [
                    { name: "Salesforce CRM", url: "https://trailhead.salesforce.com/en/content/learn/trails/force_com_admin_beginner", badge: "Essential" },
                    { name: "Presentation Skills (PowerPoint)", url: "https://www.coursera.org/learn/presentation-skills", badge: "Recommended" },
                    { name: "Data-driven Sales (Excel & Analytics)", url: "https://support.microsoft.com/en-us/office/excel-video-training-9bc05390-e94c-46af-a5b3-d7c22f6990bb", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["Salesforce Administrator", "HubSpot Sales Software Certified", "LinkedIn Sales Navigator"],
        timeline: "3–6 months",
    },
    "Content Writer": {
        icon: <BookOpen size={24} />,
        color: "#7c3aed",
        company: "Media / Ed-Tech Companies",
        exam: null,
        tracks: [
            {
                name: "Writing Skills",
                skills: [
                    { name: "SEO Writing & Blog Strategy", url: "https://moz.com/beginners-guide-to-seo", badge: "Critical" },
                    { name: "Copywriting Fundamentals", url: "https://www.coursera.org/learn/copywriting", badge: "Essential" },
                    { name: "Grammar & Editing (Grammarly/Hemingway)", url: "https://www.grammarly.com/blog/category/handbook/", badge: "Essential" },
                ],
            },
            {
                name: "Publishing & Tools",
                skills: [
                    { name: "WordPress Content Management", url: "https://wordpress.org/support/article/wordpress-tutorials/", badge: "Essential" },
                    { name: "Content Research & Fact-Checking", url: "https://www.coursera.org/learn/media-literacy", badge: "Recommended" },
                    { name: "Social Media Content Strategy", url: "https://academy.hubspot.com/courses/social-media", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["HubSpot Content Marketing Certification", "Google Digital Garage", "Coursera Creative Writing"],
        timeline: "2–4 months",
    },

    // ══════════════════════════════════════════════════════════════════════════
    //  ENGINEERING (NON-IT)
    // ══════════════════════════════════════════════════════════════════════════
    "Civil Engineer": {
        icon: <Briefcase size={24} />,
        color: "#6b7280",
        company: "Larsen & Toubro (L&T)",
        exam: "GATE CE (for higher roles)",
        tracks: [
            {
                name: "Design Software",
                skills: [
                    { name: "AutoCAD", url: "https://www.autodesk.com/learning/autocad", badge: "Essential" },
                    { name: "STAAD.Pro / ETABS", url: "https://www.bentley.com/en/products/brands/staad", badge: "Essential" },
                    { name: "Revit (BIM)", url: "https://www.autodesk.com/products/revit/", badge: "Recommended" },
                ],
            },
            {
                name: "Core Engineering",
                skills: [
                    { name: "Structural Engineering", url: "https://nptel.ac.in/courses/105/101/105101085/", badge: "Essential" },
                    { name: "Construction Management", url: "https://www.coursera.org/learn/construction-project-management", badge: "Recommended" },
                    { name: "GATE Preparation", url: "https://www.madeeasy.in/", badge: "Advanced" },
                ],
            },
        ],
        certifications: ["GATE CE", "PMP (Project Management)", "AutoCAD Certified User"],
        timeline: "12–24 months (GATE track)",
    },
    "Mechanical Engineer": {
        icon: <Briefcase size={24} />,
        color: "#6b7280",
        company: "L&T / Tata Motors / BHEL",
        exam: "GATE ME (for higher roles)",
        tracks: [
            {
                name: "Design Software",
                skills: [
                    { name: "SolidWorks — 3D Modeling", url: "https://my.solidworks.com/training", badge: "Critical" },
                    { name: "CATIA — Surface & Assembly Design", url: "https://www.3ds.com/products-services/catia/", badge: "Essential" },
                    { name: "ANSYS — FEA & CFD Simulation", url: "https://www.ansys.com/academic/free-student-products", badge: "Essential" },
                ],
            },
            {
                name: "Core Engineering",
                skills: [
                    { name: "Thermodynamics & Heat Transfer", url: "https://nptel.ac.in/courses/112/104/112104118/", badge: "Essential" },
                    { name: "Manufacturing Processes", url: "https://nptel.ac.in/courses/112/107/112107216/", badge: "Essential" },
                    { name: "Quality Control (Six Sigma)", url: "https://www.coursera.org/learn/six-sigma-define-measure-advanced", badge: "Recommended" },
                ],
            },
            {
                name: "Career Advancement",
                skills: [
                    { name: "GATE ME Preparation", url: "https://www.madeeasy.in/", badge: "Advanced" },
                    { name: "AutoCAD for Mechanical", url: "https://www.autodesk.com/learning/autocad", badge: "Essential" },
                    { name: "Project Management (PMP)", url: "https://www.pmi.org/certifications/project-management-pmp", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["GATE ME", "CATIA V5 Certification", "SolidWorks CSWA/CSWP", "Six Sigma Green Belt"],
        timeline: "12–18 months",
    },
    "Electrical Engineer": {
        icon: <Briefcase size={24} />,
        color: "#6b7280",
        company: "NTPC / Adani / BHEL",
        exam: "GATE EE (for PSU jobs)",
        tracks: [
            {
                name: "Core Electrical",
                skills: [
                    { name: "Power Systems & Distribution", url: "https://nptel.ac.in/courses/108/102/108102080/", badge: "Critical" },
                    { name: "Electrical Machines & Drives", url: "https://nptel.ac.in/courses/108/102/108102042/", badge: "Essential" },
                    { name: "Circuit Design & Analysis", url: "https://www.khanacademy.org/science/electrical-engineering", badge: "Essential" },
                ],
            },
            {
                name: "Design & Automation",
                skills: [
                    { name: "AutoCAD Electrical", url: "https://www.autodesk.com/learning/autocad", badge: "Essential" },
                    { name: "PLC & SCADA Programming", url: "https://www.plcacademy.com/", badge: "Essential" },
                    { name: "MATLAB / Simulink", url: "https://www.mathworks.com/learn/tutorials/matlab-onramp.html", badge: "Recommended" },
                ],
            },
            {
                name: "GATE & PSU Prep",
                skills: [
                    { name: "GATE EE Preparation", url: "https://www.madeeasy.in/", badge: "Advanced" },
                    { name: "Safety Protocols & Standards", url: "https://www.osha.gov/electrical", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["GATE EE", "AutoCAD Certified User", "PLC Programming Certificate", "ISA Certification"],
        timeline: "12–18 months (GATE track)",
    },

    // ══════════════════════════════════════════════════════════════════════════
    //  LEGAL
    // ══════════════════════════════════════════════════════════════════════════
    "Legal Advisor": {
        icon: <Award size={24} />,
        color: "#0f1b2d",
        company: "Law Firms / Corporate Legal",
        exam: "Bar Council Enrollment",
        tracks: [
            {
                name: "Core Law",
                skills: [
                    { name: "Constitutional Law", url: "https://www.legalserviceindia.com/legal/articles-on-constitutional-law.html", badge: "Critical" },
                    { name: "Contract Law & Drafting", url: "https://www.coursera.org/learn/contracts", badge: "Critical" },
                    { name: "Corporate Law & Compliance", url: "https://www.coursera.org/learn/corporate-governance", badge: "Essential" },
                ],
            },
            {
                name: "Legal Practice",
                skills: [
                    { name: "Legal Research (SCC Online, Manupatra)", url: "https://www.scconline.com/", badge: "Essential" },
                    { name: "Litigation & Court Procedures", url: "https://www.legalserviceindia.com/legal/articles-on-civil-procedure.html", badge: "Essential" },
                    { name: "Alternative Dispute Resolution (ADR)", url: "https://www.coursera.org/learn/mediation-negotiation", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["Bar Council License (BCI Enrollment)", "LLB / LLM Degree", "Certified Mediator"],
        timeline: "LLB (3-5 yrs) + Bar Council Exam",
    },

    // ══════════════════════════════════════════════════════════════════════════
    //  AGRICULTURE
    // ══════════════════════════════════════════════════════════════════════════
    "Agricultural Scientist": {
        icon: <Award size={24} />,
        color: "#059669",
        company: "ICAR",
        exam: "ICAR JRF / SRF Exam",
        tracks: [
            {
                name: "Core Subjects",
                skills: [
                    { name: "Agronomy & Crop Science", url: "https://www.agri.ucdavis.edu/", badge: "Essential" },
                    { name: "Plant Genetics & Breeding", url: "https://www.coursera.org/learn/plant-genetics", badge: "Essential" },
                    { name: "Soil Science", url: "https://soils.ifas.ufl.edu/florida-soils/", badge: "Essential" },
                ],
            },
            {
                name: "Research Skills",
                skills: [
                    { name: "Statistical Analysis (R)", url: "https://www.r-project.org/", badge: "Recommended" },
                    { name: "Research Paper Writing", url: "https://www.coursera.org/learn/sciwrite", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["M.Sc Agriculture (mandatory)", "ICAR NET"],
        timeline: "Degree + 6 months exam prep",
    },
    "Agriculture Officer": {
        icon: <Award size={24} />,
        color: "#059669",
        company: "State Agriculture Department",
        exam: "State PSC / IBPS AFO",
        tracks: [
            {
                name: "Core Agriculture",
                skills: [
                    { name: "Agronomy & Crop Management", url: "https://www.agri.ucdavis.edu/", badge: "Critical" },
                    { name: "Horticulture & Floriculture", url: "https://www.coursera.org/learn/horticulture", badge: "Essential" },
                    { name: "Soil Science & Fertility", url: "https://soils.ifas.ufl.edu/florida-soils/", badge: "Essential" },
                ],
            },
            {
                name: "Pest & Irrigation",
                skills: [
                    { name: "Integrated Pest Management (IPM)", url: "https://www.epa.gov/safepestcontrol/integrated-pest-management-ipm-principles", badge: "Essential" },
                    { name: "Irrigation & Water Management", url: "https://www.fao.org/land-water/databases-and-software/", badge: "Recommended" },
                    { name: "Agricultural Extension Services", url: "https://www.fao.org/research/", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["B.Sc / M.Sc Agriculture (mandatory)", "IBPS AFO Qualification", "ICAR NET (for research)"],
        timeline: "Degree + 4–8 months exam prep",
    },

    // ══════════════════════════════════════════════════════════════════════════
    //  HOSPITALITY
    // ══════════════════════════════════════════════════════════════════════════
    "Hotel Front Desk Executive": {
        icon: <Briefcase size={24} />,
        color: "#d97706",
        company: "Taj Hotels / Marriott / OYO",
        exam: null,
        tracks: [
            {
                name: "Front Office Skills",
                skills: [
                    { name: "Hotel Reservation Systems (Opera PMS)", url: "https://www.oracle.com/industries/hospitality/hotel-property-management/", badge: "Essential" },
                    { name: "Customer Service Excellence", url: "https://www.coursera.org/learn/customer-service", badge: "Critical" },
                    { name: "Communication & Etiquette", url: "https://www.coursera.org/learn/wharton-communication-foundation", badge: "Essential" },
                ],
            },
            {
                name: "Industry Knowledge",
                skills: [
                    { name: "Hospitality Management Basics", url: "https://www.coursera.org/learn/hospitality-management", badge: "Essential" },
                    { name: "MS Office — Excel & Word", url: "https://support.microsoft.com/en-us/office/excel-video-training-9bc05390-e94c-46af-a5b3-d7c22f6990bb", badge: "Recommended" },
                    { name: "Foreign Language (French/Spanish)", url: "https://www.duolingo.com/", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["Hotel Management Diploma", "Customer Service Professional Certificate", "Opera PMS Training"],
        timeline: "3–6 months (after diploma)",
    },
    "Restaurant Manager": {
        icon: <Briefcase size={24} />,
        color: "#d97706",
        company: "Zomato / Swiggy / Hotel Chains",
        exam: null,
        tracks: [
            {
                name: "Restaurant Operations",
                skills: [
                    { name: "Food Service Management", url: "https://www.coursera.org/learn/food-service-management", badge: "Critical" },
                    { name: "Food Safety & FSSAI Compliance", url: "https://www.fssai.gov.in/cms/training.php", badge: "Critical" },
                    { name: "Inventory & Cost Control", url: "https://www.coursera.org/learn/food-beverage-management", badge: "Essential" },
                ],
            },
            {
                name: "Team & Customer Management",
                skills: [
                    { name: "Staff Scheduling & Training", url: "https://www.coursera.org/learn/managing-human-resources", badge: "Essential" },
                    { name: "Customer Experience & Reviews", url: "https://www.coursera.org/learn/customer-service", badge: "Recommended" },
                    { name: "POS & Restaurant Technology", url: "https://www.youtube.com/results?search_query=restaurant+POS+system+training", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["FSSAI Food Safety Supervisor License", "Hotel Management Degree/Diploma", "ServSafe Food Handler"],
        timeline: "3–6 months",
    },

    // ══════════════════════════════════════════════════════════════════════════
    //  HR
    // ══════════════════════════════════════════════════════════════════════════
    "HR Specialist": {
        icon: <Target size={24} />,
        color: "#7c3aed",
        company: "Reliance Industries",
        exam: null,
        tracks: [
            {
                name: "HR Fundamentals",
                skills: [
                    { name: "Indian Labour Law", url: "https://www.amazon.in/Industrial-Relations-C-B-Memoria/dp/8125947715", badge: "Essential" },
                    { name: "Talent Acquisition & Sourcing", url: "https://www.linkedin.com/learning/topics/talent-acquisition", badge: "Essential" },
                    { name: "HR Analytics", url: "https://www.coursera.org/specializations/people-analytics-hr", badge: "Advanced" },
                ],
            },
            {
                name: "HR Software",
                skills: [
                    { name: "SAP SuccessFactors", url: "https://www.sap.com/india/products/hcm/hxm-suite.html", badge: "Recommended" },
                    { name: "Workday HCM", url: "https://www.workday.com/en-us/solutions/hcm.html", badge: "Recommended" },
                    { name: "Excel / Google Sheets (VLOOKUP, PivotTables)", url: "https://support.microsoft.com/en-us/office/excel-video-training-9bc05390-e94c-46af-a5b3-d7c22f6990bb", badge: "Essential" },
                ],
            },
        ],
        certifications: ["SHRM-CP", "XLRI HR Management", "LinkedIn HR Certification"],
        timeline: "6–12 months (with MBA boost)",
    },

    // ══════════════════════════════════════════════════════════════════════════
    //  INTERNSHIPS (matching scraper titles)
    // ══════════════════════════════════════════════════════════════════════════
    "Software Engineering Intern": {
        icon: <Code size={24} />,
        color: "#0f1b2d",
        company: "Google / Microsoft",
        exam: null,
        tracks: [
            {
                name: "Interview Preparation",
                skills: [
                    { name: "DSA — LeetCode 75", url: "https://leetcode.com/studyplan/leetcode-75/", badge: "Critical" },
                    { name: "Python or C++ — Pick One", url: "https://docs.python.org/3/tutorial/", badge: "Critical" },
                    { name: "Problem Solving Patterns", url: "https://www.educative.io/courses/grokking-the-coding-interview", badge: "Essential" },
                ],
            },
            {
                name: "Project Skills",
                skills: [
                    { name: "Git & GitHub", url: "https://learngitbranching.js.org/", badge: "Essential" },
                    { name: "Build a Portfolio Project", url: "https://roadmap.sh/projects", badge: "Essential" },
                    { name: "Open Source Contributions", url: "https://github.com/firstcontributions/first-contributions", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["HackerRank Problem Solving Certificate", "LeetCode Contest Badges", "GitHub Arctic Code Vault Contributor"],
        timeline: "2–4 months",
    },
    "SDE Intern": {
        icon: <Code size={24} />,
        color: "#0f1b2d",
        company: "Amazon",
        exam: null,
        tracks: [
            {
                name: "Coding Prep",
                skills: [
                    { name: "DSA — Striver's SDE Sheet", url: "https://takeuforward.org/interviews/strivers-sde-sheet-top-coding-interview-problems/", badge: "Critical" },
                    { name: "OOP Concepts (Java/C++)", url: "https://www.javatpoint.com/java-oops-concepts", badge: "Essential" },
                    { name: "System Design Basics", url: "https://github.com/donnemartin/system-design-primer", badge: "Recommended" },
                ],
            },
            {
                name: "Amazon-Specific",
                skills: [
                    { name: "Amazon Leadership Principles", url: "https://www.amazon.jobs/en/principles", badge: "Essential" },
                    { name: "Behavioral Interview Prep (STAR Method)", url: "https://www.amazon.jobs/en/landing_pages/in-person-interview", badge: "Essential" },
                    { name: "AWS Fundamentals", url: "https://aws.amazon.com/training/", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["AWS Cloud Practitioner", "HackerRank Certificates"],
        timeline: "2–4 months",
    },
    "Data Science Intern": {
        icon: <BarChart2 size={24} />,
        color: "#059669",
        company: "Flipkart",
        exam: null,
        tracks: [
            {
                name: "Core Skills",
                skills: [
                    { name: "Python — Pandas, NumPy, Matplotlib", url: "https://pandas.pydata.org/docs/getting_started/", badge: "Critical" },
                    { name: "Machine Learning — Scikit-Learn", url: "https://scikit-learn.org/stable/tutorial/index.html", badge: "Critical" },
                    { name: "SQL for Data Extraction", url: "https://sqlzoo.net/", badge: "Essential" },
                ],
            },
            {
                name: "Projects & Portfolio",
                skills: [
                    { name: "Kaggle Competitions", url: "https://www.kaggle.com/competitions", badge: "Essential" },
                    { name: "Statistics & Hypothesis Testing", url: "https://www.khanacademy.org/math/statistics-probability", badge: "Essential" },
                    { name: "Data Visualization with Seaborn", url: "https://seaborn.pydata.org/tutorial.html", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["Kaggle Competition Badges", "IBM Data Science Professional Certificate", "Google Data Analytics"],
        timeline: "2–4 months",
    },
    "Product Design Intern": {
        icon: <Target size={24} />,
        color: "#e11d48",
        company: "Swiggy",
        exam: null,
        tracks: [
            {
                name: "Design Fundamentals",
                skills: [
                    { name: "Figma — Components & Auto Layout", url: "https://www.figma.com/resources/learn-design/", badge: "Critical" },
                    { name: "Design Thinking Process", url: "https://www.interaction-design.org/courses/design-thinking-the-beginner-s-guide", badge: "Critical" },
                    { name: "Color Theory & Typography", url: "https://www.canva.com/designschool/courses/canva-typography/", badge: "Essential" },
                ],
            },
            {
                name: "Portfolio Building",
                skills: [
                    { name: "Case Study Writing", url: "https://www.nngroup.com/articles/ux-case-study-portfolio/", badge: "Essential" },
                    { name: "Usability Testing Methods", url: "https://www.nngroup.com/articles/usability-testing-101/", badge: "Essential" },
                    { name: "Dribbble / Behance Portfolio", url: "https://dribbble.com/stories/categories/tips-tutorials", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["Google UX Design Certificate", "Figma UI/UX Design Badge"],
        timeline: "2–4 months",
    },
    "Backend Engineering Intern": {
        icon: <Database size={24} />,
        color: "#7c3aed",
        company: "Razorpay",
        exam: null,
        tracks: [
            {
                name: "Backend Core",
                skills: [
                    { name: "Go / Python / Ruby — Pick One", url: "https://go.dev/tour/welcome/1", badge: "Critical" },
                    { name: "REST API Design & Best Practices", url: "https://restfulapi.net/", badge: "Critical" },
                    { name: "PostgreSQL & Database Design", url: "https://www.postgresqltutorial.com/", badge: "Essential" },
                ],
            },
            {
                name: "Distributed Systems",
                skills: [
                    { name: "Microservices Patterns", url: "https://microservices.io/patterns/microservices.html", badge: "Essential" },
                    { name: "Redis & Caching Strategies", url: "https://redis.io/docs/getting-started/", badge: "Recommended" },
                    { name: "Message Queues (Kafka / RabbitMQ)", url: "https://kafka.apache.org/quickstart", badge: "Advanced" },
                ],
            },
        ],
        certifications: ["AWS Cloud Practitioner", "MongoDB Associate Developer"],
        timeline: "2–4 months",
    },
    "Frontend Developer Intern": {
        icon: <Code size={24} />,
        color: "#2563eb",
        company: "PhonePe",
        exam: null,
        tracks: [
            {
                name: "Frontend Essentials",
                skills: [
                    { name: "React.js — Hooks, Context, Router", url: "https://react.dev/learn", badge: "Critical" },
                    { name: "JavaScript ES6+ Deep Dive", url: "https://javascript.info/", badge: "Critical" },
                    { name: "CSS Grid, Flexbox & Animations", url: "https://web.dev/learn/css/", badge: "Essential" },
                ],
            },
            {
                name: "Performance & Tooling",
                skills: [
                    { name: "TypeScript Fundamentals", url: "https://www.typescriptlang.org/docs/", badge: "Essential" },
                    { name: "Webpack / Vite Build Tools", url: "https://vitejs.dev/guide/", badge: "Recommended" },
                    { name: "Responsive Design & Accessibility", url: "https://web.dev/accessible/", badge: "Essential" },
                ],
            },
        ],
        certifications: ["Meta Front-End Developer Certificate", "freeCodeCamp Responsive Web Design"],
        timeline: "2–3 months",
    },
    "Machine Learning Intern": {
        icon: <BarChart2 size={24} />,
        color: "#059669",
        company: "TCS Research",
        exam: null,
        tracks: [
            {
                name: "ML Foundations",
                skills: [
                    { name: "PyTorch — Tensors, Autograd, Models", url: "https://pytorch.org/tutorials/beginner/deep_learning_60min_blitz.html", badge: "Critical" },
                    { name: "TensorFlow & Keras", url: "https://www.tensorflow.org/tutorials", badge: "Critical" },
                    { name: "Math for ML — Linear Algebra & Calculus", url: "https://www.coursera.org/specializations/mathematics-machine-learning", badge: "Essential" },
                ],
            },
            {
                name: "Research & NLP",
                skills: [
                    { name: "NLP with Hugging Face Transformers", url: "https://huggingface.co/learn/nlp-course/", badge: "Essential" },
                    { name: "Computer Vision with OpenCV", url: "https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html", badge: "Essential" },
                    { name: "Reading Research Papers (arXiv)", url: "https://arxiv.org/", badge: "Advanced" },
                ],
            },
        ],
        certifications: ["DeepLearning.AI TensorFlow Developer", "Stanford ML Specialization (Coursera)"],
        timeline: "3–6 months",
    },
    "Cloud Engineering Intern": {
        icon: <Cloud size={24} />,
        color: "#2563eb",
        company: "IBM India",
        exam: null,
        tracks: [
            {
                name: "Cloud Platforms",
                skills: [
                    { name: "AWS — EC2, S3, Lambda, IAM", url: "https://aws.amazon.com/training/", badge: "Critical" },
                    { name: "Docker & Containerization", url: "https://docs.docker.com/get-started/", badge: "Critical" },
                    { name: "Kubernetes Basics", url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/", badge: "Essential" },
                ],
            },
            {
                name: "Infrastructure & Automation",
                skills: [
                    { name: "Terraform — Infrastructure as Code", url: "https://developer.hashicorp.com/terraform/tutorials", badge: "Essential" },
                    { name: "Linux System Administration", url: "https://linuxjourney.com/", badge: "Essential" },
                    { name: "CI/CD with GitHub Actions", url: "https://docs.github.com/en/actions", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["AWS Cloud Practitioner", "Google Cloud Digital Leader"],
        timeline: "2–4 months",
    },
    "Cybersecurity Intern": {
        icon: <Shield size={24} />,
        color: "#dc2626",
        company: "Infosys",
        exam: null,
        tracks: [
            {
                name: "Security Fundamentals",
                skills: [
                    { name: "Networking — TCP/IP, DNS, Firewalls", url: "https://www.comptia.org/certifications/network", badge: "Critical" },
                    { name: "Linux for Security (Kali Linux)", url: "https://www.kali.org/docs/", badge: "Critical" },
                    { name: "OWASP Top 10 Vulnerabilities", url: "https://owasp.org/www-project-top-ten/", badge: "Essential" },
                ],
            },
            {
                name: "Hands-on Practice",
                skills: [
                    { name: "TryHackMe — Complete Beginner Path", url: "https://tryhackme.com/path/outline/beginner", badge: "Essential" },
                    { name: "Wireshark — Network Analysis", url: "https://www.wireshark.org/docs/wsug_html_chunked/", badge: "Recommended" },
                    { name: "Vulnerability Scanning (Nmap, Nessus)", url: "https://nmap.org/book/man.html", badge: "Advanced" },
                ],
            },
        ],
        certifications: ["CompTIA Security+ (Prep)", "TryHackMe Completion Badge"],
        timeline: "2–4 months",
    },
    "Marketing Intern": {
        icon: <Target size={24} />,
        color: "#d97706",
        company: "Zomato",
        exam: null,
        tracks: [
            {
                name: "Marketing Channels",
                skills: [
                    { name: "Social Media Strategy (Instagram, LinkedIn)", url: "https://www.facebook.com/business/learn", badge: "Critical" },
                    { name: "Content Calendar & Scheduling", url: "https://buffer.com/resources/social-media-marketing-strategy/", badge: "Essential" },
                    { name: "Canva for Marketing Creatives", url: "https://www.canva.com/designschool/", badge: "Essential" },
                ],
            },
            {
                name: "Analytics & Campaigns",
                skills: [
                    { name: "Google Analytics & UTM Tracking", url: "https://analytics.google.com/analytics/academy/", badge: "Essential" },
                    { name: "Influencer Marketing Basics", url: "https://www.coursera.org/learn/influencer-marketing-strategy", badge: "Recommended" },
                    { name: "Market Research & Competitor Analysis", url: "https://www.coursera.org/learn/market-research", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["Google Digital Marketing Certificate", "HubSpot Social Media Certification"],
        timeline: "1–3 months",
    },
    "Finance Intern": {
        icon: <BarChart2 size={24} />,
        color: "#d97706",
        company: "Deloitte",
        exam: null,
        tracks: [
            {
                name: "Finance Essentials",
                skills: [
                    { name: "Financial Statements — Balance Sheet, P&L", url: "https://www.coursera.org/learn/wharton-accounting", badge: "Critical" },
                    { name: "Excel — Financial Formulas & Pivot Tables", url: "https://support.microsoft.com/en-us/office/excel-video-training-9bc05390-e94c-46af-a5b3-d7c22f6990bb", badge: "Critical" },
                    { name: "Basic Audit Procedures", url: "https://www.coursera.org/learn/understanding-financial-statements", badge: "Essential" },
                ],
            },
            {
                name: "Industry Tools",
                skills: [
                    { name: "Tally Prime — Vouchers & Ledgers", url: "https://tallysolutions.com/learning-hub/", badge: "Essential" },
                    { name: "Financial Ratios & Analysis", url: "https://www.investopedia.com/terms/f/financialratio.asp", badge: "Recommended" },
                    { name: "GST Filing Basics", url: "https://www.gst.gov.in/", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["Tally Certified Professional", "ICAI Accounting Technician (Foundation)"],
        timeline: "1–3 months",
    },
    "Content Writing Intern": {
        icon: <BookOpen size={24} />,
        color: "#7c3aed",
        company: "BYJU'S",
        exam: null,
        tracks: [
            {
                name: "Writing Mastery",
                skills: [
                    { name: "Blog Writing & Article Structure", url: "https://www.coursera.org/learn/creative-writing-the-craft-of-plot", badge: "Critical" },
                    { name: "SEO Content Optimization", url: "https://moz.com/beginners-guide-to-seo", badge: "Essential" },
                    { name: "Grammar & Style (Grammarly + Hemingway)", url: "https://www.grammarly.com/blog/category/handbook/", badge: "Essential" },
                ],
            },
            {
                name: "EdTech Writing",
                skills: [
                    { name: "Simplifying Complex Topics for Students", url: "https://www.edutopia.org/topic/writing-skills", badge: "Essential" },
                    { name: "Research & Fact-Checking Skills", url: "https://www.coursera.org/learn/media-literacy", badge: "Recommended" },
                    { name: "WordPress / CMS Publishing", url: "https://wordpress.org/support/article/wordpress-tutorials/", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["HubSpot Content Marketing Certificate", "Google Fundamentals of Digital Marketing"],
        timeline: "1–2 months",
    },
    "HR Intern": {
        icon: <Briefcase size={24} />,
        color: "#7c3aed",
        company: "Wipro",
        exam: null,
        tracks: [
            {
                name: "HR Operations",
                skills: [
                    { name: "Recruitment Process — Screening to Onboarding", url: "https://www.linkedin.com/learning/topics/talent-acquisition", badge: "Critical" },
                    { name: "Employee Engagement Activities", url: "https://www.coursera.org/learn/managing-human-resources", badge: "Essential" },
                    { name: "Excel for HR — Attendance & MIS Reports", url: "https://support.microsoft.com/en-us/office/excel-video-training-9bc05390-e94c-46af-a5b3-d7c22f6990bb", badge: "Essential" },
                ],
            },
            {
                name: "HR Tools & Laws",
                skills: [
                    { name: "ATS (Applicant Tracking Systems)", url: "https://www.coursera.org/specializations/people-analytics-hr", badge: "Recommended" },
                    { name: "Indian Labour Laws — Basics", url: "https://www.legalserviceindia.com/legal/articles-on-labour-laws.html", badge: "Recommended" },
                    { name: "Interview Coordination Skills", url: "https://www.coursera.org/learn/interviewing", badge: "Essential" },
                ],
            },
        ],
        certifications: ["SHRM Essentials", "LinkedIn Recruiting Certification"],
        timeline: "1–2 months",
    },
    "Civil Engineering Intern": {
        icon: <Briefcase size={24} />,
        color: "#6b7280",
        company: "L&T",
        exam: null,
        tracks: [
            {
                name: "Site & Design",
                skills: [
                    { name: "AutoCAD — 2D Drafting & Layouts", url: "https://www.autodesk.com/learning/autocad", badge: "Critical" },
                    { name: "Site Supervision & Quality Checks", url: "https://www.coursera.org/learn/construction-project-management", badge: "Essential" },
                    { name: "STAAD.Pro — Structural Analysis Basics", url: "https://www.bentley.com/en/products/brands/staad", badge: "Essential" },
                ],
            },
            {
                name: "Project Support",
                skills: [
                    { name: "Quantity Estimation & BOQ", url: "https://nptel.ac.in/courses/105/101/105101085/", badge: "Essential" },
                    { name: "Safety & Compliance on Site", url: "https://www.osha.gov/training/outreach", badge: "Recommended" },
                    { name: "Reporting & MS Project", url: "https://support.microsoft.com/en-us/project", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["AutoCAD Certified User", "Construction Safety Certificate"],
        timeline: "During internship (2–6 months)",
    },
    "UI/UX Design Intern": {
        icon: <Target size={24} />,
        color: "#e11d48",
        company: "Zomato",
        exam: null,
        tracks: [
            {
                name: "UX Process",
                skills: [
                    { name: "User Personas & Journey Maps", url: "https://www.nngroup.com/articles/persona/", badge: "Critical" },
                    { name: "Wireframing in Figma", url: "https://www.figma.com/resources/learn-design/", badge: "Critical" },
                    { name: "Heuristic Evaluation & Usability", url: "https://www.nngroup.com/articles/ten-usability-heuristics/", badge: "Essential" },
                ],
            },
            {
                name: "Visual Design",
                skills: [
                    { name: "Adobe Creative Suite — Photoshop, Illustrator", url: "https://helpx.adobe.com/photoshop/tutorials.html", badge: "Essential" },
                    { name: "Motion Design (After Effects / Lottie)", url: "https://lottiefiles.com/courses", badge: "Recommended" },
                    { name: "Design System Documentation", url: "https://www.designsystems.com/", badge: "Advanced" },
                ],
            },
        ],
        certifications: ["Google UX Design Certificate", "Adobe Certified Professional"],
        timeline: "2–3 months",
    },
    "Summer Analyst": {
        icon: <BarChart2 size={24} />,
        color: "#0f1b2d",
        company: "Goldman Sachs",
        exam: null,
        tracks: [
            {
                name: "Quantitative Finance",
                skills: [
                    { name: "Python for Quantitative Analysis", url: "https://www.coursera.org/learn/python-statistics-financial-analysis", badge: "Critical" },
                    { name: "Financial Mathematics & Stochastics", url: "https://www.coursera.org/learn/financial-engineering-1", badge: "Critical" },
                    { name: "SQL for Financial Data Queries", url: "https://sqlzoo.net/", badge: "Essential" },
                ],
            },
            {
                name: "Investment Banking Skills",
                skills: [
                    { name: "Valuation — DCF, Multiples, LBO", url: "https://www.wallstreetprep.com/", badge: "Essential" },
                    { name: "Excel Financial Modeling", url: "https://corporatefinanceinstitute.com/resources/financial-modeling/", badge: "Essential" },
                    { name: "Bloomberg Terminal Navigation", url: "https://www.bloomberg.com/professional/solution/bloomberg-terminal/", badge: "Advanced" },
                ],
            },
        ],
        certifications: ["CFA Level I (Prep)", "Bloomberg Market Concepts (BMC)", "Wall Street Prep Financial Modeling"],
        timeline: "3–6 months",
    },
    "Operations Intern": {
        icon: <Briefcase size={24} />,
        color: "#d97706",
        company: "Uber India",
        exam: null,
        tracks: [
            {
                name: "Operations & Analytics",
                skills: [
                    { name: "Data Analysis with Excel & Pivot Tables", url: "https://support.microsoft.com/en-us/office/excel-video-training-9bc05390-e94c-46af-a5b3-d7c22f6990bb", badge: "Critical" },
                    { name: "Python for Business Analysis", url: "https://www.coursera.org/learn/python-for-data-science", badge: "Essential" },
                    { name: "Process Optimization & Lean", url: "https://www.coursera.org/learn/lean-six-sigma", badge: "Recommended" },
                ],
            },
            {
                name: "City Operations (Ride-hailing)",
                skills: [
                    { name: "Supply-Demand Balancing", url: "https://www.coursera.org/learn/supply-chain-management", badge: "Essential" },
                    { name: "SQL for Operations Dashboards", url: "https://sqlzoo.net/", badge: "Essential" },
                    { name: "Stakeholder Communication", url: "https://www.coursera.org/learn/wharton-communication-foundation", badge: "Recommended" },
                ],
            },
        ],
        certifications: ["Lean Six Sigma White Belt", "Google Data Analytics Certificate"],
        timeline: "1–3 months",
    },
    "AI Research Intern": {
        icon: <BarChart2 size={24} />,
        color: "#059669",
        company: "NVIDIA",
        exam: null,
        tracks: [
            {
                name: "Deep Learning & GPU Computing",
                skills: [
                    { name: "CUDA Programming Basics", url: "https://developer.nvidia.com/cuda-education-training", badge: "Critical" },
                    { name: "PyTorch — Advanced Model Training", url: "https://pytorch.org/tutorials/", badge: "Critical" },
                    { name: "Transformer Architecture (Attention Is All You Need)", url: "https://jalammar.github.io/illustrated-transformer/", badge: "Essential" },
                ],
            },
            {
                name: "Research Methodology",
                skills: [
                    { name: "Reading & Reproducing ML Papers", url: "https://paperswithcode.com/", badge: "Essential" },
                    { name: "Generative AI — GANs, Diffusion, LLMs", url: "https://huggingface.co/learn/nlp-course/", badge: "Essential" },
                    { name: "Experiment Tracking (Weights & Biases)", url: "https://wandb.ai/site/tutorials", badge: "Advanced" },
                ],
            },
        ],
        certifications: ["NVIDIA Deep Learning Institute Certificate", "DeepLearning.AI Specialization"],
        timeline: "3–6 months",
    },
};

// Generic fallback for unmatched jobs
const GENERIC_DATA = {
    icon: <BookOpen size={24} />,
    color: "#0f1b2d",
    tracks: [
        {
            name: "Universal Skills",
            skills: [
                { name: "Communication & Presentation", url: "https://www.coursera.org/learn/wharton-communication-foundation", badge: "Essential" },
                { name: "MS Office / Google Workspace", url: "https://support.google.com/a/users/answer/9282959", badge: "Essential" },
                { name: "Critical Thinking", url: "https://www.coursera.org/learn/critical-thinking-skills", badge: "Recommended" },
                { name: "LinkedIn Profile Optimisation", url: "https://university.linkedin.com/", badge: "Essential" },
            ],
        },
    ],
    certifications: ["Relevant domain certification", "Communication certification"],
    timeline: "Depends on the role",
};

const badgeConfig = {
    "Critical": { bg: '#fee2e2', color: '#dc2626' },
    "Essential": { bg: 'rgba(15,27,45,0.06)', color: '#0f1b2d' },
    "Recommended": { bg: '#d1fae5', color: '#059669' },
    "Advanced": { bg: '#fef3c7', color: '#d97706' },
};

// ─── Smart fuzzy matching ──────────────────────────────────────────────────────
// Maps ANY job title to the best-matching LEARNING_DB entry using keyword scoring
const MATCH_KEYWORDS = {
    "Software Development Engineer": ["software", "sde", "developer", "engineer", "programming", "coding"],
    "Software Development Engineer (SDE I)": ["sde i", "sde 1", "sde1"],
    "Full Stack Developer": ["full stack", "fullstack", "full-stack", "mern", "mean"],
    "Data Scientist": ["data scientist", "data science", "machine learning", "ml engineer", "ai engineer", "artificial intelligence"],
    "Data Analyst": ["data analyst", "data analysis", "business analyst", "analytics", "bi analyst"],
    "DevOps Engineer": ["devops", "site reliability", "sre", "infrastructure", "platform engineer"],
    "Mobile App Developer": ["mobile", "android", "ios", "flutter", "react native", "app developer"],
    "Cyber Security Analyst": ["cyber", "security", "infosec", "penetration", "ethical hacking", "soc"],
    "QA Automation Engineer": ["qa", "quality", "testing", "automation", "test engineer", "sdet"],
    "Cloud Solutions Architect": ["cloud architect", "solutions architect", "cloud engineer", "aws architect", "azure architect"],
    "UI/UX Designer": ["ui", "ux", "designer", "product design", "user experience", "user interface", "graphic"],
    "Bank Probationary Officer (PO)": ["probationary officer", "bank po", "ibps po", "sbi po"],
    "Junior Associate": ["junior associate", "bank clerk", "sbi clerk"],
    "Bank Clerk": ["bank clerk", "ibps clerk", "banking clerk"],
    "Financial Analyst": ["financial analyst", "finance analyst", "investment analyst"],
    "Chartered Accountant": ["chartered accountant", "ca ", "icai", "accounting"],
    "Tax Consultant": ["tax", "gst", "taxation", "tax consultant"],
    "UPSC Civil Services (IAS/IPS)": ["upsc", "civil services", "ias", "ips", "civil servant", "administrative"],
    "SSC CGL - Tax Assistant": ["ssc", "cgl", "staff selection", "tax assistant"],
    "Railway Recruitment (RRB NTPC)": ["railway", "rrb", "ntpc", "train"],
    "State Police Constable": ["police", "constable", "law enforcement"],
    "Defence (Army/Navy/Air Force)": ["defence", "defense", "army", "navy", "air force", "military", "nda", "cds", "agniveer"],
    "Delivery Executive": ["delivery", "rider", "courier", "last mile"],
    "Warehouse Associate": ["warehouse", "godown", "stockroom", "fulfillment"],
    "Supply Chain Coordinator": ["supply chain", "procurement", "logistics coordinator", "scm"],
    "Primary School Teacher (TET)": ["teacher", "tet", "ctet", "primary school", "teaching"],
    "College Lecturer": ["lecturer", "professor", "faculty", "ugc net", "academic"],
    "Online Tutor": ["tutor", "online teaching", "coaching", "edtech"],
    "Staff Nurse": ["nurse", "nursing", "staff nurse", "gnm", "bsc nursing"],
    "Pharmacist": ["pharmacist", "pharmacy", "drug", "pharma", "d.pharm", "b.pharm"],
    "Hospital Administrator": ["hospital admin", "healthcare management", "hospital management"],
    "District Medical Officer": ["medical officer", "dmo", "mbbs", "cms", "public health"],
    "Marketing Manager": ["marketing manager", "brand manager", "growth"],
    "Digital Marketing Executive": ["digital marketing", "seo", "sem", "google ads", "social media marketing"],
    "Sales Executive": ["sales", "business development", "bde", "sales executive", "account executive"],
    "Content Writer": ["content writer", "copywriter", "blog", "technical writer", "content creation"],
    "Civil Engineer": ["civil engineer", "construction", "structural", "autocad", "building"],
    "Mechanical Engineer": ["mechanical", "manufacturing", "automobile", "solidworks", "catia"],
    "Electrical Engineer": ["electrical", "power", "plc", "scada", "electronics"],
    "Legal Advisor": ["legal", "law", "advocate", "lawyer", "attorney", "litigation"],
    "Agricultural Scientist": ["agricultural scientist", "agri research", "icar"],
    "Agriculture Officer": ["agriculture", "agri", "farming", "horticulture", "crop"],
    "Hotel Front Desk Executive": ["hotel", "front desk", "reception", "hospitality"],
    "Restaurant Manager": ["restaurant", "food service", "chef", "catering", "f&b"],
    "HR Specialist": ["hr", "human resource", "talent", "recruitment", "people operations"],
    "Software Engineering Intern": ["software intern", "swe intern", "engineering intern"],
    "SDE Intern": ["sde intern", "developer intern"],
    "Data Science Intern": ["data science intern", "ml intern", "analytics intern"],
    "Product Design Intern": ["product design intern", "design intern"],
    "Backend Engineering Intern": ["backend intern", "server intern", "api intern"],
    "Frontend Developer Intern": ["frontend intern", "ui intern", "react intern"],
    "Machine Learning Intern": ["machine learning intern", "deep learning intern", "ai intern", "research intern"],
    "Cloud Engineering Intern": ["cloud intern", "devops intern", "infra intern"],
    "Cybersecurity Intern": ["cybersecurity intern", "security intern", "infosec intern"],
    "Marketing Intern": ["marketing intern", "social media intern", "brand intern"],
    "Finance Intern": ["finance intern", "accounting intern", "audit intern"],
    "Content Writing Intern": ["content intern", "writing intern", "editorial intern"],
    "HR Intern": ["hr intern", "recruitment intern", "people intern"],
    "Civil Engineering Intern": ["civil intern", "construction intern", "site intern"],
    "UI/UX Design Intern": ["ux intern", "ui intern", "design intern"],
    "Summer Analyst": ["summer analyst", "analyst intern", "investment banking intern"],
    "Operations Intern": ["operations intern", "ops intern", "logistics intern"],
    "AI Research Intern": ["ai research", "nvidia intern", "research intern", "deep learning intern"],
};

function findBestMatch(title) {
    // 1. Exact match
    if (LEARNING_DB[title]) return LEARNING_DB[title];

    const titleLower = title.toLowerCase();

    // 2. Case-insensitive exact match
    for (const key of Object.keys(LEARNING_DB)) {
        if (key.toLowerCase() === titleLower) return LEARNING_DB[key];
    }

    // 3. Substring match (title contains a DB key or vice versa)
    for (const key of Object.keys(LEARNING_DB)) {
        if (titleLower.includes(key.toLowerCase()) || key.toLowerCase().includes(titleLower)) {
            return LEARNING_DB[key];
        }
    }

    // 4. Keyword scoring — find best domain match
    let bestKey = null;
    let bestScore = 0;
    for (const [key, keywords] of Object.entries(MATCH_KEYWORDS)) {
        let score = 0;
        for (const kw of keywords) {
            if (titleLower.includes(kw)) score += kw.length; // longer matches = stronger signal
        }
        if (score > bestScore) {
            bestScore = score;
            bestKey = key;
        }
    }
    if (bestKey && bestScore >= 3) return LEARNING_DB[bestKey];

    // 5. Fallback
    return GENERIC_DATA;
}

const LearningResources = () => {
    const [searchParams] = useSearchParams();
    const jobTitle = searchParams.get('job') || '';
    const [selected, setSelected] = useState(jobTitle || Object.keys(LEARNING_DB)[0]);
    const [availableJobs, setAvailableJobs] = useState([]);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const res = await api.get('jobs/');
                setAvailableJobs(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchJobs();
    }, []);

    const data = findBestMatch(selected);

    // Module progress - starts at 0 for new users (no persistent tracking yet)
    const totalModules = data.tracks.length + 1; // +1 for certifications
    const completedModules = 0;
    const progressPercent = Math.round((completedModules / totalModules) * 100);

    return (
        <div className="container animate-fade-in" style={{ paddingTop: '1.5rem', maxWidth: '700px' }}>
            {/* Role Header Card */}
            <div className="card" style={{ padding: '1.5rem', marginBottom: '1.25rem', background: 'white' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div style={{
                        width: '44px', height: '44px', borderRadius: 'var(--radius-md)',
                        background: data.color, display: 'flex', alignItems: 'center',
                        justifyContent: 'center', color: 'white'
                    }}>
                        {data.icon}
                    </div>
                    <div>
                        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', margin: 0, color: 'var(--primary)' }}>
                            {selected}
                        </h1>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
                            {data.company || "General Industry"} {data.exam ? `• 📝 ${data.exam}` : ''}
                        </p>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-light)' }}>
                        OVERALL JOURNEY
                    </span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>{progressPercent}%</span>
                </div>
                <div className="progress-bar" style={{ marginBottom: '1rem' }}>
                    <div className="progress-bar-fill" style={{ width: `${progressPercent}%`, background: data.color }} />
                </div>

                <NavLink to={`/learn?job=${encodeURIComponent(selected)}`} className="btn btn-primary" style={{
                    width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-lg)', fontSize: '0.9rem',
                    background: data.color
                }}>
                    Continue Learning <ArrowRight size={16} />
                </NavLink>
            </div>

            {/* Role Selector */}
            <div className="card" style={{ padding: '1rem', marginBottom: '1.5rem' }}>
                <label style={{ marginBottom: '0.5rem' }}>Select a Job Role</label>
                <select
                    value={selected}
                    onChange={e => setSelected(e.target.value)}
                    style={{ marginBottom: 0 }}
                >
                    {!Object.keys(LEARNING_DB).includes(selected) && (
                        <option value={selected}>{selected} — General Industry</option>
                    )}
                    {/* Dynamically fetched jobs not in LEARNING_DB */}
                    {availableJobs
                        .filter(job => !Object.keys(LEARNING_DB).includes(job.title) && job.title !== selected)
                        .map(job => (
                            <option key={job.id} value={job.title}>{job.title} — {job.company_name}</option>
                        ))}

                    {/* Hardcoded LEARNING_DB jobs */}
                    {Object.keys(LEARNING_DB).map(title => (
                        <option key={title} value={title}>{title} — {LEARNING_DB[title].company}</option>
                    ))}
                </select>
                <Link to="/jobs" style={{ display: 'block', marginTop: '0.75rem', color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 600 }}>
                    ← Back to All Jobs
                </Link>
            </div>

            {/* Milestones */}
            <div className="card" style={{ padding: '1rem', marginBottom: '1.5rem' }}>
                <p style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-light)', marginBottom: '0.75rem' }}>
                    MILESTONES EARNED
                </p>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    {data.certifications?.slice(0, 4).map((_, i) => (
                        <div key={i} style={{
                            width: '36px', height: '36px', borderRadius: 'var(--radius-sm)',
                            background: 'var(--surface)',
                            border: '1px solid var(--border)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: 'var(--text-light)'
                        }}>
                            <Lock size={14} />
                        </div>
                    ))}
                </div>
            </div>

            {/* Timeline Modules */}
            <div className="timeline" style={{ marginBottom: '2rem' }}>
                {data.tracks.map((track, i) => {
                    const status = i === 0 ? 'active' : 'locked';
                    const statusLabel = status === 'completed' ? 'COMPLETED' : status === 'active' ? 'IN PROGRESS' : 'LOCKED';
                    const statusColor = status === 'completed' ? 'var(--accent)' : status === 'active' ? 'var(--primary)' : 'var(--text-light)';
                    const statusBg = status === 'completed' ? 'var(--accent-light)' : status === 'active' ? 'rgba(15,27,45,0.08)' : 'var(--surface)';

                    return (
                        <div key={i} className="timeline-item">
                            <div className={`timeline-dot ${status}`} />
                            <div className="card" style={{
                                padding: '1.25rem', opacity: status === 'locked' ? 0.6 : 1,
                                border: status === 'active' ? '2px solid var(--primary)' : '1px solid var(--border)'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                                    <p style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-light)', margin: 0 }}>
                                        MODULE {String(i + 1).padStart(2, '0')} {status === 'active' && '• ACTIVE NOW'}
                                    </p>
                                    <span style={{
                                        fontSize: '0.6rem', fontWeight: 800, padding: '0.2rem 0.5rem',
                                        borderRadius: 'var(--radius-full)', background: statusBg, color: statusColor,
                                        textTransform: 'uppercase', letterSpacing: '0.04em'
                                    }}>
                                        {statusLabel}
                                    </span>
                                </div>

                                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.35rem', color: 'var(--text-main)' }}>
                                    {track.name}
                                </h3>

                                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '0.75rem' }}>
                                    {track.skills.map(s => s.name).join(', ')}
                                </p>

                                {/* Sub-items */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: status === 'active' ? '1rem' : 0 }}>
                                    {track.skills.map((skill, j) => {
                                        const b = badgeConfig[skill.badge] || badgeConfig.Essential;
                                        const isCompleted = status === 'completed' || (status === 'active' && j < 1);
                                        return (
                                            <div key={j} style={{
                                                display: 'flex', alignItems: 'center', gap: '0.5rem',
                                                padding: '0.5rem 0.65rem', background: 'var(--surface)',
                                                borderRadius: 'var(--radius-md)', fontSize: '0.82rem'
                                            }}>
                                                {isCompleted ? (
                                                    <CheckCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                                                ) : (
                                                    <div style={{ width: '15px', height: '15px', borderRadius: '50%', border: '1.5px solid var(--border)', flexShrink: 0 }} />
                                                )}
                                                <span style={{ flex: 1, fontWeight: 500, color: 'var(--text-secondary)' }}>{skill.name}</span>
                                                <a href={skill.url} target="_blank" rel="noopener noreferrer"
                                                    style={{ fontSize: '0.7rem', color: data.color, fontWeight: 600, textDecoration: 'none' }}>
                                                    <ExternalLink size={12} />
                                                </a>
                                            </div>
                                        );
                                    })}
                                </div>

                                {status === 'active' && (
                                    <button className="btn btn-primary" style={{
                                        width: '100%', padding: '0.7rem', borderRadius: 'var(--radius-md)',
                                        fontSize: '0.85rem', background: data.color
                                    }}>
                                        Start Next Lesson
                                    </button>
                                )}

                                {status === 'completed' && (
                                    <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                                        <span style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                            <BookOpen size={13} /> Notes
                                        </span>
                                        <span style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                            <Play size={13} /> Replay
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}

                {/* Certifications Module */}
                <div className="timeline-item">
                    <div className="timeline-dot" />
                    <div className="card" style={{ padding: '1.25rem', opacity: 0.6 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                            <p style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-light)', margin: 0 }}>
                                FINAL STEP
                            </p>
                            <span style={{
                                fontSize: '0.6rem', fontWeight: 800, padding: '0.2rem 0.5rem',
                                borderRadius: 'var(--radius-full)', background: 'var(--surface)', color: 'var(--text-light)',
                                textTransform: 'uppercase'
                            }}>
                                LOCKED
                            </span>
                        </div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.35rem' }}>Certifications to Target</h3>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
                            {data.certifications?.join(' • ')}
                        </p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '0.5rem' }}>
                            ⏱ Timeline: {data.timeline}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LearningResources;
