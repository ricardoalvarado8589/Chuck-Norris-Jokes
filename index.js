import express from "express";
import axios from "axios";

const app = express();
const PORT = 3000;

app.use(express.static("public"));
app.use(express.json()); // To parse JSON bodies

// Endpoint to get a random Chuck Norris joke
app.get('/', async (req, res) => {
  try {
    const response = await axios.get('https://api.chucknorris.io/jokes/random');
    res.render("index.ejs", { joke: response.data.value });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch joke' });
  }
});

app.post('/submit', async (req, res) => {
  try {
    const response = await axios.get('https://api.chucknorris.io/jokes/random');
    res.render("index.ejs", { joke: response.data.value });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit data' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// res.render("solution.ejs", {
//     adjective: randomAdj,
//     noun: randomNoun,
//   });