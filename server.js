const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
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
app.post('/api/texts', (req, res) => {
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
app.delete('/api/texts/:id', (req, res) => {
    const { id } = req.params;
    texts = texts.filter(t => t.id !== id);
    res.status(200).json({ message: 'Text removed successfully' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
