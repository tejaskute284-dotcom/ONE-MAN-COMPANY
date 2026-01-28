import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Mail, Send, PenTool, Inbox, RefreshCw, Zap, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import BentoBox from '../components/BentoBox.jsx';

const EmailAssistant = () => {
    const [activeTab, setActiveTab] = useState('inbox');
    const [loading, setLoading] = useState(false);

    // Inbox State
    const [emails, setEmails] = useState([]);

    // Compose State
    const [composeTo, setComposeTo] = useState('');
    const [composeSubject, setComposeSubject] = useState('');
    const [composeBody, setComposeBody] = useState('');
    const [sendResult, setSendResult] = useState(null);

    // Analysis State
    const [emailContent, setEmailContent] = useState('');
    const [analysis, setAnalysis] = useState(null);
    const [isScanning, setIsScanning] = useState(false);

    useEffect(() => {
        if (activeTab === 'inbox') {
            fetchInbox();
        }
    }, [activeTab]);

    const fetchInbox = async () => {
        setLoading(true);
        try {
            const res = await axios.get('/api/email/inbox');
            setEmails(res.data.emails);
        } catch (e) { console.error(e); }
        setLoading(false);
    };

    const sendEmail = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await axios.post('/api/email/send', {
                to: composeTo,
                subject: composeSubject,
                body: composeBody
            });
            setSendResult(res.data);
            if (res.data.success) {
                setComposeTo('');
                setComposeSubject('');
                setComposeBody('');
                setTimeout(() => setSendResult(null), 5000);
            }
        } catch (e) {
            setSendResult({ success: false, error: e.message });
        }
        setLoading(false);
    };

    const processEmail = async () => {
        setLoading(true);
        setIsScanning(true);
        setAnalysis(null); // Clear previous

        // Simulating scan delay for effect
        setTimeout(async () => {
            try {
                const res = await axios.post('/api/ai/email-parse', { emailContent });
                setAnalysis(res.data.analysis);
            } catch (e) { console.error(e); }
            setLoading(false);
            setIsScanning(false);
        }, 2000);
    };

    const generateReply = async (email) => {
        setLoading(true);
        setActiveTab('compose');
        setComposeTo(email.from);
        setComposeSubject(`Re: ${email.subject}`);
        setComposeBody('AI is drafting your reply...');

        try {
            const res = await axios.post('/api/ai/email-reply', { emailContent: email.body });
            setComposeBody(res.data.reply);
        } catch (e) {
            setComposeBody('Error generating reply. Please try again.');
            console.error(e);
        }
        setLoading(false);
    };

    return (
        <div className="max-w-6xl mx-auto p-4">
            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl font-bold mb-8 flex items-center gap-3"
            >
                <div className="p-2 bg-blue-500/20 rounded-lg border border-blue-500/50">
                    <Mail className="text-neon-blue" size={32} />
                </div>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-400">
                    Command Center // Email
                </span>
            </motion.h1>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Navigation Sidebar (Bento) */}
                <BentoBox className="col-span-1 lg:h-[400px]" title="Modules">
                    <div className="flex flex-col gap-3 h-full">
                        <button
                            onClick={() => setActiveTab('inbox')}
                            className={`p-4 rounded-xl flex items-center gap-3 transition-all ${activeTab === 'inbox' ? 'bg-blue-600/30 border border-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.3)]' : 'bg-white/5 hover:bg-white/10 text-gray-400'}`}
                        >
                            <Inbox size={20} />
                            <span className="font-semibold">Inbox Link</span>
                            {activeTab === 'inbox' && <div className="w-2 h-2 bg-blue-400 rounded-full ml-auto animate-pulse" />}
                        </button>

                        <button
                            onClick={() => setActiveTab('compose')}
                            className={`p-4 rounded-xl flex items-center gap-3 transition-all ${activeTab === 'compose' ? 'bg-purple-600/30 border border-purple-500 text-white shadow-[0_0_15px_rgba(147,51,234,0.3)]' : 'bg-white/5 hover:bg-white/10 text-gray-400'}`}
                        >
                            <Send size={20} />
                            <span className="font-semibold">Compose</span>
                            {activeTab === 'compose' && <div className="w-2 h-2 bg-purple-400 rounded-full ml-auto animate-pulse" />}
                        </button>

                        <button
                            onClick={() => setActiveTab('analysis')}
                            className={`p-4 rounded-xl flex items-center gap-3 transition-all ${activeTab === 'analysis' ? 'bg-green-600/30 border border-green-500 text-white shadow-[0_0_15px_rgba(22,163,74,0.3)]' : 'bg-white/5 hover:bg-white/10 text-gray-400'}`}
                        >
                            <Shield size={20} />
                            <span className="font-semibold">AI Analysis</span>
                            {activeTab === 'analysis' && <div className="w-2 h-2 bg-green-400 rounded-full ml-auto animate-pulse" />}
                        </button>
                    </div>
                </BentoBox>

                {/* Main Content Area (Bento) */}
                <BentoBox className="col-span-1 lg:col-span-3 min-h-[600px]" title={activeTab === 'inbox' ? 'Secure Inbox Feed' : activeTab === 'compose' ? 'Transmitter' : 'Intelligence Scanner'}>
                    <AnimatePresence mode="wait">
                        {activeTab === 'inbox' && (
                            <motion.div
                                key="inbox"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="h-full flex flex-col"
                            >
                                <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
                                        <span className="text-sm font-mono text-blue-300">LIVE CONNECTION ESTABLISHED</span>
                                    </div>
                                    <button onClick={fetchInbox} className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-blue-400">
                                        <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
                                    </button>
                                </div>

                                <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar flex-1">
                                    {emails.map(email => (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            key={email.id}
                                            className="group p-5 bg-white/5 rounded-xl border border-white/5 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all cursor-default"
                                        >
                                            <div className="flex justify-between mb-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold">
                                                        {email.from.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <span className="font-bold text-white block leading-tight">{email.from}</span>
                                                        <span className="text-[10px] text-gray-500 uppercase tracking-wider">Intercepted: {new Date(email.date).toLocaleDateString()}</span>
                                                    </div>
                                                </div>
                                                <Zap size={16} className="text-gray-600 group-hover:text-yellow-400 transition-colors" />
                                            </div>

                                            <h4 className="text-lg font-medium text-gray-200 mb-2 group-hover:text-blue-300 transition-colors">{email.subject}</h4>

                                            <div className="text-gray-400 text-sm mb-4 line-clamp-2 pl-4 border-l-2 border-white/10 group-hover:border-blue-500 transition-colors">
                                                {email.body}
                                            </div>

                                            <div className="flex gap-3">
                                                <button
                                                    onClick={() => generateReply(email)}
                                                    className="px-4 py-2 bg-neon-purple/20 text-neon-purple border border-neon-purple/50 rounded-lg hover:bg-neon-purple/30 text-sm flex items-center gap-2 transition-all hover:scale-105"
                                                >
                                                    <PenTool size={14} />
                                                    <span>Auto-Response</span>
                                                </button>
                                                <button
                                                    className="px-4 py-2 bg-white/5 text-gray-300 rounded-lg hover:bg-white/10 text-sm transition-all"
                                                    onClick={() => {
                                                        setComposeTo(email.from);
                                                        setComposeSubject(`Re: ${email.subject}`);
                                                        setActiveTab('compose');
                                                    }}
                                                >
                                                    Reply
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                    {emails.length === 0 && !loading && (
                                        <div className="text-center py-20 text-gray-500">
                                            <Inbox size={48} className="mx-auto mb-4 opacity-50" />
                                            <p>No transmissions found.</p>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'compose' && (
                            <motion.div
                                key="compose"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="h-full"
                            >
                                <form onSubmit={sendEmail} className="flex flex-col h-full gap-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-xs uppercase text-gray-500 tracking-wider mb-1 block">Recipient</label>
                                            <input type="email" required className="glass-input w-full p-3 rounded-xl" value={composeTo} onChange={e => setComposeTo(e.target.value)} placeholder="target@sector.com" />
                                        </div>
                                        <div>
                                            <label className="text-xs uppercase text-gray-500 tracking-wider mb-1 block">Subject Line</label>
                                            <input type="text" required className="glass-input w-full p-3 rounded-xl" value={composeSubject} onChange={e => setComposeSubject(e.target.value)} placeholder="Operation details..." />
                                        </div>
                                    </div>

                                    <div className="flex-1">
                                        <label className="text-xs uppercase text-gray-500 tracking-wider mb-1 block">Encryption Header (Body)</label>
                                        <textarea required className="glass-input w-full h-full p-4 rounded-xl resize-none font-mono text-sm" value={composeBody} onChange={e => setComposeBody(e.target.value)} placeholder="Enter classified message..."></textarea>
                                    </div>

                                    <div className="flex justify-between items-center pt-2">
                                        {sendResult && (
                                            <span className={`${sendResult.success ? 'text-green-400' : 'text-red-400'} text-sm flex items-center gap-2`}>
                                                <div className={`w-2 h-2 rounded-full ${sendResult.success ? 'bg-green-400' : 'bg-red-400'}`} />
                                                {sendResult.message || sendResult.error}
                                            </span>
                                        )}
                                        <button type="submit" disabled={loading} className="btn-primary px-8 py-3 rounded-xl flex items-center gap-2 ml-auto shadow-lg shadow-purple-900/20">
                                            {loading ? 'Transmitting...' : <><Send size={18} /> Send Grid</>}
                                        </button>
                                    </div>
                                </form>
                            </motion.div>
                        )}

                        {activeTab === 'analysis' && (
                            <motion.div
                                key="analysis"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="h-full relative overflow-hidden"
                            >
                                <p className="mb-4 text-gray-400 text-sm">Paste raw email data for structural decomposition and intent extraction.</p>
                                <div className="relative group">
                                    <textarea
                                        rows="8"
                                        placeholder="Input raw data stream..."
                                        className="glass-input w-full p-4 rounded-xl font-mono text-sm mb-4 border-dashed border-2 border-gray-700 focus:border-green-500 transition-colors"
                                        value={emailContent}
                                        onChange={e => setEmailContent(e.target.value)}
                                    ></textarea>
                                    {isScanning && <div className="scanning-line top-0" />}
                                </div>

                                <button className="btn-primary bg-green-600 hover:bg-green-700 border-none w-full py-3 rounded-xl flex justify-center items-center gap-2" onClick={processEmail} disabled={loading || !emailContent}>
                                    <Shield size={18} /> {loading ? 'Scanning...' : 'Initiate Deep Scan'}
                                </button>

                                <AnimatePresence>
                                    {analysis && !isScanning && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            className="mt-6 p-1 rounded-xl bg-gradient-to-r from-green-500/20 to-blue-500/20"
                                        >
                                            <div className="bg-black/80 p-4 rounded-lg backdrop-blur-md">
                                                <h3 className="text-green-400 text-xs uppercase tracking-widest mb-3 border-b border-white/10 pb-2">Analysis Result</h3>
                                                <pre className="text-xs text-green-300 overflow-auto max-h-[200px] custom-scrollbar">
                                                    {JSON.stringify(analysis, null, 2)}
                                                </pre>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </BentoBox>
            </div>
        </div>
    );
};

export default EmailAssistant;
