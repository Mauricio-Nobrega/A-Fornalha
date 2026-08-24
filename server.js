const express = require('express');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.post('/api/login', (req, res) => {
    const { usuario, senha } = req.body;

    if (
        usuario === process.env.AUTH_USERNAME &&
        senha === process.env.AUTH_PASSWORD
    ) {
        return res.sendStatus(200);
    }

    res.sendStatus(401);
});

app.listen(3000, () => {
    console.log('Servidor em http://localhost:3000');
});