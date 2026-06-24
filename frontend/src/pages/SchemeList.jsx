import React, { useState, useEffect } from 'react';
import api from '../api/client';
import { FileText, Building, CheckCircle, ExternalLink, ShieldCheck, Info, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SchemeList = () => {
    const [schemes, setSchemes] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        fetchSchemes();
    }, []);

    const fetchSchemes = async () => {
        try {
            const res = await api.get('schemes/');
            setSchemes(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async (schemeId) => {
        if (!user) {
            alert('Please login to apply');
            return;
        }
        try {
            await api.post(`schemes/${schemeId}/apply/`);
            alert('Applied to scheme successfully!');
        } catch (err) {
            alert('Failed to apply');
        }
    };

    if (loading) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
            <div style={{ textAlign: 'center' }}>
                <div style={{
                    display: 'inline-block', width: 40, height: 40,
                    border: '3px solid var(--border)', borderTopColor: 'var(--primary)',
                    borderRadius: '50%', animation: 'spin 0.8s linear infinite'
                }} />
                <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem', fontSize: '0.88rem' }}>Loading government schemes…</p>
            </div>
        </div>
    );

    return (
        <div className="container animate-fade-in" style={{ paddingTop: '1.5rem' }}>
            {/* Header */}
            <div style={{ marginBottom: '1.5rem' }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', color: 'var(--primary)', marginBottom: '0.35rem' }}>
                    Government Schemes
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    Direct access to verified welfare programs and citizen benefits.
                </p>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.75rem', color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 600 }}>
                    <ShieldCheck size={16} /> Verified by The Curator
                </div>
            </div>

            {/* Scheme Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {schemes.length > 0 ? schemes.map(scheme => (
                    <div key={scheme.id} className="card animate-fade-in" style={{ padding: '1.25rem', borderLeft: '3px solid var(--warning)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.75rem' }}>
                            <div style={{ display: 'flex', gap: '0.75rem' }}>
                                <div style={{
                                    width: '42px', height: '42px', borderRadius: 'var(--radius-md)',
                                    background: 'var(--warning-light)', display: 'flex', alignItems: 'center',
                                    justifyContent: 'center', flexShrink: 0
                                }}>
                                    <FileText size={18} style={{ color: 'var(--warning)' }} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 0.2rem', color: 'var(--primary)' }}>{scheme.title}</h3>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                                        <Building size={14} /> {scheme.department}
                                    </div>
                                </div>
                            </div>
                            <span className="badge badge-accent" style={{ flexShrink: 0 }}>
                                <CheckCircle size={10} style={{ marginRight: '0.2rem' }} /> LIVE
                            </span>
                        </div>

                        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '0.75rem' }}>{scheme.description}</p>

                        <div style={{
                            background: 'var(--surface)', borderRadius: 'var(--radius-md)',
                            padding: '0.75rem', marginBottom: '1rem'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
                                <Info size={14} style={{ color: 'var(--primary)' }} /> Eligibility
                            </div>
                            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.4 }}>
                                Open to students and early-stage entrepreneurs. Income certificates may be required.
                            </p>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <a href={scheme.gov_link} target="_blank" rel="noopener noreferrer"
                                className="btn btn-secondary" style={{ flex: 1, fontSize: '0.8rem', padding: '0.55rem', borderRadius: 'var(--radius-md)' }}>
                                <ExternalLink size={14} /> Official Portal
                            </a>
                            <button
                                onClick={() => handleApply(scheme.id)}
                                className="btn" style={{
                                    flex: 1, fontSize: '0.8rem', padding: '0.55rem', borderRadius: 'var(--radius-md)',
                                    background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: 'white', border: 'none'
                                }}>
                                Apply Now <ArrowRight size={14} />
                            </button>
                        </div>
                    </div>
                )) : (
                    <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                        <FileText size={40} style={{ color: 'var(--text-light)', marginBottom: '1rem' }} />
                        <h3 style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>No government schemes are currently listed.</h3>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SchemeList;
