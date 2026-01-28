const Transaction = require('../models/Transaction');

exports.getTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find().sort({ date: -1 }).populate('client', 'name');
        res.json(transactions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addTransaction = async (req, res) => {
    try {
        const { type, amount, category, description } = req.body;
        const transaction = new Transaction({
            type,
            amount,
            category,
            description
        });
        const savedTransaction = await transaction.save();
        res.status(201).json(savedTransaction);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.getFinancialSummary = async (req, res) => {
    try {
        const income = await Transaction.aggregate([
            { $match: { type: 'income' } },
            { $group: { _id: null, total: { $sum: '$amount' } } }
        ]);
        const expense = await Transaction.aggregate([
            { $match: { type: 'expense' } },
            { $group: { _id: null, total: { $sum: '$amount' } } }
        ]);

        const totalIncome = income[0] ? income[0].total : 0;
        const totalExpense = expense[0] ? expense[0].total : 0;

        res.json({
            totalIncome,
            totalExpense,
            balance: totalIncome - totalExpense
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
