import React, { useState, useEffect } from 'react';
import api from '../api/client';
import { Briefcase, MapPin, DollarSign, Calendar, ExternalLink, Search, Filter, CheckCircle, X, Sparkles, ArrowRight, Clock, Flag, Shield, ShieldCheck, GraduationCap, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import DeadlineNotification from '../components/DeadlineNotification';
import { useTranslation } from 'react-i18next';

// ── Toast notification component ───────────────────────────────────────────────
const Toast = ({ message, type, onClose }) => {
    useEffect(() => {
        const t = setTimeout(onClose, 4500);
        return () => clearTimeout(t);
    }, [onClose]);

    const colors = {
        success: { bg: '#d1fae5', border: '#6ee7b7', color: '#059669', icon: <CheckCircle size={18} /> },
        error: { bg: '#fee2e2', border: '#fca5a5', color: '#dc2626', icon: <X size={18} /> },
        info: { bg: '#dbeafe', border: '#93c5fd', color: '#2563eb', icon: <Sparkles size={18} /> },
    };
    const s = colors[type] || colors.info;

    return (
        <div style={{
            position: 'fixed', bottom: '5rem', right: '1rem', left: '1rem', zIndex: 9999,
            maxWidth: '400px', marginLeft: 'auto',
            background: s.bg, border: `1px solid ${s.border}`,
            borderRadius: 'var(--radius-lg)', padding: '0.85rem 1rem',
            display: 'flex', alignItems: 'flex-start', gap: '0.6rem',
            boxShadow: 'var(--shadow-xl)', animation: 'fadeIn 0.3s ease',
        }}>
            <span style={{ color: s.color, flexShrink: 0, marginTop: '1px' }}>{s.icon}</span>
            <div style={{ flex: 1 }}>
                <p style={{ margin: 0, color: 'var(--text-main)', fontSize: '0.88rem', lineHeight: 1.4 }}>{message}</p>
            </div>
            <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-light)', cursor: 'pointer', padding: 0 }}>
                <X size={16} />
            </button>
        </div>
    );
};

const JobList = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('ALL');
    const [appliedIds, setAppliedIds] = useState(new Set());
    const [toast, setToast] = useState(null);
    const [showFilters, setShowFilters] = useState(false);
    const [locationFilter, setLocationFilter] = useState('');
    const [salaryMin, setSalaryMin] = useState('');
    const [salaryMax, setSalaryMax] = useState('');
    const { user } = useAuth();
    const { t } = useTranslation();

    useEffect(() => { fetchJobs(); }, []);

    const showToast = (message, type = 'info') => setToast({ message, type });

    const fetchJobs = async () => {
        try {
            const res = await api.get('jobs/');
            setJobs(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleReport = async (job) => {
        if (!user) {
            showToast('Please log in to report jobs.', 'error');
            return;
        }
        const reason = window.prompt(`Why are you reporting "${job.title}"?`);
        if (!reason) return;

        try {
            await api.post(`jobs/${job.id}/report/`, { reason });
            showToast('Job reported. Thank you for keeping the platform safe!', 'success');
            setJobs(prev => prev.filter(j => j.id !== job.id));
        } catch (err) {
            showToast(err.response?.data?.detail || 'Failed to report job.', 'error');
        }
    };

    const handleApply = async (job) => {
        if (!user) {
            showToast('Please log in to apply for jobs.', 'error');
            return;
        }
        try {
            const res = await api.post(`jobs/${job.id}/apply/`);
            const data = res.data;
            setAppliedIds(prev => new Set([...prev, job.id]));
            if (data.already_applied) {
                showToast(`You already applied for "${job.title}". Opening official portal…`, 'info');
            } else {
                showToast(`✅ Application recorded for "${job.title}"! Opening official portal…`, 'success');
            }
            if (data.gov_link) {
                setTimeout(() => window.open(data.gov_link, '_blank', 'noopener,noreferrer'), 1200);
            }
        } catch (err) {
            if (err.response?.data?.reasons) {
                const reasons = err.response.data.reasons.join(' • ');
                showToast(`Eligibility not met: ${reasons}`, 'error');
            } else {
                showToast(err.response?.data?.error || 'Failed to apply. Please try again.', 'error');
            }
        }
    };

    const handleEmailList = async () => {
        if (!user) {
            showToast('Please log in to receive the job list via email.', 'error');
            return;
        }
        try {
            await api.post('jobs/email-list/');
            showToast('The job list has been sent to your email!', 'success');
        } catch (err) {
            showToast('Failed to send job list. Please try again.', 'error');
        }
    };

    const filteredJobs = jobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.company_name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = filterType === 'ALL' ||
            (filterType === 'INTERNSHIP' ? (job.listing_type === 'INTERNSHIP') :
            (filterType === 'GOVERNMENT' ? (job.job_type === 'GOVERNMENT' && job.listing_type !== 'INTERNSHIP') :
            (filterType === 'PRIVATE' ? (job.job_type === 'PRIVATE' && job.listing_type !== 'INTERNSHIP') : true)));
        const matchesLocation = !locationFilter || job.location?.toLowerCase().includes(locationFilter.toLowerCase());
        return matchesSearch && matchesType && matchesLocation;
    });

    // Pick a featured job
    const featuredJob = jobs.length > 2 ? jobs[Math.floor(jobs.length / 2)] : null;

    if (loading) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
            <div style={{ textAlign: 'center' }}>
                <div style={{
                    display: 'inline-block', width: 40, height: 40,
                    border: '3px solid var(--border)', borderTopColor: 'var(--primary)',
                    borderRadius: '50%', animation: 'spin 0.8s linear infinite'
                }} />
                <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem', fontSize: '0.88rem' }}>Loading opportunities…</p>
            </div>
        </div>
    );

    return (
        <div className="container animate-fade-in" style={{ paddingTop: '1.5rem' }}>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            <DeadlineNotification jobs={jobs} />

            {/* Header */}
            <div style={{ marginBottom: '1.5rem' }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', color: 'var(--primary)', marginBottom: '0.35rem' }}>
                    Explore Opportunities
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    Curating the finest career paths and institutional support for your growth.
                </p>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '0', marginBottom: '1.25rem', borderBottom: '2px solid var(--border)' }}>
                {[
                    { id: 'ALL', label: 'All Jobs' },
                    { id: 'GOVERNMENT', label: 'Government' },
                    { id: 'PRIVATE', label: 'Private' },
                    { id: 'INTERNSHIP', label: '🎓 Internships' }
                ].map(type => (
                    <button
                        key={type.id}
                        onClick={() => setFilterType(type.id)}
                        style={{
                            padding: '0.65rem 1.25rem', fontSize: '0.85rem', fontWeight: 600,
                            background: 'none', border: 'none', cursor: 'pointer',
                            color: filterType === type.id ? 'var(--primary)' : 'var(--text-muted)',
                            borderBottom: filterType === type.id ? '2px solid var(--primary)' : '2px solid transparent',
                            marginBottom: '-2px', transition: 'var(--transition)',
                            fontFamily: 'var(--font-body)'
                        }}
                    >
                        {type.label}
                    </button>
                ))}
            </div>


            {/* Filters */}
            <div className="card" style={{ marginBottom: '1.25rem', padding: '1.25rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem', marginBottom: showFilters ? '1rem' : 0, flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, position: 'relative', minWidth: '200px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
                        <input
                            type="text"
                            placeholder="Search by title, keywords, or org"
                            style={{ paddingLeft: '2.5rem', marginBottom: 0, fontSize: '0.88rem' }}
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button onClick={() => setShowFilters(!showFilters)} className="btn btn-secondary" style={{ gap: '0.4rem' }}>
                        <Filter size={16} /> Filters
                    </button>
                    <button onClick={handleEmailList} className="btn btn-accent" style={{ gap: '0.4rem' }}>
                        <Mail size={16} /> Email Me This List
                    </button>
                </div>

                {showFilters && (
                    <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                        <div>
                            <label>Location</label>
                            <div style={{ position: 'relative' }}>
                                <MapPin size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
                                <input type="text" placeholder="City or Remote" value={locationFilter} onChange={e => setLocationFilter(e.target.value)} style={{ paddingLeft: '2.25rem', marginBottom: 0, fontSize: '0.85rem' }} />
                            </div>
                        </div>
                        <div>
                            <label>Category</label>
                            <select style={{ marginBottom: 0, fontSize: '0.85rem' }}>
                                <option>All Categories</option>
                                <option>Technology</option>
                                <option>Government</option>
                                <option>Finance</option>
                                <option>Healthcare</option>
                            </select>
                        </div>
                        <div style={{ gridColumn: '1 / -1' }}>
                            <button className="btn btn-primary" style={{ width: '100%', padding: '0.7rem', borderRadius: 'var(--radius-md)' }} onClick={() => setShowFilters(false)}>
                                <Filter size={16} /> Apply Filters
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Results count */}
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1rem', fontWeight: 500 }}>
                Showing <strong style={{ color: 'var(--text-main)' }}>{filteredJobs.length}</strong> matching opportunities
            </p>

            {/* Job Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {filteredJobs.length > 0 ? filteredJobs.map((job, index) => {
                    const isApplied = appliedIds.has(job.id);

                    // Featured card for every 5th job
                    if (index === 4 && featuredJob) {
                        return (
                            <React.Fragment key={`featured-${job.id}`}>
                                <div className="featured-card animate-fade-in" style={{ marginBottom: '0.25rem' }}>
                                    <p style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.6)', marginBottom: '0.75rem' }}>
                                        FEATURED OPPORTUNITY
                                    </p>
                                    <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.5rem', lineHeight: 1.25 }}>
                                        {featuredJob.title}: {featuredJob.company_name}
                                    </h3>
                                    <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.5, marginBottom: '1.25rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                        {featuredJob.description}
                                    </p>
                                    <button onClick={() => handleApply(featuredJob)} className="btn btn-accent" style={{ borderRadius: 'var(--radius-lg)', padding: '0.7rem 1.5rem' }}>
                                        Learn about this role <ArrowRight size={16} />
                                    </button>
                                </div>
                                <JobCard job={job} isApplied={isApplied} onApply={handleApply} onReport={handleReport} />
                            </React.Fragment>
                        );
                    }

                    return <JobCard key={job.id} job={job} isApplied={isApplied} onApply={handleApply} onReport={handleReport} />;
                }) : (
                    <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                        <Search size={40} style={{ color: 'var(--text-light)', marginBottom: '1rem' }} />
                        <h3 style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>No opportunities match your search.</h3>
                    </div>
                )}
            </div>
        </div>
    );
};

// ── Trust Badge Helper ─────────────────────────────────────────────────────────
const TrustBadge = ({ label, score }) => {
    const config = {
        'Gov Official': { className: 'badge-trust-gov', icon: <ShieldCheck size={11} /> },
        'Verified': { className: 'badge-trust-high', icon: <ShieldCheck size={11} /> },
        'Standard': { className: 'badge-trust-medium', icon: <Shield size={11} /> },
        'New Poster': { className: 'badge-trust-low', icon: <Shield size={11} /> },
    };
    const c = config[label] || config['Standard'];
    return (
        <span className={`badge ${c.className}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', flexShrink: 0 }}>
            {c.icon} {label}
        </span>
    );
};

// ── Job Card Component ─────────────────────────────────────────────────────────
const JobCard = ({ job, isApplied, onApply, onReport }) => {
    const [expanded, setExpanded] = useState(false);
    return (
        <div className="card animate-fade-in" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
                <div style={{
                    width: '44px', height: '44px', borderRadius: 'var(--radius-md)',
                    background: job.job_type === 'GOVERNMENT'
                        ? 'linear-gradient(135deg, var(--accent-light), #a7f3d0)'
                        : 'linear-gradient(135deg, rgba(15,27,45,0.06), rgba(15,27,45,0.1))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 800, fontSize: '0.8rem', flexShrink: 0,
                    color: job.job_type === 'GOVERNMENT' ? 'var(--accent)' : 'var(--primary)',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                    transition: 'var(--transition-spring)'
                }}>
                    {job.job_type === 'GOVERNMENT' ? <Briefcase size={18} /> : job.company_name?.substring(0, 2).toUpperCase()}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '0.5rem' }}>
                        <h3 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>{job.title}</h3>
                        <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                            <button onClick={(e) => { e.stopPropagation(); onReport(job); }} aria-label="Report Job" style={{ background: 'none', border: 'none', color: 'var(--text-light)', cursor: 'pointer', padding: 2, display: 'flex', alignItems: 'center', transition: 'color 0.2s' }} title="Report this job"
                                onMouseEnter={e => e.currentTarget.style.color = 'var(--error)'}
                                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-light)'}>
                                <Flag size={13} />
                            </button>
                            {job.listing_type === 'INTERNSHIP' && (
                                <span className="badge badge-internship" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', flexShrink: 0 }}>
                                    <GraduationCap size={11} /> Internship
                                </span>
                            )}
                            <TrustBadge label={job.trust_label || 'Standard'} score={job.trust_score || 0} />
                        </div>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0.2rem 0 0' }}>
                        {job.company_name}
                    </p>
                </div>
            </div>

            {/* Tags */}
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', margin: '0.75rem 0' }}>
                {job.location && <span className="tag"><MapPin size={11} /> {job.location}</span>}
                {job.salary && <span className="tag"><DollarSign size={11} /> {job.salary}</span>}
                {job.deadline && <span className="tag"><Clock size={11} /> {job.deadline}</span>}
            </div>

            {/* Details Accordion */}
            {expanded && (
                <div style={{ marginTop: '1rem', padding: '1rem', background: 'var(--surface)', borderRadius: 'var(--radius-md)', borderTop: '1px solid var(--border)' }}>
                    {job.description && (
                        <div style={{ marginBottom: '0.75rem' }}>
                            <p style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-light)', marginBottom: '0.25rem' }}>Description</p>
                            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>{job.description}</p>
                        </div>
                    )}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '0.5rem' }}>
                        {job.contact_email && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: 'var(--primary)' }}>
                                ✉️ <a href={`mailto:${job.contact_email}`} style={{ color: 'inherit', textDecoration: 'underline' }}>{job.contact_email}</a>
                            </div>
                        )}
                        {job.linkedin_url && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: 'var(--primary)' }}>
                                🔗 <a href={job.linkedin_url} target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>LinkedIn Profile</a>
                            </div>
                        )}
                        {job.company_url && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: 'var(--primary)' }}>
                                🌐 <a href={job.company_url} target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>Company Website</a>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Actions */}
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                {job.gov_link ? (
                    <a href={job.gov_link} target="_blank" rel="noopener noreferrer"
                        className="btn btn-secondary" style={{ flex: 1, fontSize: '0.8rem', padding: '0.55rem', borderRadius: 'var(--radius-md)', textAlign: 'center', textDecoration: 'none' }}>
                        <ExternalLink size={14} /> Gov Portal
                    </a>
                ) : (
                    <button onClick={() => setExpanded(!expanded)} className="btn btn-secondary" style={{ flex: 1, fontSize: '0.8rem', padding: '0.55rem', borderRadius: 'var(--radius-md)' }}>
                        <ExternalLink size={14} /> {expanded ? "Hide Details" : "View Details"}
                    </button>
                )}

                <button
                    onClick={() => onApply(job)}
                    disabled={isApplied}
                    className={isApplied ? 'btn btn-secondary' : 'btn btn-primary'}
                    style={{ flex: 2, fontSize: '0.8rem', padding: '0.55rem', borderRadius: 'var(--radius-md)', opacity: isApplied ? 0.7 : 1 }}
                >
                    {isApplied ? <><CheckCircle size={14} /> Applied</> : <>Apply Now <ArrowRight size={14} /></>}
                </button>
            </div>

            {/* Learning Path Link */}
            <a href={`/learn?job=${encodeURIComponent(job.title)}&company=${encodeURIComponent(job.company_name)}`}
                style={{ display: 'block', textAlign: 'center', color: 'var(--text-light)', fontSize: '0.75rem', textDecoration: 'none', marginTop: '0.65rem', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--primary)'}
                onMouseLeave={e => e.target.style.color = 'var(--text-light)'}>
                📚 What to learn to crack this job →
            </a>
        </div>
    );
};

export default JobList;
