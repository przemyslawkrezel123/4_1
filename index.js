'use strict';

const express = require('express');
const app = express();


app.get('/math/circle/:r', (req, res) => {
  const rRaw = req.params.r;
  const r = parseFloat(rRaw);

  if (Number.isNaN(r) || !isFinite(r) || r < 0) {
    return res.status(400).json({ error: 'Nieprawidłowy promień. Podaj dodatnią liczbę.' });
  }

  const area = Math.PI * r * r;
  const circumference = 2 * Math.PI * r;

  res.json({
    area: area.toFixed(2),
    circumference: circumference.toFixed(2)
  });
});


//TODO2
app.get('/math/rectangle/:width/:height', (req, res) => {
  const widthRaw = req.params.width;
  const width = parseFloat(widthRaw);
  const heightRaw = req.params.height;
  const height = parseFloat(heightRaw);
  

  if (Number.isNaN(width) || Number.isNaN(height)) {
    return res.status(400).json({ error: 'Podaj dodatnią liczbę.' });
  }

  const area = width * height;
  const perimeter = 2 * (width + height);

  res.json({
    area: area.toFixed(2),
    perimeter: perimeter.toFixed(2)
  });
});

//TODO3


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});