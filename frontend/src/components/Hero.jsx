import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';
import { ArrowRight, Briefcase, FileText, TrendingUp, BookOpen, ChevronRight, MapPin, Star, Users } from 'lucide-react';

const CircularProgress = ({ value, size = 48, strokeWidth = 4, color = 'var(--accent)' }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (value / 100) * circumference;

    return (
        <div className="circular-progress" style={{ width: size, height: size }}>
            <svg width={size} height={size}>
                <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--border)" strokeWidth={strokeWidth} />
                <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={strokeWidth}
                    strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 0.8s ease' }} />
            </svg>
            <span className="circular-progress-value" style={{ fontSize: size * 0.28 }}>{value}%</span>
        </div>
    );
};

const Hero = () => {
    const { t } = useTranslation();
    const { user } = useAuth();
    const [jobs, setJobs] = useState([]);
    const [schemes, setSchemes] = useState([]);
    const [applications, setApplications] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [jobRes, schemeRes, appRes] = await Promise.all([
                    api.get('jobs/').catch(() => ({ data: [] })),
                    api.get('schemes/').catch(() => ({ data: [] })),
                    user ? api.get('applications/').catch(() => ({ data: [] })) : Promise.resolve({ data: [] })
                ]);
                // Shuffle jobs and schemes to show varied recommendations
                const shuffledJobs = [...jobRes.data].sort(() => Math.random() - 0.5);
                const shuffledSchemes = [...schemeRes.data].sort(() => Math.random() - 0.5);

                setJobs(shuffledJobs.slice(0, 4));
                setSchemes(shuffledSchemes.slice(0, 3));
                setApplications(appRes.data || []);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, []);

    // Unauthenticated landing
    if (!user) {
        return (
            <div className="container animate-fade-in" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
                <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                        padding: '0.4rem 1rem', background: 'var(--accent-light)', borderRadius: 'var(--radius-full)',
                        marginBottom: '1.5rem', color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 700
                    }}>
                        <Star size={14} /> AI-POWERED CAREER PLATFORM
                    </div>

                    <h1 className="animate-float" style={{ 
                        fontFamily: 'var(--font-display)', 
                        fontSize: '3.5rem', 
                        marginBottom: '1.5rem', 
                        lineHeight: 1.1, 
                        color: 'var(--primary)',
                        textShadow: '0 10px 20px rgba(0,0,0,0.1)',
                        transform: 'rotateX(10deg)'
                    }}>
                        Find Jobs &<br />
                        <span style={{ 
                            color: 'var(--teal)',
                            background: 'linear-gradient(135deg, var(--teal), var(--accent))',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            filter: 'drop-shadow(0 5px 10px rgba(16,185,129,0.2))'
                        }}>Government Schemes.</span>
                    </h1>

                    <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.7 }}>
                        {t('hero.description') || 'A centralized platform for private software jobs and government schemes. Integrated with AI Resume Analysis and Eligibility Verification.'}
                    </p>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <NavLink to="/jobs" className="btn btn-primary" style={{ padding: '0.9rem 2rem', fontSize: '0.95rem', borderRadius: 'var(--radius-lg)' }}>
                            {t('hero.explore_jobs') || 'Explore Jobs'} <ArrowRight size={18} />
                        </NavLink>
                        <NavLink to="/login" className="btn btn-secondary" style={{ padding: '0.9rem 2rem', fontSize: '0.95rem', borderRadius: 'var(--radius-lg)' }}>
                            Sign In
                        </NavLink>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: '2.5rem', marginTop: '3rem', flexWrap: 'wrap' }}>
                        {[
                            { icon: <Briefcase size={18} />, text: 'Real-time Listings' },
                            { icon: <FileText size={18} />, text: 'AI Resume Analysis' },
                            { icon: <Users size={18} />, text: 'Mentor Connect' },
                            { icon: <BookOpen size={18} />, text: 'Learning Paths' },
                        ].map((item, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.88rem', fontWeight: 500 }}>
                                <span style={{ color: 'var(--primary)' }}>{item.icon}</span>
                                {item.text}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    // Authenticated dashboard
    const greeting = new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 17 ? 'Good afternoon' : 'Good evening';

    return (
        <div className="container animate-fade-in" style={{ paddingTop: '1.5rem', paddingBottom: '1rem' }}>
            {/* Greeting */}
            <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-light)', marginBottom: '0.35rem' }}>
                    UPLIFT 360 DASHBOARD
                </p>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', color: 'var(--primary)', marginBottom: '0.5rem', lineHeight: 1.2 }}>
                    {greeting},<br />{user.username}.
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.5, maxWidth: '320px' }}>
                    Your career journey is taking shape. {jobs.length > 0 ? `You have ${jobs.length} new matching opportunities today.` : 'Start exploring jobs and schemes.'}
                </p>
            </div>

            {/* CTA */}
            <NavLink to="/jobs" className="btn btn-primary" style={{
                width: '100%', maxWidth: '360px', padding: '0.85rem', borderRadius: 'var(--radius-lg)',
                marginBottom: '1.75rem', fontSize: '0.9rem'
            }}>
                Browse Jobs & Schemes <ArrowRight size={18} />
            </NavLink>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '2rem' }}>
                <NavLink to="/applications" className="stat-card" style={{ textDecoration: 'none', cursor: 'pointer' }}>
                    <div className="stat-card-icon" style={{ background: 'rgba(15,27,45,0.06)' }}>
                        <Briefcase size={18} style={{ color: 'var(--primary)' }} />
                    </div>
                    <div>
                        <div className="stat-card-value">{applications.length > 0 ? String(applications.length).padStart(2, '0') : '00'}</div>
                        <div className="stat-card-label">Jobs Applied</div>
                    </div>
                </NavLink>
                <div className="stat-card">
                    <div className="stat-card-icon" style={{ background: 'rgba(16,185,129,0.08)' }}>
                        <FileText size={18} style={{ color: 'var(--accent)' }} />
                    </div>
                    <div>
                        <div className="stat-card-value">{schemes.length > 0 ? String(schemes.length).padStart(2, '0') : '00'}</div>
                        <div className="stat-card-label">Schemes Found</div>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-card-icon" style={{ background: 'rgba(15,27,45,0.06)' }}>
                        <TrendingUp size={18} style={{ color: 'var(--primary)' }} />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        {(() => {
                            const scores = applications.filter(a => a.resume_score).map(a => a.resume_score);
                            const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
                            return <CircularProgress value={avgScore} size={42} color="var(--primary)" />;
                        })()}
                        <div>
                            <div className="stat-card-label">Resume Score</div>
                        </div>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-card-icon" style={{ background: 'rgba(16,185,129,0.08)' }}>
                        <BookOpen size={18} style={{ color: 'var(--accent)' }} />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <CircularProgress value={0} size={42} color="var(--accent)" />
                        <div>
                            <div className="stat-card-label">Learning Progress</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Top Jobs */}
            <div className="section-header">
                <h3 className="section-title">Top Jobs for You</h3>
                <NavLink to="/jobs" className="section-link">View all jobs</NavLink>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                {jobs.slice(0, 3).map(job => (
                    <NavLink to="/jobs" key={job.id} className="card-flat" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', transition: 'var(--transition)' }}>
                        <div style={{
                            width: '42px', height: '42px', borderRadius: 'var(--radius-md)',
                            background: 'var(--surface)', border: '1px solid var(--border)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontWeight: 800, fontSize: '0.85rem', color: 'var(--primary)', flexShrink: 0
                        }}>
                            {job.company_name?.substring(0, 2).toUpperCase()}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '0.5rem' }}>
                                <h4 style={{ fontSize: '0.9rem', fontWeight: 600, margin: 0 }}>{job.title}</h4>
                                <span className="badge-new">NEW</span>
                            </div>
                            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '0.15rem 0 0' }}>
                                {job.company_name} • {job.location}
                            </p>
                            {job.salary && <p style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600, margin: '0.2rem 0 0' }}>{job.salary}</p>}
                        </div>
                    </NavLink>
                ))}
            </div>

            {/* Recommended Schemes */}
            {schemes.length > 0 && (
                <>
                    <div className="section-header">
                        <h3 className="section-title">Recommended Schemes</h3>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                        {schemes.slice(0, 2).map(scheme => (
                            <NavLink to="/schemes" key={scheme.id} className="card-flat" style={{ textDecoration: 'none' }}>
                                <div style={{ display: 'flex', gap: '0.75rem' }}>
                                    <div style={{
                                        width: '42px', height: '42px', borderRadius: 'var(--radius-md)',
                                        background: 'var(--warning-light)', display: 'flex', alignItems: 'center',
                                        justifyContent: 'center', flexShrink: 0
                                    }}>
                                        <FileText size={18} style={{ color: 'var(--warning)' }} />
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '0.9rem', fontWeight: 700, margin: '0 0 0.2rem', color: 'var(--text-main)' }}>{scheme.title}</h4>
                                        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                            {scheme.description}
                                        </p>
                                    </div>
                                </div>
                            </NavLink>
                        ))}
                    </div>
                </>
            )}

            {/* Resume Analysis Card */}
            {(() => {
                const scores = applications.filter(a => a.resume_score).map(a => a.resume_score);
                const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
                const label = avgScore >= 70 ? 'Optimal Alignment' : avgScore >= 40 ? 'Moderate Alignment' : 'Not Analyzed Yet';
                const desc = avgScore > 0
                    ? `Your resume matches ${avgScore}% of job descriptions in your niche.`
                    : 'Upload your resume to get an AI-powered score and improvement tips.';
                return (
                    <div className="card" style={{ marginBottom: '2rem', background: 'var(--surface)', border: '1px solid var(--border)' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem' }}>Resume Analysis</h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <CircularProgress value={avgScore} size={64} strokeWidth={5} color="var(--accent)" />
                            <div>
                                <p style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--accent)', margin: '0 0 0.15rem' }}>{label}</p>
                                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>{desc}</p>
                            </div>
                        </div>
                        <NavLink to="/profile" className="btn btn-secondary" style={{
                            width: '100%', marginTop: '1rem', padding: '0.7rem', borderRadius: 'var(--radius-md)'
                        }}>
                            {avgScore > 0 ? 'Improve Resume Score' : 'Analyze Your Resume'}
                        </NavLink>
                    </div>
                );
            })()}

            {/* Mentor Connect */}
            <NavLink to="/mentors" className="card" style={{
                display: 'flex', gap: '1rem', alignItems: 'center', textDecoration: 'none', marginBottom: '1.5rem',
                background: 'linear-gradient(135deg, rgba(16,185,129,0.06), rgba(13,148,136,0.06))',
                border: '1px solid rgba(16,185,129,0.15)'
            }}>
                <div style={{
                    width: '48px', height: '48px', borderRadius: 'var(--radius-lg)',
                    background: 'linear-gradient(135deg, var(--accent-light), #a7f3d0)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                }}>
                    <Users size={22} style={{ color: '#047857' }} />
                </div>
                <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, margin: '0 0 0.15rem', color: 'var(--text-main)' }}>Connect with Mentors</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>Get career guidance from experienced professionals.</p>
                </div>
                <ChevronRight size={18} style={{ color: 'var(--text-light)', flexShrink: 0 }} />
            </NavLink>

            {/* Learning Path */}
            <div className="section-header">
                <h3 className="section-title">Learning Path</h3>
                <NavLink to="/learn" className="section-link">View all →</NavLink>
            </div>
            <NavLink to="/learn" className="card" style={{ display: 'block', textDecoration: 'none', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <p style={{ fontSize: '0.72rem', color: 'var(--text-light)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', margin: 0 }}>COMING UP</p>
                    <ChevronRight size={16} style={{ color: 'var(--text-light)' }} />
                </div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, margin: '0 0 0.25rem', color: 'var(--text-main)' }}>Continue your learning journey</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>Pick up where you left off with curated resources.</p>
            </NavLink>
        </div>
    );
};

export default Hero;
