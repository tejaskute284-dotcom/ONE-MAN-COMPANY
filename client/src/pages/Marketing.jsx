import React, { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const Marketing = () => {
    const [topic, setTopic] = useState('');
    const [result, setResult] = useState('');
    const [loading, setLoading] = useState(false);

    const generate = async () => {
        setLoading(true);
        try {
            const res = await axios.post('/api/ai/marketing', { topic });
            setResult(res.data.strategy);
        } catch (e) { setResult('Error generating strategy'); }
        setLoading(false);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* Hero Section */}
            <div className="relative w-full h-64 rounded-3xl overflow-hidden mb-8 group glass-panel border-none">
                <div className="absolute inset-0 bg-gradient-to-r from-[#030014] via-[#0f172a] to-[#1e1b4b] z-10"></div>

                {/* Abstract Shapes */}
                <div className="absolute top-[-50%] left-[-20%] w-[500px] h-[500px] bg-neon-pink/10 blur-[100px] rounded-full mix-blend-screen pointer-events-none"></div>

                <div className="absolute inset-0 z-20 flex flex-col justify-center p-10">
                    <h1 className="text-4xl md:text-5xl font-bold mb-2 text-white">Marketing <span className="text-neon-pink">Intelligence</span></h1>
                    <p className="text-gray-300 max-w-lg text-lg">Generate viral strategies with AI-driven insights.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Input Panel */}
                <div className="glass-panel p-6 h-fit">
                    <h3 className="text-xl mb-4 text-neon-blue">Campaign Parameters</h3>
                    <textarea
                        rows="6"
                        className="w-full bg-black/30 border border-white/10 rounded-xl p-4 text-white focus:border-neon-pink focus:ring-1 focus:ring-neon-pink transition-all resize-none"
                        placeholder="Describe your product, target audience, and campaign goals..."
                        value={topic}
                        onChange={e => setTopic(e.target.value)}
                    ></textarea>
                    <button
                        className="w-full btn-primary mt-4 flex items-center justify-center gap-2"
                        onClick={generate}
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
                                Generating Strategy...
                            </>
                        ) : (
                            'Generate Strategy'
                        )}
                    </button>
                </div>

                {/* Result Panel */}
                {result && (
                    <div className="glass-panel p-6">
                        <h3 className="text-xl mb-4 text-neon-purple">Strategic Analysis</h3>
                        <div className="prose prose-invert max-w-none text-gray-300 font-light whitespace-pre-wrap">
                            {result}
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
};
export default Marketing;
