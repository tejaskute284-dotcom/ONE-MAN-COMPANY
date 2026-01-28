import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PenTool, Image as ImageIcon, Download, Zap, Cpu, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import BentoBox from '../components/BentoBox.jsx';

const ContentStudio = () => {
    const [activeTab, setActiveTab] = useState('text');
    const [loading, setLoading] = useState(false);

    // Text State
    const [topic, setTopic] = useState('');
    const [contentType, setContentType] = useState('blog');
    const [generatedContent, setGeneratedContent] = useState('');
    const [displayedContent, setDisplayedContent] = useState(''); // For typing effect

    // Image State
    const [imagePrompt, setImagePrompt] = useState('');
    const [generatedImage, setGeneratedImage] = useState('');

    const generateText = async () => {
        setLoading(true);
        setDisplayedContent('');
        setGeneratedContent('');
        try {
            const res = await axios.post('/api/ai/content', { type: contentType, topic });
            const content = res.data.content;
            setGeneratedContent(content);
            // Typing effect triggered by useEffect
        } catch (e) {
            console.error(e);
            setGeneratedContent("Error generating content.");
        }
        setLoading(false);
    };

    const generateImage = async () => {
        setLoading(true);
        setGeneratedImage('');
        try {
            const res = await axios.post('/api/ai/content', { type: 'image', topic: imagePrompt });
            setGeneratedImage(res.data.content);
        } catch (e) {
            console.error(e);
        }
        setLoading(false);
    };

    // Typing Effect Logic
    useEffect(() => {
        if (generatedContent) {
            let i = 0;
            const interval = setInterval(() => {
                setDisplayedContent(generatedContent.substring(0, i));
                i++;
                if (i > generatedContent.length) clearInterval(interval);
            }, 10); // Speed of typing
            return () => clearInterval(interval);
        }
    }, [generatedContent]);

    const [library, setLibrary] = useState([]);

    useEffect(() => {
        if (activeTab === 'library') {
            axios.get('/api/content').then(res => setLibrary(res.data)).catch(e => console.error(e));
        }
    }, [activeTab]);

    const saveToLibrary = async () => {
        if (!generatedContent) return;
        try {
            await axios.post('/api/content', {
                title: topic || 'Untitled Generation',
                type: contentType,
                body: generatedContent,
                tags: [contentType, 'ai-generated']
            });
            alert('Saved to Library!');
        } catch (e) {
            console.error(e);
            alert('Failed to save.');
        }
    };

    return (
        <div className="max-w-7xl mx-auto p-4">
            <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-4xl font-bold mb-8 flex items-center gap-3"
            >
                <div className="p-2 bg-purple-500/20 rounded-lg border border-purple-500/50">
                    <Cpu className="text-neon-purple" size={32} />
                </div>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-400">
                    Neural Studio // Create
                </span>
            </motion.h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[600px]">
                {/* Control Panel */}
                <BentoBox className="lg:col-span-4" title="Configuration">
                    <div className="flex gap-4 mb-8 bg-black/20 p-2 rounded-xl">
                        <button
                            onClick={() => setActiveTab('text')}
                            className={`flex-1 px-4 py-3 rounded-lg flex items-center justify-center gap-2 transition-all ${activeTab === 'text' ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40' : 'hover:bg-white/5 text-gray-400'}`}
                        >
                            <PenTool size={18} /> Writer
                        </button>
                        <button
                            onClick={() => setActiveTab('image')}
                            className={`flex-1 px-4 py-3 rounded-lg flex items-center justify-center gap-2 transition-all ${activeTab === 'image' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'hover:bg-white/5 text-gray-400'}`}
                        >
                            <ImageIcon size={18} /> Artist
                        </button>
                        <button
                            onClick={() => setActiveTab('library')}
                            className={`flex-1 px-4 py-3 rounded-lg flex items-center justify-center gap-2 transition-all ${activeTab === 'library' ? 'bg-green-600 text-white shadow-lg shadow-green-900/40' : 'hover:bg-white/5 text-gray-400'}`}
                        >
                            <Download size={18} /> Lib
                        </button>
                    </div>

                    <AnimatePresence mode="wait">
                        {activeTab === 'text' && (
                            <motion.div
                                key="text-controls"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="space-y-6"
                            >
                                <div>
                                    <label className="text-xs uppercase text-gray-500 tracking-wider mb-2 block">Content Type</label>
                                    <select className="glass-input w-full" value={contentType} onChange={e => setContentType(e.target.value)}>
                                        <option value="blog">📝 Blog Post</option>
                                        <option value="social">🐦 Social Media</option>
                                        <option value="email">📧 Email Draft</option>
                                        <option value="story">📖 Creative Story</option>
                                        <option value="pitch_deck">📊 Pitch Deck Slide</option>
                                        <option value="press_release">📰 Press Release</option>
                                        <option value="job_description">💼 Job Description</option>
                                        <option value="cold_email">🥶 Cold Email Template</option>
                                        <option value="business_plan">📋 Business Plan Section</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-xs uppercase text-gray-500 tracking-wider mb-2 block">Topic / Prompt</label>
                                    <textarea
                                        className="glass-input w-full h-32 resize-none"
                                        placeholder="What should the AI write about?"
                                        value={topic}
                                        onChange={e => setTopic(e.target.value)}
                                    />
                                </div>
                                <button className="btn-primary w-full flex justify-center items-center gap-2" onClick={generateText} disabled={loading}>
                                    {loading ? <Sparkles className="animate-spin" /> : <Zap />}
                                    {loading ? 'Processing...' : 'Generate Text'}
                                </button>
                            </motion.div>
                        )}

                        {activeTab === 'image' && (
                            <motion.div
                                key="image-controls"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="space-y-6"
                            >
                                <div>
                                    <label className="text-xs uppercase text-gray-500 tracking-wider mb-2 block">Visual Prompt</label>
                                    <textarea
                                        className="glass-input w-full h-40 resize-none border-blue-500/30 focus:border-blue-500"
                                        placeholder="Describe the image in detail..."
                                        value={imagePrompt}
                                        onChange={e => setImagePrompt(e.target.value)}
                                    />
                                </div>
                                <button className="btn-primary w-full bg-gradient-to-r from-blue-600 to-cyan-500 flex justify-center items-center gap-2" onClick={generateImage} disabled={loading}>
                                    {loading ? <Sparkles className="animate-spin" /> : <ImageIcon />}
                                    {loading ? 'Rendering...' : 'Generate Art'}
                                </button>
                            </motion.div>
                        )}

                        {activeTab === 'library' && (
                            <div className="text-gray-400 text-sm text-center italic">
                                Select an item from the Output Monitor to load or delete.
                            </div>
                        )}
                    </AnimatePresence>
                </BentoBox>

                {/* Output Panel */}
                <BentoBox className="lg:col-span-8 bg-black/40" title={activeTab === 'library' ? "Saved Content Library" : "Output Monitor"}>
                    <div className="h-full flex flex-col items-center justify-center p-4 min-h-[400px]">
                        {/* Text Output */}
                        {activeTab === 'text' && (
                            <div className="w-full h-full relative">
                                {!displayedContent && !loading && (
                                    <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-600">
                                        <PenTool size={48} className="mb-4 opacity-50" />
                                        <p>Waiting for input...</p>
                                    </div>
                                )}
                                {loading && (
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <div className="flex gap-2">
                                            <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="w-3 h-3 bg-purple-500 rounded-full" />
                                            <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-3 h-3 bg-blue-500 rounded-full" />
                                            <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-3 h-3 bg-green-500 rounded-full" />
                                        </div>
                                        <p className="mt-4 text-purple-400 font-mono text-xs uppercase tracking-widest">Generating Tokens...</p>
                                    </div>
                                )}
                                {displayedContent && (
                                    <div className="w-full h-full flex flex-col">
                                        <div className="flex justify-end mb-2">
                                            <button onClick={saveToLibrary} className="bg-white/10 hover:bg-white/20 text-white px-3 py-1 rounded text-xs flex items-center gap-1">
                                                <Download size={14} /> Save to Library
                                            </button>
                                        </div>
                                        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 bg-white/5 rounded-xl border border-white/5 font-mono text-gray-300 leading-relaxed shadow-inner">
                                            <span className="typing-cursor">{displayedContent}</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Image Output */}
                        {activeTab === 'image' && (
                            <div className="w-full h-full relative flex items-center justify-center">
                                {!generatedImage && !loading && (
                                    <div className="flex flex-col items-center justify-center text-gray-600">
                                        <ImageIcon size={48} className="mb-4 opacity-50" />
                                        <p>No visual data rendered.</p>
                                    </div>
                                )}
                                {loading && (
                                    <div className="text-center">
                                        <div className="scanning-container w-64 h-64 border border-blue-500/30 rounded-lg bg-blue-500/5 mb-4 relative">
                                            <div className="scanning-line" />
                                        </div>
                                        <p className="text-blue-400 font-mono text-xs uppercase tracking-widest">Diffusing Pixels...</p>
                                    </div>
                                )}
                                {generatedImage && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="relative group holo-frame p-2 rounded-lg max-h-full"
                                    >
                                        <img src={generatedImage} alt="Generated" className="max-h-[500px] object-contain rounded" />
                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded">
                                            <a href={generatedImage} download="neural_art.jpg" target="_blank" rel="noreferrer" className="btn-primary flex items-center gap-2">
                                                <Download size={20} /> Download HD
                                            </a>
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        )}

                        {/* Library Output */}
                        {activeTab === 'library' && (
                            <div className="w-full h-full overflow-y-auto custom-scrollbar p-4">
                                {library.length === 0 ? (
                                    <div className="text-center text-gray-500">Library is empty. Save some content!</div>
                                ) : (
                                    <div className="grid grid-cols-1 gap-4">
                                        {library.map(item => (
                                            <div key={item._id} className="p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors">
                                                <div className="flex justify-between items-start mb-2">
                                                    <h3 className="font-bold text-white">{item.title}</h3>
                                                    <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded">{item.type}</span>
                                                </div>
                                                <div className="text-sm text-gray-400 line-clamp-3 font-mono">{item.body.substring(0, 150)}...</div>
                                                <div className="mt-3 flex justify-between items-center">
                                                    <span className="text-xs text-gray-600">{new Date(item.createdAt).toLocaleDateString()}</span>
                                                    <button className="text-red-400 hover:text-red-300 text-xs">Delete</button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </BentoBox>
            </div>
        </div>
    );
};

export default ContentStudio;
