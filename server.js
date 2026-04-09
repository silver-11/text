const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Basic Auth Middleware
function requireAuth(req, res, next) {
    const b64auth = (req.headers.authorization || '').split(' ')[1] || '';
    const [login, password] = Buffer.from(b64auth, 'base64').toString().split(':');

    // Login credentials! You can change 'admin' and 'secret123' later
    if (login === 'admin' && password === 'admin') {
        return next();
    }

    res.set('WWW-Authenticate', 'Basic realm="401"');
    res.status(401).send('Authentication required.');
}

// Protect the admin HTML page specifically
app.use('/admin.html', requireAuth);

app.use(express.static(path.join(__dirname, 'public')));

// In-memory text storage
let texts = [
    { id: '1', content: 'Welcome to the public page! This is the first text block.' },
    { id: '2', content: 'You can add or remove these blocks from the admin dashboard.' }
];

// Get all texts
app.get('/api/texts', (req, res) => {
    res.json(texts);
});

// Add a new text
app.post('/api/texts', requireAuth, (req, res) => {
    const { content } = req.body;
    if (!content) {
        return res.status(400).json({ error: 'Content is required' });
    }
    const newText = {
        id: Date.now().toString(),
        content
    };
    texts.push(newText);
    res.status(201).json(newText);
});

// Delete a text
app.delete('/api/texts/:id', requireAuth, (req, res) => {
    const { id } = req.params;
    texts = texts.filter(t => t.id !== id);
    res.status(200).json({ message: 'Text removed successfully' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
