import express from 'express';
import cors from 'cors';
import path from 'path';
import { addQuestion, getQuestions } from './src/api/mockApi.js';

const app = express();
const port = 3001; // Port for the mock API

app.use(cors()); // Enable CORS for all origins
app.use(express.json()); // Middleware to parse JSON bodies

// Serve static files from the Preact app build folder (if you have one)
// app.use(express.static(path.join(__dirname, 'dist')));

// Mock API routes
app.post('/api/questions', addQuestion);
app.get('/api/questions', getQuestions);

// Fallback for serving the Preact app (optional, for client-side routing)
// app.get('*', (req, res) => {
//     res.sendFile(path.join(__dirname, 'dist', 'index.html'));
// });

app.listen(port, () => {
    console.log(`Mock API server listening at http://localhost:${port}`);
});
