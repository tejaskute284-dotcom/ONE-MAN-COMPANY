import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, DollarSign, Users, Briefcase, Lightbulb, PenTool, Mail, Globe } from 'lucide-react';

import Dashboard from './pages/Dashboard';
import ChatBot from './pages/ChatBot';
import Finance from './pages/Finance';
import ClientRelations from './pages/ClientRelations';
import TaskPlanner from './pages/TaskPlanner';
import Marketing from './pages/Marketing';
import Strategy from './pages/Strategy';
import ContentStudio from './pages/ContentStudio';
import EmailAssistant from './pages/EmailAssistant';
import WebsiteBuilder from './pages/WebsiteBuilder';
import Login from './pages/Login';
import Register from './pages/Register';
import { AuthProvider, AuthContext } from './context/AuthContext';

import ParticlesBackground from './components/ParticlesBackground';

const CustomCursor = () => {
    const [position, setPosition] = React.useState({ x: 0, y: 0 });

    React.useEffect(() => {
        const updateCursor = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', updateCursor);
        return () => window.removeEventListener('mousemove', updateCursor);
    }, []);

    return (
        <>
            <div className="cursor-dot" style={{ left: `${position.x}px`, top: `${position.y}px` }}></div>
            <div className="cursor-outline" style={{ left: `${position.x}px`, top: `${position.y}px` }}></div>
        </>
    );
};

const App = () => {
    return (
        <AuthProvider>
            <CustomCursor />
            <div className="holographic-grid"></div>
            <ParticlesBackground />
            <Router>
                <AppContent />
            </Router>
        </AuthProvider>
    );
};

const AppContent = () => {
    const { user, logout, loading } = React.useContext(AuthContext);

    if (loading) {
        return <div className="flex items-center justify-center h-screen text-white text-xl">Loading OneManCompany...</div>;
    }

    if (!user) {
        return (
            <div className="auth-only-container">
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
            </div>
        );
    }

    return (
        <div className="app-container">
            <div className="sidebar">
                <div className="mb-6 px-4">
                    <h1 className="text-2xl font-bold tracking-tighter glow-text" style={{ fontSize: '1.8rem', margin: 0 }}>
                        OneMan<span className="text-neon-purple">Co.</span>
                    </h1>
                </div>

                <nav className="flex flex-col gap-2">
                    <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <LayoutDashboard size={20} /> Dashboard
                    </NavLink>
                    <NavLink to="/chat" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <MessageSquare size={20} /> AI Chat Bot
                    </NavLink>
                    <NavLink to="/marketing" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Lightbulb size={20} /> Marketing AI
                    </NavLink>
                    <NavLink to="/finance" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <DollarSign size={20} /> Finance Manager
                    </NavLink>
                    <NavLink to="/clients" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Users size={20} /> Client Relations
                    </NavLink>
                    <NavLink to="/strategy" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Briefcase size={20} /> Strategy Advisor
                    </NavLink>
                    <NavLink to="/content" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <PenTool size={20} /> Content Studio
                    </NavLink>
                    <NavLink to="/email" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Mail size={20} /> Email Assistant
                    </NavLink>
                    <NavLink to="/tasks" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Briefcase size={20} /> Task Planner
                    </NavLink>
                    <NavLink to="/website" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Globe size={20} /> Website Builder
                    </NavLink>

                    <div style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid var(--glass-border)' }}>
                        <button onClick={logout} className="nav-item w-full text-left cursor-pointer hover:bg-red-500/10 hover:text-red-400">
                            <Users size={20} /> Logout ({user.username})
                        </button>
                    </div>
                </nav>
            </div>

            <div className="main-content">
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/chat" element={<ChatBot />} />
                    <Route path="/marketing" element={<Marketing />} />
                    <Route path="/finance" element={<Finance />} />
                    <Route path="/clients" element={<ClientRelations />} />
                    <Route path="/strategy" element={<Strategy />} />
                    <Route path="/content" element={<ContentStudio />} />
                    <Route path="/email" element={<EmailAssistant />} />
                    <Route path="/tasks" element={<TaskPlanner />} />
                    <Route path="/website" element={<WebsiteBuilder />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </div>
        </div>
    );
};

export default App;
