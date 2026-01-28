import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar, PieChart, Pie, Cell, Legend, ReferenceLine } from 'recharts';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import BentoBox from '../components/BentoBox.jsx';
import { AuthContext } from '../context/AuthContext';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const Dashboard = () => {
    const [data, setData] = useState(null);
    const { user } = useContext(AuthContext);

    const [error, setError] = useState(null);

    const fetchData = () => {
        setError(null);
        axios.get('/api/analytics/dashboard')
            .then(res => setData(res.data))
            .catch(err => {
                console.error(err);
                setError('Failed to load dashboard data. Ensure server is running.');
            });
    };

    useEffect(() => {
        fetchData();
    }, []);

    if (error) {
        return (
            <div className="flex h-full items-center justify-center flex-col gap-4">
                <div className="text-red-500 text-xl font-mono">{error}</div>
                <button
                    onClick={fetchData}
                    className="px-4 py-2 bg-red-500/20 text-red-500 border border-red-500 rounded hover:bg-red-500/30 transition-colors"
                >
                    Retry Connection
                </button>
            </div>
        );
    }

    if (!data) return (
        <div className="flex h-full items-center justify-center">
            <div className="p-10 text-center text-neon-blue animate-pulse text-xl font-mono tracking-widest uppercase">
                Initializing OneManCo Systems...
            </div>
        </div>
    );

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            <div className="mb-8 p-4">
                <motion.h1
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="text-4xl md:text-5xl font-bold mb-2 tracking-tight flex items-center gap-3"
                >
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
                        Welcome Back, {user?.username || 'Founder'}
                    </span>
                    <span className="text-sm bg-white/10 px-3 py-1 rounded-full text-gray-400 border border-white/5 font-normal tracking-wide">
                        LVL {user?.level || 1}
                    </span>
                </motion.h1>
                <p className="text-gray-400 text-lg flex items-center gap-2">
                    Empire Status: <span className="text-neon-green font-medium glow-text">Optimal</span>
                    <span className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></span>
                </p>
            </div>

            <div className="bento-grid">
                {/* Metrics Row */}
                <BentoBox className="col-span-1" delay={0.1} title="Total Clients">
                    <div className="flex-1 flex flex-col justify-end">
                        <div className="flex items-end justify-between">
                            <h2 className="text-5xl font-bold text-white drop-shadow-lg mb-1">{data.metrics.totalClients}</h2>
                            <div className="text-neon-green text-sm font-bold mb-2">▲ 12%</div>
                        </div>
                        <p className="text-sm text-gray-500">Active partnerships</p>
                    </div>
                </BentoBox>

                <BentoBox className="col-span-1" delay={0.2} title="Active Tasks">
                    <div className="flex-1 flex flex-col justify-end">
                        <div className="flex items-end justify-between">
                            <h2 className="text-5xl font-bold text-neon-purple drop-shadow-lg mb-1">{data.metrics.activeTasks}</h2>
                            <div className="text-neon-purple text-sm font-bold mb-2">● Busy</div>
                        </div>
                        <p className="text-sm text-gray-500">In progress pipeline</p>
                    </div>
                </BentoBox>

                <BentoBox className="col-span-2" delay={0.3} title="Total Revenue">
                    <div className="flex items-center justify-between h-full">
                        <div>
                            <h2 className="text-6xl font-bold text-neon-green drop-shadow-lg tracking-tight">${data.metrics.totalIncome}</h2>
                            <p className="text-sm text-gray-500 mt-2 flex items-center gap-2">
                                <span className="bg-green-500/20 text-green-400 px-2 py-0.5 rounded text-xs border border-green-500/30">+12% vs last month</span>
                            </p>
                        </div>
                        <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-green-500/20 to-blue-500/20 border border-green-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(0,255,157,0.1)]">
                            <span className="text-3xl filter drop-shadow">💰</span>
                        </div>
                    </div>
                </BentoBox>

                {/* Main Chart Section - Area Chart for "Cool" look */}
                <BentoBox className="col-span-3 row-span-2 min-h-[400px]" delay={0.4} title="Revenue Flow">
                    <div className="h-full w-full pt-4 relative">
                        {/* Background Glow Effect */}
                        <div className="absolute inset-0 bg-gradient-to-t from-neon-blue/5 to-transparent pointer-events-none" />

                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data.charts.revenueTrend && data.charts.revenueTrend.length > 0 ? data.charts.revenueTrend : [{ month: 'No Data', amount: 0 }]}>
                                <defs>
                                    <linearGradient id="colorNeon" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.4} />
                                        <stop offset="95%" stopColor="#9d00ff" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorNeonStroke" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stopColor="#00f3ff" />
                                        <stop offset="50%" stopColor="#9d00ff" />
                                        <stop offset="100%" stopColor="#00f3ff" />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                                <XAxis
                                    dataKey="month"
                                    stroke="#cbd5e1"
                                    tickLine={false}
                                    axisLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                                    dy={10}
                                />
                                <YAxis
                                    stroke="#cbd5e1"
                                    tickLine={false}
                                    axisLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                                    width={40}
                                />
                                <Tooltip
                                    contentStyle={{
                                        background: 'rgba(15, 23, 42, 0.7)',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(0, 243, 255, 0.2)',
                                        borderRadius: '16px',
                                        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.5)',
                                        color: '#fff',
                                        padding: '12px'
                                    }}
                                    itemStyle={{ color: '#00f3ff', fontWeight: 'bold' }}
                                    labelStyle={{ color: '#94a3b8', marginBottom: '8px' }}
                                    cursor={{ stroke: 'rgba(0, 243, 255, 0.3)', strokeWidth: 2, strokeDasharray: '5 5' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="amount"
                                    stroke="url(#colorNeonStroke)"
                                    strokeWidth={4}
                                    fillOpacity={1}
                                    fill="url(#colorNeon)"
                                    animationDuration={2000}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </BentoBox>

                {/* Progress Card - Vertical */}
                <BentoBox className="col-span-1 row-span-2" delay={0.5} title="Goal Progress">
                    <div className="flex flex-col items-center justify-center h-full gap-6">
                        <div className="relative h-48 w-16 bg-slate-800/50 rounded-full overflow-hidden border border-white/5">
                            <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: `${data.metrics.companyProgress}%` }}
                                transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
                                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-neon-purple to-neon-blue w-full shadow-[0_0_20px_rgba(0,243,255,0.5)]"
                            />
                        </div>
                        <div>
                            <h3 className="text-3xl font-bold text-white text-center">{data.metrics.companyProgress}%</h3>
                            <p className="text-center text-xs text-gray-500 uppercase tracking-widest mt-1">Target Met</p>
                        </div>
                    </div>
                </BentoBox>

                {/* Expenses Trend Chart */}
                <BentoBox className="col-span-3 min-h-[300px]" delay={0.55} title="Expenses Trend">
                    <div className="h-full w-full pt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data.charts.expenseTrend && data.charts.expenseTrend.length > 0 ? data.charts.expenseTrend : [{ month: 'No Data', amount: 0 }]}>
                                <defs>
                                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#f87171" stopOpacity={1} />
                                        <stop offset="100%" stopColor="#c084fc" stopOpacity={0.8} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                                <XAxis
                                    dataKey="month"
                                    stroke="#cbd5e1"
                                    tickLine={false}
                                    axisLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                                    dy={10}
                                />
                                <YAxis
                                    stroke="#cbd5e1"
                                    tickLine={false}
                                    axisLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                                    width={40}
                                />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                                    contentStyle={{
                                        background: 'rgba(15, 23, 42, 0.7)',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(248, 113, 113, 0.2)',
                                        borderRadius: '16px',
                                        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.5)',
                                        color: '#fff',
                                        padding: '12px'
                                    }}
                                    itemStyle={{ color: '#f87171', fontWeight: 'bold' }}
                                    labelStyle={{ color: '#94a3b8', marginBottom: '8px' }}
                                />
                                <ReferenceLine y={data.charts.expenseTrend ? Math.max(...data.charts.expenseTrend.map(d => d.amount)) * 0.8 : 0} stroke="#f472b6" strokeDasharray="3 3" label={{ position: 'top', value: 'High Alert', fill: '#f472b6', fontSize: 10 }} />
                                <Bar
                                    dataKey="amount"
                                    fill="url(#colorExpense)"
                                    radius={[8, 8, 0, 0]}
                                    animationDuration={1500}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </BentoBox>

                {/* Additional Quick Actions / Small boxes */}
                {/* Task Status Pie Chart */}
                <BentoBox className="col-span-1 row-span-2 min-h-[300px]" delay={0.6} title="Task Distribution">
                    <div className="h-full w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data.charts.taskDistribution || []}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {data.charts.taskDistribution?.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={['#f472b6', '#c084fc', '#4ade80'][index % 3]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Legend verticalAlign="bottom" height={36} />
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Center Text Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="text-center">
                                <span className="text-2xl font-bold text-white">{data.metrics.activeTasks}</span>
                                <div className="text-[10px] text-gray-400 uppercase">Active</div>
                            </div>
                        </div>
                    </div>
                </BentoBox>

                {/* Quick Actions - Functional Links */}
                <BentoBox className="col-span-2" delay={0.7}>
                    <div className="grid grid-cols-2 gap-4 h-full">
                        <Link to="/website-builder" className="flex items-center gap-4 h-full group cursor-pointer p-4 bg-blue-500/5 rounded-2xl hover:bg-blue-500/20 transition-all border border-transparent hover:border-blue-500/30">
                            <div className="p-3 bg-blue-500/20 rounded-xl text-blue-400 group-hover:scale-110 transition-transform">
                                <span className="text-xl">⚡</span>
                            </div>
                            <div>
                                <h4 className="font-bold text-white group-hover:text-blue-300">Website Builder</h4>
                                <p className="text-xs text-gray-500">Launch a new landing page</p>
                            </div>
                        </Link>

                        <Link to="/strategy" className="flex items-center gap-4 h-full group cursor-pointer p-4 bg-purple-500/5 rounded-2xl hover:bg-purple-500/20 transition-all border border-transparent hover:border-purple-500/30">
                            <div className="p-3 bg-purple-500/20 rounded-xl text-purple-400 group-hover:scale-110 transition-transform">
                                <span className="text-xl">🧠</span>
                            </div>
                            <div>
                                <h4 className="font-bold text-white group-hover:text-purple-300">Strategy Advisor</h4>
                                <p className="text-xs text-gray-500">Get AI business advice</p>
                            </div>
                        </Link>
                    </div>
                </BentoBox>
            </div>
        </motion.div>
    );
};

export default Dashboard;
