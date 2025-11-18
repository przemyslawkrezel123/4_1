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


//TODO3


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});