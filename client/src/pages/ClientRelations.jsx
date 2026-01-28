import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const ClientRelations = () => {
    const [clients, setClients] = useState([]);
    const [form, setForm] = useState({ name: '', company: '', status: 'Lead' });

    const [statusData, setStatusData] = useState([]);

    const COLORS = ['#00C49F', '#0088FE', '#FFBB28', '#FF8042', '#AF19FF', '#FF0055'];

    const fetchClients = async () => {
        const res = await axios.get('/api/clients');
        setClients(res.data);

        // Calculate status counts for chart
        const counts = {};
        res.data.forEach(c => {
            counts[c.status] = (counts[c.status] || 0) + 1;
        });
        const chartData = Object.keys(counts).map(key => ({ name: key, value: counts[key] }));
        setStatusData(chartData);
    };

    useEffect(() => { fetchClients() }, []);

    const addClient = async (e) => {
        e.preventDefault();
        await axios.post('/api/clients', form);
        setForm({ name: '', company: '', status: 'Lead' });
        fetchClients();
    };

    return (
        <div>
            <h1>Client Relations (CRM)</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                <div className="glass-panel" style={{ padding: '20px' }}>
                    <h3>Add New Client</h3>
                    <form onSubmit={addClient} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                        <input placeholder="Company" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
                        <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                            <option>Prospect</option>
                            <option>Lead</option>
                            <option>Active</option>
                            <option>Former</option>
                            <option>Negotiation</option>
                            <option>Partner</option>
                            <option>Vendor</option>
                            <option>Investor</option>
                            <option>Advisor</option>
                            <option>Strategic-Partner</option>
                        </select>
                        <button className="btn-primary">Add Client</button>
                    </form>
                </div>

                <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <h3>Client Distribution</h3>
                    <div style={{ width: '100%', height: '250px' }}>
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie
                                    data={statusData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {statusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
            <div className="grid-container">
                {clients.map(c => (
                    <div key={c._id} className="glass-panel card">
                        <h3>{c.name}</h3>
                        <p style={{ color: '#94a3b8' }}>{c.company}</p>
                        <span style={{ background: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem' }}>{c.status}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ClientRelations;
