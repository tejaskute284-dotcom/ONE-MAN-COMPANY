const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    status: {
        type: String,
        enum: ['To Do', 'In Progress', 'Done'],
        default: 'To Do',
    },
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        default: 'Medium',
    },
    type: {
        type: String,
        enum: ['Strategy', 'Execution', 'Delegation', 'Meeting', 'Review'],
        default: 'Execution',
    },
    category: {
        type: String,
        enum: ['General', 'Product', 'Fundraising', 'Marketing', 'Hiring', 'Legal', 'Operations', 'Sales', 'Customer Success', 'Partnerships', 'Accounting'],
        default: 'General',
    },
    dueDate: Date,
    assignedTo: {
        type: String,
        default: 'CEO',
    }
}, {
    timestamps: true,
});

module.exports = mongoose.model('Task', taskSchema);
