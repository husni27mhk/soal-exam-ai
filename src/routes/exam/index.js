import { h } from "preact";
import { useState, useEffect } from "preact/hooks";
import "./style.css";
import Exam from "../../components/exam/Exam";

const ExamPage = () => {
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://localhost:3001/api/questions")
            .then(res => res.json())
            .then(data => {
                setQuestions(data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching questions:", error);
                setLoading(false);
            });
    }, []);

    return (
        <div class="exam-page">
            {loading ? (
                <div class="loading">Loading exam...</div>
            ) : questions.length > 0 ? (
                <Exam questions={questions} />
            ) : (
                <div class="no-questions">
                    <p>No questions available yet.</p>
                    <a href="/" class="home-link">Back to Home</a>
                </div>
            )}
        </div>
    );
};

export default ExamPage;
