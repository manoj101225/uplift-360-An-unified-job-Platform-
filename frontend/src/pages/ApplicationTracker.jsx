import React, { useState, useEffect } from 'react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import {
    CheckCircle, Clock, XCircle, Briefcase, FileText,
    ExternalLink, Calendar, X, MapPin, DollarSign,
    BookOpen, AlertCircle, ChevronRight, ArrowRight
} from 'lucide-react';

// ── Status config ──────────────────────────────────────────────────────────────
const STATUS_CONFIG = {
    'Applied': { bg: 'rgba(15,27,45,0.06)', color: '#0f1b2d', icon: <Clock size={14} /> },
    'Under Review': { bg: '#fef3c7', color: '#d97706', icon: <Clock size={14} /> },
    'Shortlisted': { bg: '#d1fae5', color: '#059669', icon: <CheckCircle size={14} /> },
    'Interviewing': { bg: 'rgba(15,27,45,0.06)', color: '#0f1b2d', icon: <ChevronRight size={14} /> },
    'Rejected': { bg: '#fee2e2', color: '#dc2626', icon: <XCircle size={14} /> },
    'Accepted': { bg: '#d1fae5', color: '#059669', icon: <CheckCircle size={14} /> },
};

// ── Details Modal ──────────────────────────────────────────────────────────────
const DetailsModal = ({ app, onClose }) => {
    if (!app) return null;

    const isJob = !!app.job_detail;
    const item = app.job_detail || app.scheme_detail || {};
    const title = item.title || app.job_title || app.scheme_title || '—';
    const org = item.company_name || item.department || '—';
    const desc = item.description || 'No description available.';
    const link = item.gov_link || null;
    const deadline = item.deadline || null;
    const salary = item.salary || null;
    const location = item.location || null;
    const statusCfg = STATUS_CONFIG[app.status] || STATUS_CONFIG['Applied'];

    return (
        <div style={{
            position: 'fixed', inset: 0, zIndex: 10000,
            background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '1rem',
        }} onClick={onClose}>
            <div
                onClick={e => e.stopPropagation()}
                className="animate-scale-in"
                style={{
                    background: 'white', border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-2xl)', padding: '2rem', maxWidth: '560px',
                    width: '100%', maxHeight: '85vh', overflowY: 'auto',
                    boxShadow: 'var(--shadow-xl)',
                }}
            >
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.25rem' }}>
                    <div>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-light)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                            {isJob ? '💼 Job Application' : '📋 Scheme Application'}
                        </span>
                        <h2 style={{ fontSize: '1.25rem', margin: '0.25rem 0 0.35rem' }}>{title}</h2>
                        <span style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.88rem' }}>{org}</span>
                    </div>
                    <button onClick={onClose} style={{
                        background: 'var(--surface)', border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-sm)', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.35rem',
                        display: 'flex'
                    }}>
                        <X size={16} />
                    </button>
                </div>

                {/* Status */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                    <span style={{
                        padding: '0.35rem 0.85rem', borderRadius: 'var(--radius-full)',
                        fontSize: '0.78rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.3rem',
                        background: statusCfg.bg, color: statusCfg.color
                    }}>
                        {statusCfg.icon} {app.status}
                    </span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                        Applied {new Date(app.applied_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                </div>

                {/* Meta */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1.25rem' }}>
                    {location && (
                        <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-md)', padding: '0.65rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <MapPin size={14} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                            <div>
                                <div style={{ fontSize: '0.65rem', color: 'var(--text-light)', fontWeight: 700, textTransform: 'uppercase' }}>Location</div>
                                <div style={{ fontSize: '0.82rem', fontWeight: 500 }}>{location}</div>
                            </div>
                        </div>
                    )}
                    {salary && (
                        <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-md)', padding: '0.65rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <DollarSign size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                            <div>
                                <div style={{ fontSize: '0.65rem', color: 'var(--text-light)', fontWeight: 700, textTransform: 'uppercase' }}>Salary</div>
                                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent)' }}>{salary}</div>
                            </div>
                        </div>
                    )}
                    {deadline && (
                        <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-md)', padding: '0.65rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Calendar size={14} style={{ color: 'var(--warning)', flexShrink: 0 }} />
                            <div>
                                <div style={{ fontSize: '0.65rem', color: 'var(--text-light)', fontWeight: 700, textTransform: 'uppercase' }}>Deadline</div>
                                <div style={{ fontSize: '0.82rem' }}>{new Date(deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                            </div>
                        </div>
                    )}
                    {app.resume_score && (
                        <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-md)', padding: '0.65rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <CheckCircle size={14} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                            <div>
                                <div style={{ fontSize: '0.65rem', color: 'var(--text-light)', fontWeight: 700, textTransform: 'uppercase' }}>AI Score</div>
                                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--primary)' }}>{app.resume_score}%</div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Description */}
                <div style={{ marginBottom: '1.25rem' }}>
                    <h4 style={{ fontSize: '0.75rem', color: 'var(--text-light)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>Description</h4>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.88rem' }}>{desc}</p>
                </div>

                {/* Notice */}
                <div style={{
                    background: 'var(--warning-light)', border: '1px solid #fde68a',
                    borderRadius: 'var(--radius-md)', padding: '0.75rem', marginBottom: '1rem',
                    display: 'flex', gap: '0.5rem'
                }}>
                    <AlertCircle size={16} style={{ color: 'var(--warning)', flexShrink: 0, marginTop: '1px' }} />
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                        <strong style={{ color: 'var(--warning)' }}>Tracked application.</strong> Complete the form on the employer's website to officially apply.
                    </p>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {link && (
                        <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn-primary"
                            style={{ flex: 2, textDecoration: 'none', fontSize: '0.85rem', borderRadius: 'var(--radius-md)' }}>
                            <ExternalLink size={14} /> Official Application
                        </a>
                    )}
                    <a href={`/learn?job=${encodeURIComponent(title)}`} className="btn btn-secondary"
                        style={{ flex: 1, textDecoration: 'none', fontSize: '0.8rem', borderRadius: 'var(--radius-md)' }}>
                        <BookOpen size={14} /> Learn
                    </a>
                </div>
            </div>
        </div>
    );
};

// ── Main Component ─────────────────────────────────────────────────────────────
const ApplicationTracker = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedApp, setSelectedApp] = useState(null);
    const { user } = useAuth();

    useEffect(() => { fetchApplications(); }, []);

    const fetchApplications = async () => {
        try {
            const res = await api.get('applications/');
            setApplications(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const stats = {
        total: applications.length,
        accepted: applications.filter(a => a.status === 'Accepted').length,
        interviewing: applications.filter(a => a.status === 'Interviewing').length,
        pending: applications.filter(a => !['Accepted', 'Rejected'].includes(a.status)).length,
    };

    if (loading) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
            <div style={{ textAlign: 'center' }}>
                <div style={{
                    display: 'inline-block', width: 40, height: 40,
                    border: '3px solid var(--border)', borderTopColor: 'var(--primary)',
                    borderRadius: '50%', animation: 'spin 0.8s linear infinite'
                }} />
                <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem', fontSize: '0.88rem' }}>Loading your journey…</p>
            </div>
        </div>
    );

    return (
        <div className="container animate-fade-in" style={{ paddingTop: '1.5rem', maxWidth: '700px' }}>
            {selectedApp && <DetailsModal app={selectedApp} onClose={() => setSelectedApp(null)} />}

            {/* Header */}
            <div style={{ marginBottom: '1.5rem' }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', color: 'var(--primary)', marginBottom: '0.35rem' }}>
                    Application Tracker
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>Keep track of your job search progress in real-time.</p>
            </div>

            {/* Stats */}
            {applications.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', marginBottom: '1.5rem' }}>
                    {[
                        { label: 'Total', value: stats.total, color: 'var(--primary)' },
                        { label: 'Active', value: stats.pending, color: 'var(--warning)' },
                        { label: 'Interview', value: stats.interviewing, color: 'var(--info)' },
                        { label: 'Accepted', value: stats.accepted, color: 'var(--accent)' },
                    ].map((s, i) => (
                        <div key={i} className="card" style={{ textAlign: 'center', padding: '0.85rem 0.5rem' }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: s.color }}>{s.value}</div>
                            <div style={{ fontSize: '0.65rem', color: 'var(--text-light)', fontWeight: 600, textTransform: 'uppercase', marginTop: '0.1rem' }}>{s.label}</div>
                        </div>
                    ))}
                </div>
            )}

            {/* Applications List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {applications.length > 0 ? applications.map(app => {
                    const isJob = !!app.job;
                    const title = app.job_title || app.scheme_title || '—';
                    const org = app.job_detail?.company_name || app.scheme_detail?.department || '';
                    const statusCfg = STATUS_CONFIG[app.status] || STATUS_CONFIG['Applied'];

                    return (
                        <div key={app.id} className="card" style={{ padding: '1rem', cursor: 'pointer' }} onClick={() => setSelectedApp(app)}>
                            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                                <div style={{
                                    width: '40px', height: '40px', borderRadius: 'var(--radius-md)',
                                    background: isJob ? 'rgba(15,27,45,0.06)' : 'var(--accent-light)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                                }}>
                                    {isJob ? <Briefcase size={18} style={{ color: 'var(--primary)' }} /> : <FileText size={18} style={{ color: 'var(--accent)' }} />}
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <h3 style={{ fontSize: '0.9rem', fontWeight: 600, margin: 0 }}>{title}</h3>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.15rem' }}>
                                        {org && <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{org}</span>}
                                        {org && <span>·</span>}
                                        <span>{new Date(app.applied_at).toLocaleDateString('en-IN')}</span>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.35rem', flexShrink: 0 }}>
                                    <span style={{
                                        padding: '0.25rem 0.65rem', borderRadius: 'var(--radius-full)',
                                        fontSize: '0.68rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem',
                                        background: statusCfg.bg, color: statusCfg.color
                                    }}>
                                        {statusCfg.icon} {app.status}
                                    </span>
                                    {app.resume_score && (
                                        <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--primary)' }}>{app.resume_score}% match</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                }) : (
                    <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                        <Briefcase size={40} style={{ color: 'var(--text-light)', marginBottom: '1rem' }} />
                        <h3 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>No applications yet.</h3>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.88rem' }}>Start exploring jobs and schemes to see them here.</p>
                        <a href="/jobs" className="btn btn-primary" style={{ textDecoration: 'none', borderRadius: 'var(--radius-md)' }}>Browse Jobs <ArrowRight size={16} /></a>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ApplicationTracker;
