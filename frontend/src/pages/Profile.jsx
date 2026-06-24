import React, { useState } from 'react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import { Upload, FileText, BarChart, Mic, CheckCircle, ArrowRight, Bell, AlertTriangle, Sparkles, TrendingUp, Eye } from 'lucide-react';

const CircularGauge = ({ value, size = 120, strokeWidth = 10 }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (value / 100) * circumference;
    const color = value >= 70 ? 'var(--accent)' : value >= 40 ? 'var(--warning)' : 'var(--error)';
    const label = value >= 70 ? 'STRONG' : value >= 40 ? 'MODERATE' : 'NEEDS WORK';

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
            <p style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-light)' }}>RESUME SCORE</p>
            <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: size, height: size }}>
                <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
                    <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--border-light)" strokeWidth={strokeWidth} />
                    <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={strokeWidth}
                        strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
                        style={{ transition: 'stroke-dashoffset 1s ease' }} />
                </svg>
                <div style={{ position: 'absolute', textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--text-main)' }}>{value}</div>
                    <div style={{ fontSize: '0.65rem', fontWeight: 700, color, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
                </div>
            </div>
        </div>
    );
};

const ProgressRow = ({ label, value, color = 'var(--primary)' }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', minWidth: '80px' }}>{label}</span>
        <div style={{ flex: 1, height: '6px', background: 'var(--border-light)', borderRadius: 'var(--radius-full)' }}>
            <div style={{ width: `${value}%`, height: '100%', borderRadius: 'var(--radius-full)', background: color, transition: 'width 0.6s ease' }} />
        </div>
        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', minWidth: '35px', textAlign: 'right' }}>{value}%</span>
    </div>
);

// ── Skill Gap Radar Chart ──────────────────────────────────────────────────────
const SKILL_CATEGORIES = [
    { key: 'programming', label: 'Programming', keywords: ['python', 'java', 'javascript', 'typescript', 'c', 'c++', 'c#', 'go', 'rust', 'kotlin', 'swift', 'php', 'ruby', 'scala', 'r'] },
    { key: 'frontend', label: 'Frontend', keywords: ['react', 'angular', 'vue', 'html', 'css', 'nextjs', 'svelte', 'tailwind', 'bootstrap', 'redux', 'gatsby'] },
    { key: 'backend', label: 'Backend', keywords: ['django', 'flask', 'fastapi', 'nodejs', 'express', 'spring', 'rails', 'laravel', 'nestjs', 'graphql', 'rest'] },
    { key: 'cloud', label: 'Cloud/DevOps', keywords: ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'terraform', 'jenkins', 'ci/cd', 'git', 'linux'] },
    { key: 'data', label: 'Data/AI', keywords: ['machine learning', 'deep learning', 'tensorflow', 'pytorch', 'pandas', 'numpy', 'sql', 'mongodb', 'postgresql', 'data analysis', 'tableau'] },
    { key: 'soft', label: 'Soft Skills', keywords: ['communication', 'teamwork', 'leadership', 'agile', 'management', 'problem solving', 'project management'] },
];

const RadarChart = ({ matchedSkills = [], missingSkills = [] }) => {
    const size = 260;
    const center = size / 2;
    const maxRadius = 100;
    const levels = 4;
    const categories = SKILL_CATEGORIES;
    const angleStep = (2 * Math.PI) / categories.length;

    const allMatchedLower = matchedSkills.map(s => s.toLowerCase());
    const allMissingLower = missingSkills.map(s => s.toLowerCase());

    const getUserScore = (cat) => {
        const found = cat.keywords.filter(k => allMatchedLower.some(m => m.includes(k) || k.includes(m)));
        return Math.min(found.length / Math.max(cat.keywords.length * 0.3, 1), 1);
    };

    const getJobScore = (cat) => {
        const required = cat.keywords.filter(k =>
            allMatchedLower.some(m => m.includes(k) || k.includes(m)) ||
            allMissingLower.some(m => m.includes(k) || k.includes(m))
        );
        return Math.min(required.length / Math.max(cat.keywords.length * 0.3, 1), 1);
    };

    const getPoint = (index, value) => {
        const angle = angleStep * index - Math.PI / 2;
        return {
            x: center + maxRadius * value * Math.cos(angle),
            y: center + maxRadius * value * Math.sin(angle),
        };
    };

    const userPoints = categories.map((cat, i) => getPoint(i, getUserScore(cat)));
    const jobPoints = categories.map((cat, i) => getPoint(i, getJobScore(cat)));

    const toPath = (points) => points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ') + ' Z';

    return (
        <div className="radar-chart-container">
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                {/* Grid circles */}
                {Array.from({ length: levels }).map((_, i) => {
                    const r = (maxRadius / levels) * (i + 1);
                    const pts = categories.map((_, j) => getPoint(j, (i + 1) / levels));
                    return <polygon key={i} points={pts.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="1" />;
                })}
                {/* Axis lines */}
                {categories.map((_, i) => {
                    const p = getPoint(i, 1);
                    return <line key={i} x1={center} y1={center} x2={p.x} y2={p.y} stroke="rgba(0,0,0,0.06)" strokeWidth="1" />;
                })}
                {/* Job requirement area */}
                <path d={toPath(jobPoints)} fill="rgba(59, 130, 246, 0.1)" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="1.5" className="radar-fill-job" />
                {/* User skills area */}
                <path d={toPath(userPoints)} fill="rgba(16, 185, 129, 0.18)" stroke="rgba(16, 185, 129, 0.7)" strokeWidth="2" className="radar-fill-user" />
                {/* Data points */}
                {userPoints.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#10b981" stroke="white" strokeWidth="1.5" />)}
                {/* Labels */}
                {categories.map((cat, i) => {
                    const labelPoint = getPoint(i, 1.22);
                    return <text key={i} x={labelPoint.x} y={labelPoint.y} textAnchor="middle" dominantBaseline="central"
                        fill="#6b7280" fontSize="9" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">{cat.label}</text>;
                })}
            </svg>
        </div>
    );
};

const Profile = () => {
    const { user } = useAuth();
    const [resume, setResume] = useState(null);
    const [jobName, setJobName] = useState('');
    const [analysis, setAnalysis] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [allJobs, setAllJobs] = useState([]);

    React.useEffect(() => {
        const fetchJobOptions = async () => {
            try {
                const res = await api.get('jobs/');
                setAllJobs(res.data);
            } catch (err) {
                console.error("Failed to fetch jobs for analyzer:", err);
            }
        };
        fetchJobOptions();
    }, []);

    const handleAnalyze = async (e) => {
        e.preventDefault();
        if (!resume || !jobName) return alert('Please provide a target job title and a resume file');

        setAnalyzing(true);
        const formData = new FormData();
        formData.append('resume', resume);
        formData.append('job_name', jobName.trim());

        try {
            const res = await api.post('applications/analyze-resume/', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setAnalysis(res.data);
        } catch (err) {
            alert('Analysis failed: ' + (err.response?.data?.error || err.message));
        } finally {
            setAnalyzing(false);
        }
    };

    const startVoiceInput = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) return alert('Voice recognition not supported in this browser');

        const recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => setIsListening(false);
        recognition.onerror = (event) => {
            console.error('Speech recognition error', event.error);
            setIsListening(false);
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setJobName(transcript.trim());
        };
        recognition.start();
    };

    return (
        <div className="container animate-fade-in" style={{ paddingTop: '1.5rem', maxWidth: '700px' }}>
            {/* Header */}
            <div style={{ marginBottom: '1.75rem' }}>
                <p style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-light)', marginBottom: '0.35rem' }}>
                    AI RESUME ANALYZER
                </p>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', color: 'var(--primary)', marginBottom: '0.5rem', lineHeight: 1.2 }}>
                    Analyze your professional{' '}
                    <span style={{ color: 'var(--teal)' }}>trajectory.</span>
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                    Our AI analyzes your resume against job requirements, identifying skill gaps and keyword opportunities to improve your match score.
                </p>
            </div>

            {/* Upload Section */}
            <form onSubmit={handleAnalyze}>
                {/* Target Job */}
                <div className="input-group">
                    <label>Target Job Title</label>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <div style={{ flex: 1, position: 'relative' }}>
                            <input
                                type="text"
                                list="job-options"
                                value={jobName}
                                onChange={(e) => setJobName(e.target.value)}
                                placeholder="Type a job title (e.g. Data Analyst, DevOps)..."
                                style={{ marginBottom: 0 }}
                            />
                            <datalist id="job-options">
                                {[...new Set(allJobs.map(job => job.title))].map((title, i) => (
                                    <option key={i} value={title} />
                                ))}
                            </datalist>
                        </div>
                        <button type="button" onClick={startVoiceInput}
                            className={`btn ${isListening ? 'btn-primary' : 'btn-secondary'}`}
                            style={{ width: '48px', padding: 0, flexShrink: 0 }}>
                            <Mic size={18} className={isListening ? 'animate-pulse' : ''} />
                        </button>
                    </div>
                </div>

                {/* Drop Zone */}
                <div className="card" style={{
                    textAlign: 'center', padding: '2rem', marginBottom: '1.25rem',
                    border: '2px dashed var(--border)', background: 'var(--surface)',
                    cursor: 'pointer', position: 'relative'
                }}>
                    <Upload size={36} style={{ color: 'var(--primary)', marginBottom: '0.75rem', opacity: 0.4 }} />
                    <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                        Drop your resume here
                    </p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginBottom: '1rem' }}>
                        Supports PDF, DOCX or TXT (Max 5MB)
                    </p>
                    <input
                        type="file"
                        accept=".pdf,.docx,.txt"
                        onChange={(e) => setResume(e.target.files[0])}
                        style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' }}
                    />
                    <button type="button" className="btn btn-primary" style={{ fontSize: '0.85rem', padding: '0.6rem 1.5rem', borderRadius: 'var(--radius-md)', pointerEvents: 'none' }}>
                        Browse Files
                    </button>
                    {resume && (
                        <p style={{ marginTop: '0.75rem', color: 'var(--accent)', fontWeight: 600, fontSize: '0.85rem' }}>
                            ✓ Selected: {resume.name}
                        </p>
                    )}
                </div>

                <button type="submit" className="btn btn-primary" disabled={analyzing} style={{
                    width: '100%', padding: '0.85rem', fontSize: '0.95rem',
                    borderRadius: 'var(--radius-lg)', marginBottom: '2rem'
                }}>
                    {analyzing ? 'Analyzing Resume...' : <>Run AI Analysis <ArrowRight size={18} /></>}
                </button>
            </form>

            {/* ─── Analysis Results ────────────────────────────────────────── */}
            {analysis && (
                <div className="animate-fade-in-up">
                    {/* Score Gauge */}
                    <div className="card" style={{ textAlign: 'center', padding: '2rem', marginBottom: '1rem' }}>
                        <CircularGauge value={analysis.score} />
                        <div style={{ marginTop: '1.25rem' }}>
                            <ProgressRow label="Readability" value={Math.min(analysis.score + 6, 100)} color="var(--primary)" />
                            <ProgressRow label="Impact" value={Math.max(analysis.score - 4, 0)} color="var(--accent)" />
                        </div>
                        <p style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 600, marginTop: '0.75rem' }}>
                            Matched with: {analysis.target_job} @ {analysis.target_company}
                        </p>
                    </div>

                    {/* Skill Gap Radar Chart */}
                    <div className="card" style={{ padding: '1.5rem', marginBottom: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <BarChart size={16} style={{ color: 'var(--primary)' }} />
                            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>Skill Gap Analysis</h3>
                        </div>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                            Green = Your Skills &nbsp;&bull;&nbsp; Blue = Job Requirements
                        </p>
                        <RadarChart matchedSkills={analysis.matched_skills || []} missingSkills={analysis.missing_skills || []} />
                    </div>

                    {/* Key Strengths */}
                    {analysis.matched_skills?.length > 0 && (
                        <div className="card" style={{ marginBottom: '1rem', padding: '1.25rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                                <div style={{ width: '28px', height: '28px', borderRadius: 'var(--radius-sm)', background: 'var(--accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <CheckCircle size={14} style={{ color: 'var(--accent)' }} />
                                </div>
                                <h3 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>Key Strengths</h3>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {analysis.matched_skills.map((skill, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'start', gap: '0.5rem' }}>
                                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)', marginTop: '0.5rem', flexShrink: 0 }} />
                                        <div>
                                            <span style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text-main)' }}>{skill}</span>
                                            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '0.1rem 0 0' }}>
                                                Strong alignment with role requirements
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Needs Attention */}
                    {analysis.missing_skills?.length > 0 && (
                        <div className="card" style={{ marginBottom: '1rem', padding: '1.25rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                                <div style={{ width: '28px', height: '28px', borderRadius: 'var(--radius-sm)', background: 'var(--error-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <AlertTriangle size={14} style={{ color: 'var(--error)' }} />
                                </div>
                                <h3 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>Needs Attention</h3>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {analysis.missing_skills.map((skill, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'start', gap: '0.5rem' }}>
                                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--error)', marginTop: '0.5rem', flexShrink: 0 }} />
                                        <div>
                                            <span style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text-main)' }}>{skill}</span>
                                            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '0.1rem 0 0' }}>
                                                Add relevant keywords and experience details
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* AI Enhancement Card */}
                    <div className="card" style={{ marginBottom: '1rem', padding: '1.25rem', background: 'var(--surface)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <Sparkles size={16} style={{ color: 'var(--primary)' }} />
                            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>AI Enhancement</h3>
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '0.75rem' }}>
                            Our AI can rewrite your resume to target specific job descriptions.
                        </p>
                        <button className="btn btn-primary" style={{ width: '100%', padding: '0.7rem', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}>
                            Generate AI Resume
                        </button>
                    </div>

                    {/* Suggestions */}
                    {analysis.suggestions?.length > 0 && (
                        <div className="card" style={{ marginBottom: '1rem', padding: '1.25rem' }}>
                            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.75rem' }}>How to Bridge the Gap</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {analysis.suggestions.map((s, i) => (
                                    <div key={i} style={{
                                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                        padding: '0.65rem 0.85rem', background: 'var(--surface)',
                                        borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', gap: '0.75rem'
                                    }}>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-main)' }}>
                                                {typeof s === 'object' ? s.skill : s}
                                            </div>
                                            {typeof s === 'object' && <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{s.message}</div>}
                                        </div>
                                        {typeof s === 'object' && s.resource_url && (
                                            <a href={s.resource_url} target="_blank" rel="noopener noreferrer"
                                                className="btn btn-secondary" style={{ padding: '0.3rem 0.7rem', fontSize: '0.72rem', flexShrink: 0 }}>
                                                {s.resource_label}
                                            </a>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Learning Path */}
                    <div className="card" style={{ marginBottom: '1rem', padding: '1.25rem', border: '1px solid var(--accent-light)' }}>
                        <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--accent)' }}>
                            🎓 Your Growth Path
                        </h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                            {analysis.learning_path || 'Great match! Apply with confidence.'}
                        </p>
                        {analysis.target_job && (
                            <a href={`/learn?job=${encodeURIComponent(analysis.target_job)}`}
                                style={{ display: 'block', marginTop: '0.75rem', color: 'var(--primary)', fontWeight: 600, fontSize: '0.85rem', textDecoration: 'none' }}>
                                See full Learning Roadmap for {analysis.target_job} →
                            </a>
                        )}
                    </div>
                </div>
            )}

            {/* Job Alerts */}
            <div className="card" style={{ marginBottom: '1rem', padding: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <Bell size={16} style={{ color: 'var(--primary)' }} />
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>Job Alerts</h3>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem', lineHeight: 1.5 }}>
                    We'll scan newest jobs and send the best matches to your registered email.
                </p>
                <button
                    onClick={async () => {
                        try {
                            const res = await api.post('userprofiles/trigger_alerts/');
                            alert(res.data.message || 'Job alerts sent to your email!');
                        } catch (err) {
                            alert(err.response?.data?.error || 'Failed to send alerts.');
                        }
                    }}
                    className="btn btn-primary"
                    style={{ width: '100%', fontSize: '0.85rem', padding: '0.7rem', borderRadius: 'var(--radius-md)' }}>
                    Send Me Job Alerts Now
                </button>
            </div>
        </div>
    );
};

export default Profile;
