import React from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, X, ArrowRight } from 'lucide-react';

const DeadlineNotification = ({ jobs }) => {
    const { t } = useTranslation();
    const [closed, setClosed] = React.useState(false);

    // Filter jobs with deadlines within 7 days
    const urgentJobs = jobs.filter(job => {
        const deadline = new Date(job.deadline);
        const today = new Date();
        const diffTime = deadline - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays >= 0 && diffDays <= 7;
    });

    if (urgentJobs.length === 0 || closed) return null;

    return (
        <div style={{ position: 'fixed', bottom: '5rem', right: '1rem', zIndex: 1000, maxWidth: '320px' }} className="animate-fade-in">
            <div style={{
                background: 'white', border: '1px solid #fde68a', borderLeft: '3px solid var(--warning)',
                borderRadius: 'var(--radius-lg)', padding: '1rem', boxShadow: 'var(--shadow-xl)'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--warning)', fontWeight: 700, fontSize: '0.85rem' }}>
                        <AlertTriangle size={16} /> Urgency Alert
                    </div>
                    <button onClick={() => setClosed(true)} style={{ background: 'none', border: 'none', color: 'var(--text-light)', cursor: 'pointer', padding: 0 }}>
                        <X size={16} />
                    </button>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '0.75rem' }}>
                    You have <strong>{urgentJobs.length}</strong> opportunities closing this week!
                </p>
                <button
                    className="btn btn-primary"
                    style={{ width: '100%', padding: '0.5rem', fontSize: '0.8rem', borderRadius: 'var(--radius-md)' }}
                    onClick={() => window.location.href = '/jobs'}
                >
                    View Urgent Jobs <ArrowRight size={14} />
                </button>
            </div>
        </div>
    );
};

export default DeadlineNotification;
