const Client = require('../models/Client');
const Task = require('../models/Task');
const Transaction = require('../models/Transaction');

const seedData = async () => {
    try {
        // Check if data already exists
        const clientCount = await Client.countDocuments();
        const taskCount = await Task.countDocuments();
        const transactionCount = await Transaction.countDocuments();

        if (clientCount > 0 && taskCount > 0 && transactionCount > 0) {
            console.log('Database already populated. Skipping seed.');
            return;
        }

        console.log('Seeding Database...');

        // 1. Seed Clients
        const clients = [];
        if (clientCount === 0) {
            const clientData = [
                { name: 'TechCorp Industries', status: 'Active', nature: 'Strategic Partner', company: 'TechCorp', email: 'contact@techcorp.com' },
                { name: 'Global Ventures', status: 'Negotiation', nature: 'Investor', company: 'Global Ventures', email: 'invest@globalventures.com' },
                { name: 'StartUp Inc', status: 'Lead', nature: 'Prospect', company: 'StartUp Inc', email: 'hello@startup.inc' },
                { name: 'Design Studio', status: 'Active', nature: 'Vendor', company: 'Design Studio', email: 'design@studio.com' },
                { name: 'MegaMarket', status: 'Former', nature: 'Standard Business Relationship', company: 'MegaMarket', email: 'info@megamarket.com' }
            ];
            const createdClients = await Client.insertMany(clientData);
            clients.push(...createdClients);
            console.log(`Seeded ${createdClients.length} clients.`);
        }

        // 2. Seed Tasks
        if (taskCount === 0) {
            const taskData = [
                { title: 'Update Financial Models', status: 'To Do', priority: 'High', type: 'Strategy', category: 'Fundraising', dueDate: new Date(Date.now() + 86400000) },
                { title: 'Client Meeting with TechCorp', status: 'In Progress', priority: 'High', type: 'Meeting', category: 'Sales', dueDate: new Date() },
                { title: 'Review Marketing Campaign', status: 'To Do', priority: 'Medium', type: 'Review', category: 'Marketing', dueDate: new Date(Date.now() + 172800000) },
                { title: 'Pay Server Bills', status: 'Done', priority: 'High', type: 'Execution', category: 'Operations', dueDate: new Date(Date.now() - 86400000) },
                { title: 'Hire React Developer', status: 'To Do', priority: 'Medium', type: 'Delegation', category: 'Hiring', dueDate: new Date(Date.now() + 604800000) },
                { title: 'Draft Q3 Strategy', status: 'To Do', priority: 'High', type: 'Strategy', category: 'General', dueDate: new Date(Date.now() + 259200000) },
                { title: 'Fix Website CSS', status: 'In Progress', priority: 'Low', type: 'Execution', category: 'Product', dueDate: new Date() },
                { title: 'Call with Investor', status: 'Done', priority: 'High', type: 'Meeting', category: 'Fundraising', dueDate: new Date(Date.now() - 172800000) },
                { title: 'Update Legal Terms', status: 'To Do', priority: 'Medium', type: 'Execution', category: 'Legal', dueDate: new Date(Date.now() + 432000000) },
                { title: 'Send Newsletter', status: 'To Do', priority: 'Low', type: 'Execution', category: 'Marketing', dueDate: new Date(Date.now() + 100000000) }
            ];
            await Task.insertMany(taskData);
            console.log(`Seeded ${taskData.length} tasks.`);
        }

        // 3. Seed Transactions (Backdated for charts)
        if (transactionCount === 0) {
            const today = new Date();
            const transactions = [];

            // Helper to get random date in last 6 months
            const getDate = (monthsAgo) => {
                const d = new Date();
                d.setMonth(d.getMonth() - monthsAgo);
                d.setDate(Math.floor(Math.random() * 28) + 1);
                return d;
            };

            // Generate Income
            for (let i = 0; i < 6; i++) {
                transactions.push({
                    type: 'income',
                    amount: Math.floor(Math.random() * 5000) + 2000,
                    category: 'Sales',
                    description: `Monthly Retainer - Month ${i + 1}`,
                    date: getDate(i)
                });
                transactions.push({
                    type: 'income',
                    amount: Math.floor(Math.random() * 2000) + 500,
                    category: 'Consulting',
                    description: `Ad-hoc Consulting - Month ${i + 1}`,
                    date: getDate(i)
                });
            }

            // Generate Expenses
            for (let i = 0; i < 6; i++) {
                transactions.push({
                    type: 'expense',
                    amount: Math.floor(Math.random() * 1000) + 500,
                    category: 'Server Costs',
                    description: `AWS Bill - Month ${i + 1}`,
                    date: getDate(i)
                });
                transactions.push({
                    type: 'expense',
                    amount: Math.floor(Math.random() * 500) + 100,
                    category: 'Software',
                    description: `SaaS Subscriptions - Month ${i + 1}`,
                    date: getDate(i)
                });
            }

            await Transaction.insertMany(transactions);
            console.log(`Seeded ${transactions.length} transactions.`);
        }

        console.log('Database Seeding Completed.');

    } catch (error) {
        console.error('Seeding Error:', error);
    }
};

module.exports = seedData;
