const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const scoresFile = 'scores.json';

// GET all scores
app.get('/scores', (req, res) => {
  const data = JSON.parse(fs.readFileSync(scoresFile));
  res.json(data);
});

// POST new score
app.post('/score', (req, res) => {
  const { player, score } = req.body;
  const data = JSON.parse(fs.readFileSync(scoresFile));
  data.push({ player, score });
  fs.writeFileSync(scoresFile, JSON.stringify(data, null, 2));
  res.json({ message: 'Score saved!' });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
