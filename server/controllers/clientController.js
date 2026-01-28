const Client = require('../models/Client');
const Task = require('../models/Task');

exports.getClients = async (req, res) => {
    try {
        const clients = await Client.find();
        res.json(clients);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addClient = async (req, res) => {
    try {
        const client = new Client(req.body);
        const savedClient = await client.save();

        // --- AUTOMATION: Auto-create Onboarding Task ---
        const onboardingTask = new Task({
            title: `Onboard Client: ${savedClient.name}`,
            priority: 'High',
            category: 'Operations',
            type: 'Execution',
            description: `Auto-generated task to onboard ${savedClient.name}. Check contracts and initial setup.`,
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // Due in 7 days
        });
        await onboardingTask.save();
        // -----------------------------------------------

        res.status(201).json(savedClient);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.getClientNature = async (req, res) => {
    // 4) client relations will show the nature of the client
    // This could be an AI analysis field or just a manual field.
    // Assuming we retreive by ID and maybe analyze notes if 'nature' is missing?
    try {
        const client = await Client.findById(req.params.id);
        if (!client) return res.status(404).json({ message: 'Client not found' });

        res.json({
            name: client.name,
            nature: client.nature || "Standard Business Relationship", // Default
            notes: client.notes
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
