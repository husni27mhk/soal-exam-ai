import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const questionsFilePath = path.join(__dirname, '../data/questions.json');

// Helper function to read questions from JSON file
const readQuestions = () => {
    try {
        const data = fs.readFileSync(questionsFilePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading questions file:", error);
        return [];
    }
};

// Helper function to write questions to JSON file
const writeQuestions = (questions) => {
    try {
        fs.writeFileSync(questionsFilePath, JSON.stringify(questions, null, 2), 'utf8');
    } catch (error) {
        console.error("Error writing questions file:", error);
    }
};

// Mock API endpoint for POST /api/questions
export const addQuestion = (req, res) => {
    const questions = readQuestions();
    const newQuestion = req.body;
    questions.push(newQuestion);
    writeQuestions(questions);
    res.status(201).json(newQuestion);
};

// Mock API endpoint for GET /api/questions
export const getQuestions = (req, res) => {
    const questions = readQuestions();
    res.status(200).json(questions);
};
