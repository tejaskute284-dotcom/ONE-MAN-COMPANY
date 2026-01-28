const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: String,
  phone: String,
  company: String,
  status: {
    type: String,
    enum: ['Prospect', 'Lead', 'Active', 'Former', 'Negotiation', 'Partner', 'Vendor', 'Investor', 'Advisor', 'Strategic-Partner'],
    default: 'Lead',
  },
  notes: String,
  nature: String, // "nature of the client" as requested
}, {
  timestamps: true,
});

module.exports = mongoose.model('Client', clientSchema);
