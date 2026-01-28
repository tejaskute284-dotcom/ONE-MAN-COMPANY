const express = require('express');
const router = express.Router();

const aiController = require('../controllers/aiController');
const financeController = require('../controllers/financeController');
const clientController = require('../controllers/clientController');
const taskController = require('../controllers/taskController');
const analyticsController = require('../controllers/analyticsController');
const contentController = require('../controllers/contentController');
const authController = require('../controllers/authController');
const emailController = require('../controllers/emailController');

// Auth Routes
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);

// Email Routes
router.post('/email/send', emailController.sendEmail);
router.get('/email/inbox', emailController.getInbox);

// --- CONTENT LIBRARY ROUTES ---
router.post('/content', contentController.saveContent);
router.get('/content', contentController.getLibrary);
router.delete('/content/:id', contentController.deleteContent);

// AI Routes
router.post('/ai/chat', aiController.chatBot);
router.post('/ai/marketing', aiController.marketingAdvisor);
router.post('/ai/strategy', aiController.strategyAdvisor);
router.post('/ai/content', aiController.generateContent);
router.post('/ai/email-parse', aiController.processEmail);
router.post('/ai/email-parse', aiController.processEmail);
router.post('/ai/email-reply', aiController.generateEmailReply);
router.post('/ai/website', aiController.generateWebsite);

// Finance Routes
router.get('/finance/transactions', financeController.getTransactions);
router.post('/finance/transactions', financeController.addTransaction);
router.get('/finance/summary', financeController.getFinancialSummary);

// Client Routes
router.get('/clients', clientController.getClients);
router.post('/clients', clientController.addClient);
router.get('/clients/:id/nature', clientController.getClientNature);

// Task Routes
router.get('/tasks', taskController.getTasks);
router.post('/tasks', taskController.addTask);
router.put('/tasks/:id', taskController.updateTaskStatus);

// Analytics Routes
router.get('/analytics/dashboard', analyticsController.getDashboardData);

module.exports = router;
