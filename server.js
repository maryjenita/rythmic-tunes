const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());

// Serve static files in public
app.use(express.static(path.join(__dirname, 'public')));

// Endpoint to list all songs dynamically
app.get('/songs', (req, res) => {
  const musicFolder = path.join(__dirname, 'public/music');
  fs.readdir(musicFolder, (err, files) => {
    if (err) return res.status(500).json({ error: 'Cannot read music folder' });

    const songs = files
      .filter(f => f.endsWith('.mp3'))
      .map(f => ({ title: f.replace('.mp3',''), src: `music/${f}` }));

    res.json(songs);
  });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
