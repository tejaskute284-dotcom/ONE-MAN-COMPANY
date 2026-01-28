import React, { useEffect, useState } from 'react';
import axios from 'axios';

const TaskPlanner = () => {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');
    const [category, setCategory] = useState('General');
    const [type, setType] = useState('Execution');
    const [dueDate, setDueDate] = useState('');

    const fetchTasks = async () => {
        const res = await axios.get('/api/tasks');
        setTasks(res.data);
    };

    useEffect(() => { fetchTasks() }, []);

    const addTask = async () => {
        if (!newTask) return;
        await axios.post('/api/tasks', {
            title: newTask,
            priority: 'Medium',
            category,
            type,
            dueDate
        });
        setNewTask('');
        setCategory('General');
        setType('Execution');
        setDueDate('');
        fetchTasks();
    };

    const updateStatus = async (id, status) => {
        await axios.put(`/api/tasks/${id}`, { status });
        fetchTasks();
    };

    return (
        <div>
            <h1>Task Planner</h1>
            <div className="glass-panel" style={{ padding: '20px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <select value={category} onChange={e => setCategory(e.target.value)} style={{ width: '150px' }}>
                        <option>General</option>
                        <option>Product</option>
                        <option>Fundraising</option>
                        <option>Marketing</option>
                        <option>Hiring</option>
                        <option>Legal</option>
                        <option>Operations</option>
                        <option>Sales</option>
                        <option>Customer Success</option>
                        <option>Partnerships</option>
                        <option>Accounting</option>
                    </select>
                    <select value={type} onChange={e => setType(e.target.value)} style={{ width: '150px' }}>
                        <option>Execution</option>
                        <option>Strategy</option>
                        <option>Delegation</option>
                        <option>Meeting</option>
                        <option>Review</option>
                    </select>
                    <input
                        type="date"
                        value={dueDate}
                        onChange={e => setDueDate(e.target.value)}
                        style={{ padding: '8px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.3)', color: 'white' }}
                    />
                    <input value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="New Task for CEO..." style={{ flex: 1, minWidth: '200px' }} />
                    <button onClick={addTask} className="btn-primary">Add Task</button>
                </div>
            </div>
            <div className="grid-container">
                {['To Do', 'In Progress', 'Done'].map(status => (
                    <div key={status} className="glass-panel card">
                        <h3>{status}</h3>
                        {tasks.filter(t => t.status === status).map(t => (
                            <div key={t._id} style={{ background: 'rgba(0,0,0,0.2)', padding: '10px', marginBottom: '10px', borderRadius: '6px' }}>
                                <div style={{ fontWeight: 'bold' }}>{t.title}</div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#94a3b8', marginTop: '4px' }}>
                                    <span>{t.priority}</span>
                                    <span style={{ color: '#60a5fa' }}>{t.category || 'General'}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#cbd5e1', marginTop: '4px' }}>
                                    <span>{t.type || 'Execution'}</span>
                                    <span>{t.dueDate ? new Date(t.dueDate).toLocaleDateString() : ''}</span>
                                </div>
                                <div style={{ marginTop: '5px' }}>
                                    {status !== 'Done' && <button onClick={() => updateStatus(t._id, status === 'To Do' ? 'In Progress' : 'Done')} style={{ fontSize: '0.7rem', padding: '4px', cursor: 'pointer' }}>Next &gt;</button>}
                                </div>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TaskPlanner;
