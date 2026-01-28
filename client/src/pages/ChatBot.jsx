import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Send, Bot, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ChatBot = () => {
    const [messages, setMessages] = useState([{ role: 'ai', content: 'Hello! I am your AI Business Assistant. How can I help you today?' }]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const sendMessage = async () => {
        if (!input.trim()) return;
        const userMsg = { role: 'user', content: input };
        setMessages([...messages, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const res = await axios.post('/api/ai/chat', { message: input });
            setMessages(prev => [...prev, { role: 'ai', content: res.data.response }]);
        } catch (err) {
            setMessages(prev => [...prev, { role: 'ai', content: 'Error: Could not connect to AI.' }]);
        }
        setLoading(false);
    };

    return (
        <div className="flex flex-col h-full max-h-[calc(100vh-64px)]">
            {/* Hero Banner (Compact) */}
            <div className="relative w-full h-32 rounded-2xl overflow-hidden mb-6 group glass-panel border-none shrink-0">
                <div className="absolute inset-0 bg-gradient-to-r from-[#030014] via-[#0f172a] to-[#1e1b4b] z-10"></div>

                {/* Abstract Gradient Blob */}
                <div className="absolute right-0 top-0 w-64 h-64 bg-neon-purple/10 blur-[80px] rounded-full mix-blend-screen pointer-events-none"></div>

                <div className="absolute inset-0 z-20 flex items-center px-8">
                    <h1 className="text-3xl font-bold text-white flex items-center gap-4">
                        <Bot className="text-neon-blue" size={32} />
                        AI Neural <span className="text-neon-purple">Net</span>
                    </h1>
                </div>
            </div>

            <div className="glass-panel flex-1 flex flex-col p-6 overflow-hidden relative">
                <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar">
                    <AnimatePresence>
                        {messages.map((m, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex gap-4 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                {m.role === 'ai' && (
                                    <div className="w-8 h-8 rounded-full bg-neon-purple/20 flex items-center justify-center border border-neon-purple/50 shrink-0">
                                        <Bot size={16} className="text-neon-purple" />
                                    </div>
                                )}

                                <div className={`max-w-[75%] p-4 rounded-2xl backdrop-blur-sm ${m.role === 'user'
                                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-tr-none'
                                    : 'bg-white/5 border border-white/10 text-gray-200 rounded-tl-none'
                                    }`}>
                                    <p className="leading-relaxed whitespace-pre-wrap break-words">{m.content}</p>
                                </div>

                                {m.role === 'user' && (
                                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/50 shrink-0">
                                        <User size={16} className="text-blue-400" />
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {loading && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-neon-purple/20 flex items-center justify-center border border-neon-purple/50">
                                <Bot size={16} className="text-neon-purple" />
                            </div>
                            <div className="bg-white/5 border border-white/10 px-4 py-3 rounded-2xl rounded-tl-none flex gap-2 items-center">
                                <span className="w-2 h-2 bg-neon-purple rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-neon-purple rounded-full animate-bounce delay-100"></span>
                                <span className="w-2 h-2 bg-neon-purple rounded-full animate-bounce delay-200"></span>
                            </div>
                        </motion.div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="mt-4 pt-4 border-t border-white/10 flex gap-4">
                    <input
                        className="flex-1 bg-black/30 border border-white/10 rounded-xl px-4 py-3 focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all"
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && sendMessage()}
                        placeholder="Initialize query..."
                    />
                    <button
                        onClick={sendMessage}
                        className="btn-primary w-12 h-12 flex items-center justify-center rounded-xl hover:scale-105 active:scale-95 transition-all"
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};
export default ChatBot;
