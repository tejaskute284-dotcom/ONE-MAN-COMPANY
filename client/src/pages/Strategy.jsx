import React, { useState } from 'react';
import axios from 'axios';

const Strategy = () => {
    const [goal, setGoal] = useState('');
    const [result, setResult] = useState(null); // Changed to null to hold object or string
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const generate = async () => {
        setLoading(true);
        setError(null);
        setResult(null);
        try {
            const res = await axios.post('/api/ai/strategy', { goal });
            let adviceData = res.data.advice;

            // Attempt to parse JSON if it's a string
            if (typeof adviceData === 'string') {
                try {
                    // Robust extraction: Find the first '[' and last ']'
                    const start = adviceData.indexOf('[');
                    const end = adviceData.lastIndexOf(']');

                    if (start !== -1 && end !== -1 && end > start) {
                        const jsonStr = adviceData.substring(start, end + 1);
                        adviceData = JSON.parse(jsonStr);
                    } else {
                        // Attempt fallback cleanup if pattern matching fails
                        const cleanJson = adviceData.replace(/```json/g, '').replace(/```/g, '').trim();
                        adviceData = JSON.parse(cleanJson);
                    }
                } catch (e) {
                    console.warn("Could not parse Strategy JSON, falling back to text", e);
                }
            }
            setResult(adviceData);
        } catch (e) {
            setError('Error generating strategy. Please try again.');
            console.error(e);
        }
        setLoading(false);
    };

    return (
        <div style={{ paddingBottom: '50px' }}>
            <h1>Strategy Advisor</h1>
            <div className="glass-panel" style={{ padding: '20px', maxWidth: '600px', marginBottom: '30px' }}>
                <textarea
                    rows="4"
                    placeholder="What is your business goal? (e.g. 'Launch a SaaS product in 30 days')"
                    value={goal}
                    onChange={e => setGoal(e.target.value)}
                    style={{ width: '100%', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid #334155', padding: '10px', borderRadius: '8px', marginBottom: '10px' }}
                ></textarea>
                <button className="btn-primary" onClick={generate} disabled={loading}>{loading ? 'Generating Plan...' : 'Generate Roadmap'}</button>
            </div>

            {error && <div className="text-red-400 mb-4">{error}</div>}

            {result && (
                <div style={{ position: 'relative', paddingLeft: '20px' }}>
                    {Array.isArray(result) ? (
                        <div className="flowchart-container" style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative' }}>
                            {/* Vertical Line */}
                            <div style={{ position: 'absolute', left: '24px', top: '0', bottom: '0', width: '2px', background: 'linear-gradient(to bottom, #00f3ff, #9d00ff)', zIndex: 0 }}></div>

                            {result.map((step, index) => (
                                <div key={index} className="glass-panel" style={{
                                    position: 'relative',
                                    marginLeft: '50px',
                                    padding: '20px',
                                    borderLeft: '4px solid #00f3ff',
                                    zIndex: 1
                                }}>
                                    {/* Circle Connector */}
                                    <div style={{
                                        position: 'absolute',
                                        left: '-59px',
                                        top: '50%',
                                        marginTop: '-10px',
                                        width: '20px',
                                        height: '20px',
                                        background: '#0f172a',
                                        border: '2px solid #00f3ff',
                                        borderRadius: '50%',
                                        boxShadow: '0 0 10px #00f3ff'
                                    }}></div>

                                    <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' }}>Step {step.step}</div>
                                    <h3 style={{ margin: '5px 0', color: '#fff' }}>{step.title}</h3>
                                    <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>{step.description}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        // Fallback for text response
                        <div className="glass-panel" style={{ padding: '20px', whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
                            <h3>Strategic Advice</h3>
                            {typeof result === 'string' ? result : JSON.stringify(result)}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
export default Strategy;
