import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import { Search, Phone, Mail, Linkedin, Users, Award, ArrowRight, UserPlus, Filter, Briefcase, Star } from 'lucide-react';

const MentorList = () => {
    const [mentors, setMentors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [professionFilter, setProfessionFilter] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        fetchMentors();
    }, []);

    const fetchMentors = async () => {
        try {
            const res = await api.get('mentors/');
            setMentors(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const professions = [...new Set(mentors.map(m => m.profession).filter(Boolean))];

    const filteredMentors = mentors.filter(m => {
        const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            m.profession.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (m.bio && m.bio.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesProfession = !professionFilter || m.profession === professionFilter;
        return matchesSearch && matchesProfession;
    });

    if (loading) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
            <div style={{ textAlign: 'center' }}>
                <div style={{
                    display: 'inline-block', width: 40, height: 40,
                    border: '3px solid var(--border)', borderTopColor: 'var(--primary)',
                    borderRadius: '50%', animation: 'spin 0.8s linear infinite'
                }} />
                <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem', fontSize: '0.88rem' }}>Loading mentors…</p>
            </div>
        </div>
    );

    return (
        <div className="container animate-fade-in" style={{ paddingTop: '1.5rem' }}>
            {/* Header */}
            <div style={{ marginBottom: '1.5rem' }}>
                <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                    padding: '0.35rem 0.85rem', background: 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(13,148,136,0.1))',
                    borderRadius: 'var(--radius-full)', marginBottom: '1rem',
                    color: 'var(--teal)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em'
                }}>
                    <Users size={14} /> Mentor Connect
                </div>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', color: 'var(--primary)', marginBottom: '0.35rem' }}>
                    Find Your Mentor
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', maxWidth: '480px' }}>
                    Connect with experienced professionals who can guide your career journey. Reach out via phone or email.
                </p>
            </div>

            {/* CTA - Register as Mentor */}
            {user && (
                <NavLink to="/mentors/register" className="mentor-cta-card" style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '1.25rem 1.5rem', marginBottom: '1.5rem', textDecoration: 'none',
                    background: 'linear-gradient(135deg, var(--primary) 0%, #1e3a5f 100%)',
                    borderRadius: 'var(--radius-xl)', color: 'white',
                    boxShadow: 'var(--shadow-3d), inset 0 1px 0 rgba(255,255,255,0.08)',
                    transition: 'var(--transition-spring)', position: 'relative', overflow: 'hidden'
                }}>
                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                            <UserPlus size={18} />
                            <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>Become a Mentor</span>
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', margin: 0 }}>
                            Share your expertise and help others grow in their career.
                        </p>
                    </div>
                    <ArrowRight size={20} style={{ color: 'rgba(255,255,255,0.6)', position: 'relative', zIndex: 1 }} />
                    <div style={{
                        position: 'absolute', top: '-40%', right: '-15%', width: '50%', height: '120%',
                        background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)',
                        pointerEvents: 'none'
                    }} />
                </NavLink>
            )}

            {/* Search & Filter */}
            <div className="card" style={{ marginBottom: '1.25rem', padding: '1.25rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, position: 'relative', minWidth: '200px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
                        <input
                            type="text"
                            placeholder="Search by name, profession, or expertise..."
                            style={{ paddingLeft: '2.5rem', marginBottom: 0, fontSize: '0.88rem' }}
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <select
                        value={professionFilter}
                        onChange={e => setProfessionFilter(e.target.value)}
                        style={{ marginBottom: 0, fontSize: '0.85rem', maxWidth: '200px' }}
                    >
                        <option value="">All Professions</option>
                        {professions.map(p => (
                            <option key={p} value={p}>{p}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Results count */}
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1rem', fontWeight: 500 }}>
                Showing <strong style={{ color: 'var(--text-main)' }}>{filteredMentors.length}</strong> mentors available
            </p>

            {/* Mentor Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingBottom: '2rem' }}>
                {filteredMentors.length > 0 ? filteredMentors.map(mentor => (
                    <MentorCard key={mentor.id} mentor={mentor} />
                )) : (
                    <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                        <Users size={40} style={{ color: 'var(--text-light)', marginBottom: '1rem' }} />
                        <h3 style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>No mentors found</h3>
                        <p style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>
                            {user ? 'Be the first to register as a mentor!' : 'Sign in to register as a mentor.'}
                        </p>
                        {user && (
                            <NavLink to="/mentors/register" className="btn btn-primary" style={{ marginTop: '1rem', padding: '0.7rem 1.5rem', borderRadius: 'var(--radius-lg)' }}>
                                <UserPlus size={16} /> Register Now
                            </NavLink>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

// ── Mentor Card Component ─────────────────────────────────────────────────────
const MentorCard = ({ mentor }) => {
    const [expanded, setExpanded] = useState(false);

    const initials = mentor.name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    // Generate a consistent color based on name
    const hue = mentor.name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360;
    const avatarBg = `hsl(${hue}, 55%, 92%)`;
    const avatarColor = `hsl(${hue}, 55%, 35%)`;

    return (
        <div className="card animate-fade-in" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', gap: '0.85rem' }}>
                {/* Avatar */}
                <div style={{
                    width: '52px', height: '52px', borderRadius: 'var(--radius-lg)',
                    background: avatarBg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 800, fontSize: '1rem', color: avatarColor, flexShrink: 0,
                    boxShadow: `0 2px 8px ${avatarBg}`, transition: 'var(--transition-spring)'
                }}>
                    {initials}
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '0.5rem' }}>
                        <div>
                            <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: 0 }}>{mentor.name}</h3>
                            <p style={{ fontSize: '0.82rem', color: 'var(--teal)', margin: '0.15rem 0 0', fontWeight: 600 }}>
                                <Briefcase size={12} style={{ marginRight: '0.25rem', verticalAlign: 'middle' }} />
                                {mentor.profession}
                            </p>
                        </div>
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: '0.3rem',
                            padding: '0.25rem 0.65rem', borderRadius: 'var(--radius-full)',
                            background: 'linear-gradient(135deg, #d1fae5, #a7f3d0)', fontSize: '0.72rem',
                            fontWeight: 700, color: '#047857'
                        }}>
                            <Award size={12} />
                            {mentor.people_guided}+ guided
                        </div>
                    </div>

                    {/* Bio */}
                    {mentor.bio && (
                        <p style={{
                            fontSize: '0.82rem', color: 'var(--text-muted)', margin: '0.6rem 0 0',
                            lineHeight: 1.5,
                            display: expanded ? 'block' : '-webkit-box',
                            WebkitLineClamp: expanded ? 'unset' : 2,
                            WebkitBoxOrient: 'vertical', overflow: 'hidden'
                        }}>
                            {mentor.bio}
                        </p>
                    )}
                    {mentor.bio && mentor.bio.length > 100 && (
                        <button onClick={() => setExpanded(!expanded)} style={{
                            background: 'none', border: 'none', color: 'var(--primary)',
                            fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', padding: 0, marginTop: '0.25rem'
                        }}>
                            {expanded ? 'Show less' : 'Read more'}
                        </button>
                    )}
                </div>
            </div>

            {/* Contact Actions */}
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <a href={`tel:${mentor.phone}`} className="btn btn-primary mentor-contact-btn" style={{
                    flex: 1, fontSize: '0.82rem', padding: '0.6rem', borderRadius: 'var(--radius-md)',
                    textDecoration: 'none', textAlign: 'center'
                }}>
                    <Phone size={15} /> Call
                </a>
                <a href={`mailto:${mentor.email}`} className="btn btn-secondary mentor-contact-btn" style={{
                    flex: 1, fontSize: '0.82rem', padding: '0.6rem', borderRadius: 'var(--radius-md)',
                    textDecoration: 'none', textAlign: 'center'
                }}>
                    <Mail size={15} /> Email
                </a>
                {mentor.linkedin_url && (
                    <a href={mentor.linkedin_url} target="_blank" rel="noreferrer" className="btn btn-secondary mentor-contact-btn" style={{
                        flex: 1, fontSize: '0.82rem', padding: '0.6rem', borderRadius: 'var(--radius-md)',
                        textDecoration: 'none', textAlign: 'center'
                    }}>
                        <Linkedin size={15} /> LinkedIn
                    </a>
                )}
            </div>

            {/* Contact Info Row */}
            <div style={{
                display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '0.75rem',
                padding: '0.65rem 0.85rem', background: 'var(--surface)', borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <Phone size={12} style={{ color: 'var(--accent)' }} />
                    <span>{mentor.phone}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <Mail size={12} style={{ color: 'var(--primary)' }} />
                    <span>{mentor.email}</span>
                </div>
            </div>
        </div>
    );
};

export default MentorList;
