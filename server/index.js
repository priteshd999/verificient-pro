const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Updated logs for Feb 06 Review
let trainingData = [
    { id: 1, name: "Onboarding & Git Setup", tech: "Git/GitHub", status: "Completed" },
    { id: 2, name: "HTML5 & CSS3 Semantic Layouts", tech: "CSS3", status: "Completed" },
    { id: 3, name: "Responsive Design (Flexbox/Grid)", tech: "Tailwind", status: "Completed" },
    { id: 4, name: "JavaScript DOM Manipulation", tech: "JavaScript", status: "Completed" },
    { id: 5, name: "React Component Architecture", tech: "React.js", status: "Completed" },
    { id: 6, name: "Figma-to-Code Conversion", tech: "Figma/React", status: "In Progress" },
    { id: 7, name: "Node.js API Development", tech: "Node/Express", status: "In Progress" }
];

app.get('/api/data', (req, res) => res.json(trainingData));
// POST: Update a task to 'Completed'
app.post('/api/update/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const item = trainingData.find(t => t.id === id);
    if (item) {
        item.status = "Completed";
        res.json(item);
    } else {
        res.status(404).send("Task not found");
    }
});

app.listen(5000, () => console.log("Backend running on Port 5000"));