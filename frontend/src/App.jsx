import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, NavLink, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import './i18n';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Login from './pages/Login';
import Register from './pages/Register';
import JobList from './pages/JobList';
import SchemeList from './pages/SchemeList';
import Profile from './pages/Profile';
import EmployerDashboard from './pages/EmployerDashboard';
import ApplicationTracker from './pages/ApplicationTracker';
import LearningResources from './pages/LearningResources';
import MentorList from './pages/MentorList';
import MentorRegister from './pages/MentorRegister';
import { Home, Compass, FileText, BookOpen, Users } from 'lucide-react';

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) return null;
    return user ? children : <Navigate to="/login" />;
};

const BottomNav = () => {
    const location = useLocation();
    const { user } = useAuth();
    
    // Hide bottom nav on login/register pages
    if (['/login', '/register'].includes(location.pathname)) return null;

    const tabs = [
        { to: '/', icon: Home, label: 'Home' },
        { to: '/jobs', icon: Compass, label: 'Discover' },
        { to: '/mentors', icon: Users, label: 'Mentors' },
        { to: '/learn', icon: BookOpen, label: 'Path' },
    ];

    return (
        <nav className="bottom-nav">
            {tabs.map(tab => {
                const Icon = tab.icon;
                const isActive = location.pathname === tab.to || 
                    (tab.to === '/jobs' && ['/jobs', '/schemes'].includes(location.pathname));
                return (
                    <NavLink key={tab.to} to={tab.to} className={`bottom-nav-item ${isActive ? 'active' : ''}`}>
                        <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
                        <span>{tab.label}</span>
                    </NavLink>
                );
            })}
        </nav>
    );
};

function App() {
    return (
        <Router>
            <AuthProvider>
                <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
                    <Navbar />
                    <main className="page-content" style={{ flex: 1 }}>
                        <Routes>
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/jobs" element={<JobList />} />
                            <Route path="/schemes" element={<SchemeList />} />
                            <Route path="/profile" element={
                                <ProtectedRoute>
                                    <Profile />
                                </ProtectedRoute>
                            } />
                            <Route path="/applications" element={
                                <ProtectedRoute>
                                    <ApplicationTracker />
                                </ProtectedRoute>
                            } />
                            <Route path="/dashboard" element={
                                <ProtectedRoute>
                                    <EmployerDashboard />
                                </ProtectedRoute>
                            } />
                            <Route path="/learn" element={<LearningResources />} />
                            <Route path="/mentors" element={<MentorList />} />
                            <Route path="/mentors/register" element={
                                <ProtectedRoute>
                                    <MentorRegister />
                                </ProtectedRoute>
                            } />
                            <Route path="/" element={<Hero />} />
                        </Routes>
                    </main>
                    <BottomNav />
                </div>
            </AuthProvider>
        </Router>
    );
}

export default App;
