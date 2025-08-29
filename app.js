const express = require('express');
const salasRoutes = require('./routes/salasRoutes');

const app = express();
const PORT = 40000;

app.use(express.json());

// Rotas das salas
app.use('/api/salas', salasRoutes);

// Página inicial
app.get('/', (req, res) => {
    res.send('API de Salas de Aula está funcionando!');
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
