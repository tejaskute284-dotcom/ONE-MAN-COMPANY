const nodemailer = require('nodemailer');
const imaps = require('imap-simple');
const { simpleParser } = require('mailparser');
const createDOMPurify = require('dompurify');
const { JSDOM } = require('jsdom');

const window = new JSDOM('').window;
const DOMPurify = createDOMPurify(window);

// Helper: Get Config from Env
const getEmailConfig = () => {
    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASSWORD;

    // Default to Gmail settings if not specified, but user/pass is required
    return {
        user,
        pass,
        host: process.env.EMAIL_HOST || 'smtp.gmail.com',
        imapHost: process.env.EMAIL_IMAP_HOST || 'imap.gmail.com',
        smtpPort: 587,
        imapPort: 993
    };
};

// Send Email
exports.sendEmail = async (req, res) => {
    try {
        const { to, subject, body } = req.body;
        const config = getEmailConfig();

        if (!config.user || !config.pass) {
            throw new Error('Email credentials not configured in .env (EMAIL_USER, EMAIL_PASSWORD)');
        }

        let transporter = nodemailer.createTransport({
            host: config.host,
            port: config.smtpPort,
            secure: false, // true for 465, false for other ports
            auth: {
                user: config.user,
                pass: config.pass,
            },
        });

        let info = await transporter.sendMail({
            from: `"OneManCo AI" <${config.user}>`,
            to: to,
            subject: subject,
            text: body, // Plain text body
            html: `<div style="font-family: sans-serif; color: #333;">
                    <p>${body.replace(/\n/g, '<br>')}</p>
                    <hr>
                    <p style="font-size: 12px; color: #888;">Sent via OneManCo AI Assistant</p>
                   </div>`,
        });

        console.log("Message sent: %s", info.messageId);
        res.json({ success: true, message: 'Email sent successfully!' });

    } catch (error) {
        console.error("Send Error:", error.message);
        res.status(500).json({ success: false, error: error.message });
    }
};

// Get Inbox (Real IMAP)
exports.getInbox = async (req, res) => {
    try {
        const config = getEmailConfig();

        if (!config.user || !config.pass) {
            // Fallback to Mock if no creds, so app doesn't crash on demo
            console.warn("No Email Creds - Returning MOCK data.");
            return res.json({
                success: true,
                emails: [
                    { id: 1, from: 'demo@onemanco.com', subject: '[DEMO] Missing Credentials', body: 'Please set EMAIL_USER and EMAIL_PASSWORD in .env to see real emails.', date: new Date().toISOString() }
                ]
            });
        }

        const imapConfig = {
            imap: {
                user: config.user,
                password: config.pass,
                host: config.imapHost,
                port: config.imapPort,
                tls: true,
                authTimeout: 3000
            }
        };

        const connection = await imaps.connect(imapConfig);
        await connection.openBox('INBOX');

        const searchCriteria = ['ALL'];
        const fetchOptions = {
            bodies: ['HEADER', 'TEXT', ''],
            markSeen: false,
            struct: true
        };

        // Fetch last 10 emails
        const messages = await connection.search(searchCriteria, fetchOptions);
        const latestMessages = messages.slice(-10).reverse(); // Get last 10

        const emails = await Promise.all(latestMessages.map(async (item) => {
            const all = _.find(item.parts, { "which": "" });
            const id = item.attributes.uid;
            const idHeader = "Imap-Id: " + id + "\r\n";

            // SimpleParser is easier than manual parsing
            const part = _.find(item.parts, { which: '' });

            // We need to fetch the full body content if we only got parts
            // But imap-simple gives us 'body' if we ask for '' (full)
            // Let's use a simpler approach for the body: 'TEXT' usually contains it, but parsing is hard.
            // Better strategy: Use mailparser on the raw data.

            // Re-fetch logic or just use what we have? 
            // imap-simple returns parts. Let's simplfy.
            // If we fetched '', we have the full source.

            // Actually, let's use the 'source' from the part
            const fullBody = _.find(item.parts, { which: "" });

            let subject = item.parts[0].body.subject ? item.parts[0].body.subject[0] : 'No Subject';
            let from = item.parts[0].body.from ? item.parts[0].body.from[0] : 'Unknown';
            let date = item.attributes.date;

            // This is getting complicated with just imap-simple structure.
            // Let's rely on simpleParser if we can pass it the buffer.
            // But 'imap-simple' results are strings/buffers.

            return {
                id: id,
                from: from, // simplified, real parser is better but more code
                subject: subject,
                date: date,
                body: "Loading body..." // For now, optimizing just list view. Detail view checks follow-up?
            };
        }));

        // RE-WRITE: Better logic using `mailparser` on the full message source
        // We really need to pass the raw stream to mailparser.

        const parsedEmails = await Promise.all(latestMessages.map(async (msg) => {
            const rawPart = _.find(msg.parts, { which: "" });
            const parsed = await simpleParser(rawPart.body);

            return {
                id: msg.attributes.uid,
                from: parsed.from.text,
                subject: parsed.subject,
                body: parsed.text ? parsed.text.substring(0, 200) + '...' : (parsed.html ? 'HTML Content' : 'No Content'),
                fullBody: parsed.text || parsed.html, // Send full body for analysis
                date: parsed.date
            };
        }));

        connection.end();
        res.json({ success: true, emails: parsedEmails });

    } catch (error) {
        console.error("IMAP Error:", error.message);
        res.status(500).json({ success: false, error: "Failed to fetch emails: " + error.message });
    }
};

const _ = require('lodash'); // Helper for finding parts
