import React, { useState, useEffect } from 'react';
import api from '../api/client';
import { PlusCircle, List, CheckCircle, Clock, Briefcase, DollarSign, MapPin, Calendar, FileText, Layout, ArrowRight, ChevronRight, GraduationCap } from 'lucide-react';

const EmployerDashboard = () => {
    const [myJobs, setMyJobs] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [expandedJobId, setExpandedJobId] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        company_name: '',
        location: '',
        salary: '',
        deadline: '',
        listing_type: 'JOB',
        contact_email: '',
        linkedin_url: '',
        company_url: '',
        eligibility_criteria: '{"min_age": 18}'
    });

    useEffect(() => {
        fetchMyJobs();
    }, []);

    const fetchMyJobs = async () => {
        try {
            const res = await api.get('jobs/');
            setMyJobs(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...formData,
                eligibility_criteria: JSON.parse(formData.eligibility_criteria)
            };
            await api.post('jobs/create/', payload);
            alert('Job posted successfully!');
            setShowForm(false);
            fetchMyJobs();
        } catch (err) {
            alert('Failed to post job: ' + err.message);
        }
    };

    return (
        <div className="container animate-fade-in" style={{ paddingTop: '1.5rem', maxWidth: '800px' }}>
            {/* Header */}
            <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', padding: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                        width: '40px', height: '40px', borderRadius: 'var(--radius-md)',
                        background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <Layout size={18} color="white" />
                    </div>
                    <div>
                        <h1 style={{ fontSize: '1.25rem', margin: 0 }}>Employer Dashboard</h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: 0 }}>Manage postings and recruitment.</p>
                    </div>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="btn btn-primary" style={{ fontSize: '0.85rem', padding: '0.6rem 1.25rem', borderRadius: 'var(--radius-md)' }}>
                    {showForm ? 'Back to List' : <><PlusCircle size={16} /> Post Job</>}
                </button>
            </div>

            {showForm ? (
                <div className="card" style={{ padding: '2rem' }}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '0.25rem' }}>Post a New Job</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>Provide clear details to attract the best candidates.</p>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div className="input-group" style={{ marginBottom: 0 }}>
                            <label>Job Title</label>
                            <input type="text" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} placeholder="e.g. Senior Frontend Engineer" required />
                        </div>

                        <div className="input-group" style={{ marginBottom: 0 }}>
                            <label>Job Description</label>
                            <textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} placeholder="Role responsibilities, requirements, and tech stack..." style={{ minHeight: '120px' }} required />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label>Company Name</label>
                                <input type="text" value={formData.company_name} onChange={e => setFormData({ ...formData, company_name: e.target.value })} required />
                            </div>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label>Location</label>
                                <input type="text" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} required />
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label>Salary Range</label>
                                <input type="text" value={formData.salary} onChange={e => setFormData({ ...formData, salary: e.target.value })} placeholder="e.g. 10LPA - 15LPA" />
                            </div>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label>Listing Type</label>
                                <select value={formData.listing_type} onChange={e => setFormData({ ...formData, listing_type: e.target.value })}>
                                    <option value="JOB">Job</option>
                                    <option value="INTERNSHIP">Internship</option>
                                </select>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label>Deadline</label>
                                <input type="date" value={formData.deadline} onChange={e => setFormData({ ...formData, deadline: e.target.value })} required />
                            </div>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label>Contact Email</label>
                                <input type="email" value={formData.contact_email} onChange={e => setFormData({ ...formData, contact_email: e.target.value })} placeholder="hr@company.com" />
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label>LinkedIn URL</label>
                                <input type="url" value={formData.linkedin_url} onChange={e => setFormData({ ...formData, linkedin_url: e.target.value })} placeholder="https://linkedin.com/company/name" />
                            </div>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label>Company Website</label>
                                <input type="url" value={formData.company_url} onChange={e => setFormData({ ...formData, company_url: e.target.value })} placeholder="https://company.com" />
                            </div>
                        </div>

                        <div className="input-group" style={{ marginBottom: 0 }}>
                            <label>Eligibility JSON Rules</label>
                            <input type="text" value={formData.eligibility_criteria} onChange={e => setFormData({ ...formData, eligibility_criteria: e.target.value })} />
                            <small style={{ color: 'var(--text-light)', marginTop: '0.35rem', display: 'block', fontSize: '0.75rem' }}>
                                Format: {`{"min_age": 21, "min_experience": 2}`}
                            </small>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.85rem', borderRadius: 'var(--radius-lg)', fontSize: '0.95rem', marginTop: '0.5rem' }}>
                            Publish Opportunity <ArrowRight size={16} />
                        </button>
                    </form>
                </div>
            ) : (
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                        <List size={18} style={{ color: 'var(--primary)' }} />
                        <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: 0 }}>Your Active Postings</h3>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {myJobs.length > 0 ? myJobs.map(job => (
                            <div key={job.id} className="card" style={{ padding: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                                        <div style={{
                                            width: '40px', height: '40px', borderRadius: 'var(--radius-md)',
                                            background: 'var(--surface)', border: '1px solid var(--border)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontWeight: 800, fontSize: '0.75rem', color: 'var(--primary)'
                                        }}>
                                            {job.company_name?.substring(0, 2).toUpperCase()}
                                        </div>
                                        <div>
                                            <h4 style={{ fontSize: '0.9rem', fontWeight: 600, margin: 0 }}>{job.title}</h4>
                                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: '0.1rem 0 0' }}>
                                                {job.company_name} • {new Date(job.created_at).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        {job.is_verified ? (
                                            <span className="badge badge-accent"><CheckCircle size={10} style={{ marginRight: '0.15rem' }} /> Active</span>
                                        ) : (
                                            <span className="badge badge-warning"><Clock size={10} style={{ marginRight: '0.15rem' }} /> Verifying</span>
                                        )}
                                        <button className="btn btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.78rem' }}
                                            onClick={() => setExpandedJobId(expandedJobId === job.id ? null : job.id)}>
                                            {expandedJobId === job.id ? 'Hide' : 'View'} <ChevronRight size={12} style={{ transform: expandedJobId === job.id ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }} />
                                        </button>
                                    </div>
                                </div>
                                {expandedJobId === job.id && (
                                    <div style={{ marginTop: '1rem', padding: '1rem', background: 'var(--surface)', borderRadius: 'var(--radius-md)', borderTop: '1px solid var(--border)' }}>
                                        {job.description && (
                                            <div style={{ marginBottom: '0.75rem' }}>
                                                <p style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-light)', marginBottom: '0.25rem' }}>Description</p>
                                                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>{job.description}</p>
                                            </div>
                                        )}
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                                            {job.location && (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                                    <MapPin size={12} /> {job.location}
                                                </div>
                                            )}
                                            {job.salary && (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: 'var(--accent)', fontWeight: 600 }}>
                                                    <DollarSign size={12} /> {job.salary}
                                                </div>
                                            )}
                                            {job.deadline && (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                                    <Calendar size={12} /> Deadline: {job.deadline}
                                                </div>
                                            )}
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
                            </div>
                        )) : (
                            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                                <Briefcase size={40} style={{ color: 'var(--text-light)', marginBottom: '1rem' }} />
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>No jobs posted yet. Click "Post Job" to start.</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default EmployerDashboard;
