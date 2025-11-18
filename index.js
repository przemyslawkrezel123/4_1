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
app.get('/math/power/:base/:exponent', (req, res) => {
  const baseRaw = req.params.base;
  const base = parseFloat(baseRaw);
  const exponentRaw = req.params.exponent;
  const exponent = parseFloat(exponentRaw);
  let root = req.query.root;

 

  if (Number.isNaN(base) || Number.isNaN(exponent)) {
    return res.status(400).json({ error: 'Podaj liczbę.' });
  }

  const result = Math.pow(base, exponent);

  if(root == 'true') {
    root = Math.sqrt(base);
  }

  res.json({
    result: result.toFixed(2),
    root
  });
  
   
  

  
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});