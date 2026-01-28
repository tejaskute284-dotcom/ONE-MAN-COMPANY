import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Finance = () => {
    const [data, setData] = useState({ transactions: [], summary: { totalIncome: 0, totalExpense: 0, balance: 0 } });
    const [form, setForm] = useState({ type: 'expense', amount: '', category: '', description: '' });
    const [expenseData, setExpenseData] = useState([]);
    const COLORS = ['#FF8042', '#00C49F', '#FFBB28', '#0088FE', '#FF0055', '#AF19FF'];

    const fetchData = async () => {
        try {
            const [txRes, sumRes] = await Promise.all([
                axios.get('/api/finance/transactions'),
                axios.get('/api/finance/summary')
            ]);
            setData({ transactions: txRes.data, summary: sumRes.data });

            // Process expenses for chart
            const expenses = txRes.data.filter(t => t.type === 'expense');
            const categoryMap = {};
            expenses.forEach(e => {
                categoryMap[e.category] = (categoryMap[e.category] || 0) + e.amount;
            });
            setExpenseData(Object.keys(categoryMap).map(k => ({ name: k, value: categoryMap[k] })));

        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => { fetchData() }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post('/api/finance/transactions', form);
        setForm({ type: 'expense', amount: '', category: '', description: '' });
        fetchData();
    };

    return (
        <div>
            <h1>Finance Manager</h1>
            <div className="grid-container" style={{ marginBottom: '30px' }}>
                <div className="card glass-panel"><h3>Income</h3><h2 className="text-green-400">+${data.summary.totalIncome}</h2></div>
                <div className="card glass-panel"><h3>Expenses</h3><h2 className="text-red-400">-${data.summary.totalExpense}</h2></div>
                <div className="card glass-panel"><h3>Balance</h3><h2 className="text-blue-400">${data.summary.balance}</h2></div>
            </div>

            <div className="glass-panel" style={{ padding: '20px', marginBottom: '20px' }}>
                <h3>Expense Breakdown</h3>
                <div style={{ width: '100%', height: '300px' }}>
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie
                                data={expenseData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {expenseData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px' }} itemStyle={{ color: '#fff' }} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="glass-panel" style={{ padding: '20px', marginBottom: '20px' }}>
                <h3>Add Transaction</h3>
                <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value, client: '' })} style={{ width: '150px' }}>
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                    </select>
                    {/* Client Dropdown for Income */}
                    {form.type === 'income' && (
                        <select value={form.client} onChange={e => setForm({ ...form, client: e.target.value })} style={{ width: '150px' }}>
                            <option value="">Select Client</option>
                            {clients.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                        </select>
                    )}
                    <input type="number" placeholder="Amount" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} style={{ width: '150px' }} />
                    <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={{ flex: 1 }}>
                        <option value="" disabled>Select Category</option>
                        {form.type === 'income' ? (
                            <>
                                <option>Project</option>
                                <option>Retainer</option>
                                <option>Product</option>
                                <option>Consultation</option>
                                <option>Seed-Funding</option>
                                <option>Angel-Investment</option>
                                <option>VC-Funding</option>
                                <option>Grant</option>
                                <option>B2B-Sales</option>
                            </>
                        ) : (
                            <>
                                <option>Software</option>
                                <option>Infrastructure</option>
                                <option>Marketing</option>
                                <option>Salary</option>
                                <option>Office</option>
                                <option>Miscellaneous</option>
                                <option>R&D</option>
                                <option>Server-Costs</option>
                                <option>Legal</option>
                                <option>CAC</option>
                                <option>Burn-Rate</option>
                            </>
                        )}
                    </select>
                    <input type="text" placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} style={{ flex: 1 }} />
                    <button type="submit" className="btn-primary">Add</button>
                </form>
            </div>

            <div className="glass-panel" style={{ padding: '20px' }}>
                <h3>Recent Transactions</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--glass-border)' }}>
                            <th style={{ padding: '10px' }}>Type</th>
                            <th>Category</th>
                            <th>Description</th>
                            <th>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.transactions.map(t => (
                            <tr key={t._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                <td style={{ padding: '10px', color: t.type === 'income' ? '#4ade80' : '#f87171', textTransform: 'capitalize' }}>{t.type}</td>
                                <td>{t.category}</td>
                                <td>{t.description}</td>
                                <td>${t.amount}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Finance;
