import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';
import { Eye, EyeOff, ArrowRight, Layout, RotateCcw, CheckCircle } from 'lucide-react';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [mode, setMode] = useState('login'); // 'login' or 'reset'
    const [resetSuccess, setResetSuccess] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await login(username, password);
            navigate('/jobs');
        } catch (err) {
            const detail = err.response?.data?.detail || '';
            setError(detail || 'Invalid username or password. Try "Forgot Password?" to reset it.');
        }
    };

    const handleReset = async (e) => {
        e.preventDefault();
        setError('');
        if (!username.trim()) {
            setError('Please enter your username.');
            return;
        }
        if (!password.trim() || password.length < 4) {
            setError('Password must be at least 4 characters.');
            return;
        }
        try {
            await api.post('reset-password/', { username, password });
            setResetSuccess(true);
            // Auto-login after reset
            setTimeout(async () => {
                try {
                    await login(username, password);
                    navigate('/jobs');
                } catch {
                    setMode('login');
                    setResetSuccess(false);
                }
            }, 1500);
        } catch (err) {
            setError(err.response?.data?.detail || 'Reset failed. Make sure your username is correct.');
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
                        {mode === 'login' ? 'Welcome Back' : 'Reset Password'}
                    </h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                        {mode === 'login' 
                            ? <>Sign in to explore jobs, government schemes,<br />and AI-powered career tools.</>
                            : <>Enter your email or username and choose a new password.</>}
                    </p>
                </div>

                {/* Social Buttons - only in login mode */}
                {mode === 'login' && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
                        <button type="button" className="btn btn-secondary" style={{
                            padding: '0.7rem', fontSize: '0.8rem', fontWeight: 700, gap: '0.5rem',
                            borderRadius: 'var(--radius-lg)'
                        }}>
                            <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                            GOOGLE
                        </button>
                        <button type="button" className="btn btn-secondary" style={{
                            padding: '0.7rem', fontSize: '0.8rem', fontWeight: 700, gap: '0.5rem',
                            borderRadius: 'var(--radius-lg)'
                        }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="#0077B5"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                            LINKEDIN
                        </button>
                    </div>
                )}

                {/* Divider */}
                {mode === 'login' && <div className="divider">OR USE EMAIL</div>}

                {/* Reset Success Message */}
                {resetSuccess && (
                    <div style={{
                        padding: '0.75rem 1rem', background: 'var(--accent-light)', color: '#059669',
                        borderRadius: 'var(--radius-md)', marginBottom: '1rem', textAlign: 'center',
                        fontSize: '0.85rem', fontWeight: 600, border: '1px solid rgba(16,185,129,0.2)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
                    }}>
                        <CheckCircle size={16} /> Password reset! Logging you in...
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div style={{
                        padding: '0.75rem 1rem', background: 'var(--error-light)', color: 'var(--error)',
                        borderRadius: 'var(--radius-md)', marginBottom: '1rem', textAlign: 'center',
                        fontSize: '0.85rem', fontWeight: 600, border: '1px solid rgba(239,68,68,0.2)'
                    }}>
                        {error}
                    </div>
                )}

                {/* Form */}
                <form onSubmit={mode === 'login' ? handleLogin : handleReset}>
                    <div className="input-group">
                        <label>{mode === 'login' ? 'Email or Username' : 'Your Email or Username'}</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter your email or username"
                            autoComplete="username email"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                            <label style={{ margin: 0 }}>{mode === 'login' ? 'Password' : 'New Password'}</label>
                            {mode === 'login' && (
                                <span 
                                    onClick={() => { setMode('reset'); setError(''); setResetSuccess(false); }}
                                    style={{ fontSize: '0.78rem', color: 'var(--primary-light)', fontWeight: 600, cursor: 'pointer' }}
                                >
                                    Forgot Password?
                                </span>
                            )}
                        </div>
                        <div style={{ position: 'relative' }}>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder={mode === 'login' ? '••••••••' : 'Choose a new password'}
                                autoComplete={mode === 'login' ? "current-password" : "new-password"}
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

                    <button type="submit" className="btn btn-primary" style={{
                        width: '100%', marginTop: '0.5rem', padding: '0.9rem',
                        fontSize: '0.95rem', borderRadius: 'var(--radius-lg)',
                        gap: '0.5rem'
                    }}>
                        {mode === 'login' ? (
                            <>Sign In <ArrowRight size={18} /></>
                        ) : (
                            <>Reset & Sign In <RotateCcw size={18} /></>
                        )}
                    </button>
                </form>

                {/* Mode toggle */}
                {mode === 'reset' && (
                    <p style={{ textAlign: 'center', marginTop: '1rem' }}>
                        <span 
                            onClick={() => { setMode('login'); setError(''); setResetSuccess(false); }}
                            style={{ color: 'var(--primary)', fontWeight: 700, cursor: 'pointer', fontSize: '0.88rem' }}
                        >
                            ← Back to Sign In
                        </span>
                    </p>
                )}

                <p style={{ textAlign: 'center', marginTop: '1.75rem', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    Don't have an account?{' '}
                    <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 700, textDecoration: 'none' }}>
                        Register Now
                    </Link>
                </p>
            </div>

            {/* Footer */}
            <p style={{ marginTop: '2rem', fontSize: '0.7rem', color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.08em', textAlign: 'center' }}>
                © 2025 UPLIFT 360 — AI-Powered Career Platform
            </p>
        </div>
    );
};

export default Login;

