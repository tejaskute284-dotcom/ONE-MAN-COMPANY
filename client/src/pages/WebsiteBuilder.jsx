import React, { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Maximize2, Minimize2 } from 'lucide-react';

const WebsiteBuilder = () => {
    const [prompt, setPrompt] = useState('A portfolio for a freelance photographer.');
    const [theme, setTheme] = useState('modern');
    const [features, setFeatures] = useState({
        hero: true,
        about: true,
        services: true,
        contact: true,
        testimonials: false,
        gallery: false
    });
    const [html, setHtml] = useState('');
    const [loading, setLoading] = useState(false);
    const [isPreviewExpanded, setIsPreviewExpanded] = useState(false);

    const toggleFeature = (key) => {
        setFeatures(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const generateWebsite = async () => {
        setLoading(true);
        try {
            // Send rich prompt data to backend
            const res = await axios.post('/api/ai/website', {
                prompt,
                theme,
                features
            });
            setHtml(res.data.html);
        } catch (error) {
            console.error("Website generation failed:", error);
            alert("Failed to generate website. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-full flex flex-col gap-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between"
            >
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500">
                    AI Website Builder
                </h1>
                <div className="text-sm text-gray-400">Generates single-page HTML/Tailwind sites</div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full min-h-0">
                {/* Controls Area */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className={`${isPreviewExpanded ? 'hidden' : 'col-span-1'} glass-panel p-6 flex flex-col gap-6 overflow-y-auto custom-scrollbar`}
                >
                    {/* Prompt Section */}
                    <div>
                        <h2 className="text-lg font-semibold mb-2 text-neon-blue">1. Describe Your Site</h2>
                        <textarea
                            className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-4 text-white h-32 focus:ring-2 focus:ring-pink-500/50 outline-none resize-none transition-all"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="e.g. A landing page for a new AI startup..."
                        />
                    </div>

                    {/* Theme Section */}
                    <div>
                        <h2 className="text-lg font-semibold mb-2 text-neon-purple">2. Choose Style</h2>
                        <div className="grid grid-cols-2 gap-2">
                            {['Modern', 'Cyberpunk', 'Minimalist', 'Corporate', 'Retro', 'Nature'].map((t) => (
                                <button
                                    key={t}
                                    onClick={() => setTheme(t.toLowerCase())}
                                    className={`px-3 py-2 rounded-lg text-sm border transition-all ${theme === t.toLowerCase()
                                        ? 'bg-neon-purple/20 border-neon-purple text-white shadow-[0_0_10px_rgba(168,85,247,0.3)]'
                                        : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                                        }`}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Features Section */}
                    <div>
                        <h2 className="text-lg font-semibold mb-2 text-green-400">3. Include Sections</h2>
                        <div className="grid grid-cols-2 gap-2">
                            {Object.keys(features).map((key) => (
                                <label key={key} className="flex items-center gap-2 cursor-pointer group">
                                    <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${features[key]
                                        ? 'bg-green-500 border-green-500'
                                        : 'bg-transparent border-gray-600 group-hover:border-gray-500'
                                        }`}>
                                        {features[key] && <span className="text-black text-xs font-bold">✓</span>}
                                    </div>
                                    <input
                                        type="checkbox"
                                        checked={features[key]}
                                        onChange={() => toggleFeature(key)}
                                        className="hidden"
                                    />
                                    <span className={`text-sm capitalize transition-colors ${features[key] ? 'text-white' : 'text-gray-500'}`}>
                                        {key}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={generateWebsite}
                        disabled={loading}
                        className="btn-primary w-full py-4 mt-auto flex items-center justify-center gap-2 group text-lg font-bold tracking-wide shadow-lg hover:shadow-neon-purple/50 transition-all"
                    >
                        {loading ? (
                            <>
                                <span className="animate-spin text-xl">⚡</span> Generating...
                            </>
                        ) : (
                            <>
                                <span className="text-xl">🚀</span> Build Website
                            </>
                        )}
                    </button>

                    {/* Unique Feature: Download Code */}
                    {html && (
                        <div className="flex gap-2">
                            <button
                                onClick={() => {
                                    const blob = new Blob([html], { type: 'text/html' });
                                    const url = URL.createObjectURL(blob);
                                    const a = document.createElement('a');
                                    a.href = url;
                                    a.download = 'website.html';
                                    a.click();
                                }}
                                className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-gray-300 rounded-lg text-sm transition-colors border border-white/10"
                            >
                                📥 Download HTML
                            </button>
                        </div>
                    )}

                </motion.div>

                {/* Preview Area */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{
                        opacity: 1,
                        x: 0,
                        position: isPreviewExpanded ? "fixed" : "relative",
                        top: isPreviewExpanded ? 0 : "auto",
                        left: isPreviewExpanded ? 0 : "auto",
                        right: isPreviewExpanded ? 0 : "auto",
                        bottom: isPreviewExpanded ? 0 : "auto",
                        zIndex: isPreviewExpanded ? 50 : "auto"
                    }}
                    transition={{ duration: 0.3 }}
                    className={`${isPreviewExpanded ? 'w-screen h-screen rounded-none bg-slate-900/95' : 'col-span-1 lg:col-span-2 rounded-2xl bg-black/40'} glass-panel p-1 flex flex-col backdrop-blur-md border-white/5`}
                >
                    <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-black/20">
                        <div className="flex gap-1.5">
                            <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                        </div>
                        <div className="hidden sm:block text-xs text-gray-500 font-mono bg-black/40 px-3 py-1 rounded-full border border-white/5">
                            {isPreviewExpanded ? 'Fullscreen Preview' : 'preview.oneman.co'}
                        </div>

                        {/* Toggle Button */}
                        <button
                            onClick={() => setIsPreviewExpanded(!isPreviewExpanded)}
                            className="p-1.5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                            title={isPreviewExpanded ? "Exit Fullscreen" : "Enter Fullscreen"}
                        >
                            {isPreviewExpanded ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
                        </button>
                    </div>

                    <div className="flex-1 bg-white relative">
                        {html ? (
                            <iframe
                                title="Website Preview"
                                srcDoc={html}
                                className="w-full h-full border-none"
                                sandbox="allow-scripts"
                            />
                        ) : (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 gap-6 bg-slate-900">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-neon-purple/20 blur-xl rounded-full"></div>
                                    <div className="relative p-6 rounded-2xl bg-slate-800 border border-white/10">
                                        <span className="text-5xl grayscale opacity-50">💻</span>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <p className="text-lg font-medium text-gray-300">Ready to Build</p>
                                    <p className="text-sm text-gray-500 mt-1">Configure your settings and click Build</p>
                                </div>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </div >
    );
};

export default WebsiteBuilder;
