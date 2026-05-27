const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let elementos = [];

app.get('/elementos', (req, res) => {
  res.json(elementos);
});

app.post('/elementos', (req, res) => {

  elementos.push(req.body);

  res.json({
    ok: true
  });
});

app.listen(3000, () => {
  console.log('Servidor funcionando en puerto 3000');
});