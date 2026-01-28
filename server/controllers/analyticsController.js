const Transaction = require('../models/Transaction');
const Client = require('../models/Client');
const Task = require('../models/Task');

exports.getDashboardData = async (req, res) => {
    try {
        // 7) Analytics hub will show the progress of the company

        // Aggregating data
        const totalClients = await Client.countDocuments();
        const activeTasks = await Task.countDocuments({ status: { $ne: 'Done' } });

        // Task Distribution for Pie Chart
        const taskStats = await Task.aggregate([
            { $group: { _id: "$status", count: { $sum: 1 } } }
        ]);

        // Format for Recharts
        const taskDistribution = [
            { name: 'To Do', value: 0 },
            { name: 'In Progress', value: 0 },
            { name: 'Done', value: 0 }
        ];

        taskStats.forEach(stat => {
            const index = taskDistribution.findIndex(item => item.name === stat._id);
            if (index !== -1) taskDistribution[index].value = stat.count;
        });

        // Restore Total Income
        const incomeAgg = await Transaction.aggregate([
            { $match: { type: 'income' } },
            { $group: { _id: null, total: { $sum: '$amount' } } }
        ]);
        const totalIncome = incomeAgg[0] ? incomeAgg[0].total : 0;

        // Trend Analysis (Last 6 Months)
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

        const getTrend = async (type) => {
            const aggs = await Transaction.aggregate([
                { $match: { type: type, date: { $gte: sixMonthsAgo } } },
                {
                    $group: {
                        _id: { $month: "$date" },
                        total: { $sum: "$amount" }
                    }
                },
                { $sort: { "_id": 1 } }
            ]);

            // Create an array of the last 6 months to ensure continuity
            const last6Months = [];
            for (let i = 5; i >= 0; i--) {
                const d = new Date();
                d.setMonth(d.getMonth() - i);
                last6Months.push({
                    monthIndex: d.getMonth() + 1, // 1-indexed for MongoDB match
                    monthName: d.toLocaleString('default', { month: 'short' })
                });
            }

            // Map and Fill 0s
            return last6Months.map(m => {
                const found = aggs.find(a => a._id === m.monthIndex);
                return {
                    month: m.monthName,
                    amount: found ? found.total : 0
                };
            });
        };

        const revenueTrend = await getTrend('income');
        const expenseTrend = await getTrend('expense');

        // Progress metric (simulated)
        const progress = Math.min(100, Math.floor((totalIncome / 10000) * 100)); // Target 10000

        res.json({
            metrics: {
                totalClients,
                activeTasks,
                totalIncome,
                companyProgress: progress
            },
            charts: {
                revenueTrend,
                expenseTrend,
                taskDistribution
            }
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
