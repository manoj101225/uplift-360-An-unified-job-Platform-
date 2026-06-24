import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, ArrowRight, Layout, User as UserIcon, Mail, Briefcase } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        role: 'USER',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('register/', {
                username: formData.username,
                email: formData.email,
                password: formData.password,
                profile: { role: formData.role }
            });
            
            // Auto-login: backend now returns access token + user data on register
            if (res.data.access && res.data.user) {
                localStorage.setItem('token', res.data.access);
                localStorage.setItem('user', JSON.stringify(res.data.user));
                window.location.href = '/jobs'; // Full reload to pick up new auth state
            } else {
                // Fallback: try logging in with the same credentials
                await login(formData.username, formData.password);
                navigate('/jobs');
            }
        } catch (err) {
            const errorMsg = err.response?.data?.detail || 'Registration failed. Please choose a unique username.';
            setError(errorMsg);
        }
    };

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem' }}>
            <div className="animate-fade-in" style={{
                background: 'white', borderRadius: 'var(--radius-2xl)', padding: '2.5rem 2rem',
                width: '100%', maxWidth: '420px', boxShadow: 'var(--shadow-xl)',
                border: '1px solid var(--border-light)'
            }}>
                {/* Brand */}
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        <div style={{
                            width: '32px', height: '32px', background: 'var(--primary)', borderRadius: 'var(--radius-sm)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <Layout size={16} color="white" />
                        </div>
                        <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)' }}>
                            Uplift 360
                        </span>
                    </div>
                    <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.5rem' }}>
                        Create Account
                    </h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                        Join Uplift 360 to access jobs,<br />schemes, and AI-powered career tools.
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
                        <label>Username</label>
                        <input
                            type="text"
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            placeholder="Choose a username"
                            autoComplete="username"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="name@company.com"
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Security Password</label>
                        <div style={{ position: 'relative' }}>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                placeholder="Create a strong password"
                                autoComplete="new-password"
                                required
                                style={{ paddingRight: '3rem' }}
                            />
                            <button type="button" onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)',
                                    background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-light)',
                                    padding: '0.25rem', display: 'flex'
                                }}>
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Professional Role</label>
                        <select
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        >
                            <option value="USER">Job Seeker / Applicant</option>
                            <option value="EMPLOYER">Employer / Job Poster</option>
                            <option value="MENTOR">Mentor / Guide</option>
                        </select>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{
                        width: '100%', marginTop: '0.5rem', padding: '0.9rem',
                        fontSize: '0.95rem', borderRadius: 'var(--radius-lg)', gap: '0.5rem'
                    }}>
                        Create Account <ArrowRight size={18} />
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '1.75rem', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    Already have an account?{' '}
                    <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 700, textDecoration: 'none' }}>
                        Sign In
                    </Link>
                </p>
            </div>

            <p style={{ marginTop: '2rem', fontSize: '0.7rem', color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.08em', textAlign: 'center' }}>
                © 2025 UPLIFT 360 — AI-Powered Career Platform
            </p>
        </div>
    );
};

export default Register;
