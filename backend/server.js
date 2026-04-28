const express = require('express');
const http = require('http');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Mock Gmail Search Endpoint
app.post('/api/gmail/search', (req, res) => {
    const { query } = req.body;

    if (!query) {
        return res.status(400).json({ error: 'Search query is required' });
    }

    // Simulate network delay
    setTimeout(() => {
        // Return mock data that matches the user's reference screenshot
        const mockEmails = [
            {
                id: '1',
                senderName: 'Google',
                senderEmail: 'no-reply@accounts.google.com',
                date: 'Apr 28, 2026',
                subject: 'Security alert',
                snippet: 'You allowed scrmail-backend.onrender.com access to some of your Google Account data lavudeekshitha@gmail.com If you didn&#39;t allow scrmail-backend.onrender.com access...'
            },
            {
                id: '2',
                senderName: 'Google Alerts',
                senderEmail: 'googlealerts-noreply@google.com',
                date: 'Apr 28, 2026',
                subject: 'Google Alert - News',
                snippet: 'Daily summary of your Google Alerts for "News" and related topics around the world...'
            },
            {
                id: '3',
                senderName: 'GitHub',
                senderEmail: 'noreply@github.com',
                date: 'Apr 27, 2026',
                subject: '[GitHub] Please verify your device',
                snippet: 'A sign in attempt requires further verification because we did not recognize your device. To complete the sign in, please enter the following verification code...'
            }
        ];

        // Return a subset or all depending on some random logic to simulate search
        res.json({
            query: query,
            emails: mockEmails
        });
    }, 800); // 800ms artificial delay
});

const server = http.createServer(app);
server.listen(PORT, () => {
    console.log(`Mock Gmail Backend running on http://localhost:${PORT}`);
});
