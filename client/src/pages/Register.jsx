import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Register = () => {
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const res = await register(username, email, password);
        if (res.success) {
            navigate('/');
        } else {
            setError(res.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden p-4">
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-neon-purple/20 blur-[120px] rounded-full mix-blend-screen pointer-events-none animate-pulse"></div>
            <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-neon-blue/20 blur-[120px] rounded-full mix-blend-screen pointer-events-none animate-pulse" style={{ animationDelay: '1.5s' }}></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md relative z-10"
            >
                <div className="glass-panel p-8 md:p-10 border border-white/10 shadow-2xl relative overflow-hidden group">
                    {/* Decorative top line */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-green to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>

                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold tracking-tighter mb-2 text-white">
                            Join <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">OneManCo</span>
                        </h1>
                        <p className="text-gray-400 text-sm tracking-widest uppercase">Begin Your Legacy</p>
                    </div>

                    {error && (
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="p-4 mb-6 bg-red-500/10 border border-red-500/50 rounded-lg text-red-200 text-sm flex items-center gap-3"
                        >
                            <span className="text-xl">⚠️</span> {error}
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-xs font-medium text-gray-400 uppercase tracking-wider ml-1">Username Alias</label>
                            <div className="relative group/input">
                                <input
                                    type="text"
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-green/50 focus:bg-black/40 transition-all duration-300"
                                    placeholder="Operative Name"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                />
                                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-neon-green/20 to-blue-500/20 opacity-0 group-hover/input:opacity-100 pointer-events-none transition-opacity duration-300 -z-10 blur-md"></div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-medium text-gray-400 uppercase tracking-wider ml-1">Email Coordinates</label>
                            <div className="relative group/input">
                                <input
                                    type="email"
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue/50 focus:bg-black/40 transition-all duration-300"
                                    placeholder="agent@onemanco.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-neon-blue/20 to-purple-500/20 opacity-0 group-hover/input:opacity-100 pointer-events-none transition-opacity duration-300 -z-10 blur-md"></div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-medium text-gray-400 uppercase tracking-wider ml-1">Security Key</label>
                            <div className="relative group/input">
                                <input
                                    type="password"
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-purple/50 focus:bg-black/40 transition-all duration-300"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-neon-purple/20 to-pink-500/20 opacity-0 group-hover/input:opacity-100 pointer-events-none transition-opacity duration-300 -z-10 blur-md"></div>
                            </div>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            className="w-full mt-6 btn-primary py-4 rounded-xl text-white font-bold tracking-wide shadow-lg shadow-purple-500/20 relative overflow-hidden group/btn"
                        >
                            <span className="relative z-10">INITIATE PROFILE</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-neon-green via-neon-blue to-neon-purple opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                        </motion.button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-gray-500 text-sm">
                            Already Operative? <Link to="/login" className="text-neon-purple hover:text-white transition-colors font-medium ml-1">Login Protocol</Link>
                        </p>
                    </div>
                </div>

                {/* Tech decoration */}
                <div className="flex justify-between px-4 mt-6 text-[10px] text-gray-600 font-mono tracking-widest opacity-50">
                    <span>REG.SYS.ACT</span>
                    <span>ENCRYPTED</span>
                </div>
            </motion.div>
        </div>
    );
};

export default Register;
