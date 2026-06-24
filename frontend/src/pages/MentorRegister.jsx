import React, { useState } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';
import { UserPlus, ArrowRight, ArrowLeft, User, Phone, Mail, Briefcase, Users, Award, Linkedin, FileText, Layout } from 'lucide-react';

const MentorRegister = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: user?.email || '',
        profession: '',
        people_guided: 0,
        bio: '',
        linkedin_url: '',
    });

    if (!user) {
        return (
            <div className="container animate-fade-in" style={{ paddingTop: '3rem', textAlign: 'center' }}>
                <div className="card" style={{ maxWidth: '420px', margin: '0 auto', padding: '3rem 2rem' }}>
                    <Users size={40} style={{ color: 'var(--text-light)', marginBottom: '1rem' }} />
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>Sign In Required</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '1.5rem' }}>
                        You need to be signed in to register as a mentor.
                    </p>
                    <NavLink to="/login" className="btn btn-primary" style={{ padding: '0.8rem 2rem', borderRadius: 'var(--radius-lg)' }}>
                        Sign In <ArrowRight size={16} />
                    </NavLink>
                </div>
            </div>
        );
    }

    if (success) {
        return (
            <div className="container animate-fade-in" style={{ paddingTop: '3rem', textAlign: 'center' }}>
                <div className="card" style={{ maxWidth: '480px', margin: '0 auto', padding: '3rem 2rem' }}>
                    <div style={{
                        width: '64px', height: '64px', borderRadius: 'var(--radius-lg)',
                        background: 'linear-gradient(135deg, #d1fae5, #a7f3d0)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        margin: '0 auto 1.5rem', boxShadow: '0 4px 12px rgba(16,185,129,0.2)'
                    }}>
                        <Award size={28} style={{ color: '#047857' }} />
                    </div>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>
                        Welcome, Mentor! 🎉
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '2rem' }}>
                        You're now registered as a mentor on Uplift 360. Students and job seekers can now find and contact you for guidance.
                    </p>
                    <NavLink to="/mentors" className="btn btn-primary" style={{ padding: '0.85rem 2rem', borderRadius: 'var(--radius-lg)', fontSize: '0.95rem' }}>
                        View Mentor Directory <ArrowRight size={16} />
                    </NavLink>
                </div>
            </div>
        );
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await api.post('mentors/register/', formData);
            setSuccess(true);
        } catch (err) {
            const msg = err.response?.data?.detail || 'Registration failed. Please try again.';
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem' }}>
            <div className="animate-fade-in" style={{
                background: 'white', borderRadius: 'var(--radius-2xl)', padding: '2.5rem 2rem',
                width: '100%', maxWidth: '520px', boxShadow: 'var(--shadow-xl)',
                border: '1px solid var(--border-light)'
            }}>
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        <div style={{
                            width: '36px', height: '36px',
                            background: 'linear-gradient(135deg, var(--accent), var(--teal))',
                            borderRadius: 'var(--radius-md)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '0 2px 8px rgba(16,185,129,0.25)'
                        }}>
                            <UserPlus size={18} color="white" />
                        </div>
                        <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)' }}>
                            Mentor Registration
                        </span>
                    </div>
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.5rem' }}>
                        Register as Mentor
                    </h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                        Share your experience and help the<br />next generation of professionals.
                    </p>
                </div>

                {error && (
                    <div style={{
                        padding: '0.75rem 1rem', background: 'var(--error-light)', color: 'var(--error)',
                        borderRadius: 'var(--radius-md)', marginBottom: '1rem', textAlign: 'center',
                        fontSize: '0.85rem', fontWeight: 600, border: '1px solid rgba(239,68,68,0.2)'
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Your full name"
                            required
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="input-group">
                            <label>Phone Number</label>
                            <input
                                type="tel"
                                value={formData.phone}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                placeholder="+91 XXXXX XXXXX"
                                required
                            />
                        </div>
                        <div className="input-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                placeholder="mentor@email.com"
                                required
                            />
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                        <div className="input-group">
                            <label>Profession</label>
                            <input
                                type="text"
                                value={formData.profession}
                                onChange={e => setFormData({ ...formData, profession: e.target.value })}
                                placeholder="e.g. Software Engineer, Data Scientist"
                                required
                            />
                        </div>
                        <div className="input-group">
                            <label>People Guided</label>
                            <input
                                type="number"
                                min="0"
                                value={formData.people_guided}
                                onChange={e => setFormData({ ...formData, people_guided: parseInt(e.target.value) || 0 })}
                                placeholder="0"
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Bio / About You</label>
                        <textarea
                            value={formData.bio}
                            onChange={e => setFormData({ ...formData, bio: e.target.value })}
                            placeholder="Tell mentees about your experience, skills, and how you can help them..."
                            style={{ minHeight: '100px' }}
                        />
                    </div>

                    <div className="input-group">
                        <label>LinkedIn Profile (Optional)</label>
                        <input
                            type="url"
                            value={formData.linkedin_url}
                            onChange={e => setFormData({ ...formData, linkedin_url: e.target.value })}
                            placeholder="https://linkedin.com/in/yourprofile"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary"
                        style={{
                            width: '100%', marginTop: '0.5rem', padding: '0.9rem',
                            fontSize: '0.95rem', borderRadius: 'var(--radius-lg)', gap: '0.5rem',
                            opacity: loading ? 0.7 : 1
                        }}
                    >
                        {loading ? 'Registering...' : <><UserPlus size={18} /> Register as Mentor</>}
                    </button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                    <NavLink to="/mentors" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <ArrowLeft size={14} /> Back to Mentor Directory
                    </NavLink>
                </div>
            </div>

            <p style={{ marginTop: '2rem', fontSize: '0.7rem', color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.08em', textAlign: 'center' }}>
                © 2025 UPLIFT 360 — Mentor Connect
            </p>
        </div>
    );
};

export default MentorRegister;
