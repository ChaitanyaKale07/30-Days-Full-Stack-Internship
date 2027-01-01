const express = require('express');

// Create Express application
const app = express();

// Define a route
app.get('/', (req, res) => {
    res.send('Express server is running.');
});

app.get('/about', (req, res) => {
    res.send('This is the About page.');
});

app.get('/contact', (req, res) => {
    res.send('This is the Contact page.');
});

app.post('/submit', (req, res) => {
    res.send('POST request received successfully!');
});

// Start the server
app.listen(3001, () => {
    console.log('Express server running at http://localhost:3001');
});