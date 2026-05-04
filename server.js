const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

let leaderboard = [];

// Lấy bảng xếp hạng
app.get('/leaderboard', (req, res) => {
    res.json(leaderboard);
});

// Gửi điểm mới
app.post('/score', (req, res) => {
    const { name, score } = req.body;

    if (!name || score === undefined) {
        return res.status(400).json({ error: 'Missing name or score' });
    }

    leaderboard.push({ name, score });

    leaderboard.sort((a, b) => b.score - a.score);
    leaderboard = leaderboard.slice(0, 10);

    res.json({
        success: true,
        leaderboard
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});