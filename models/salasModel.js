let salasDeAula = [];
let nextId = 1;

const getAllSalas = () => salasDeAula.filter(s => !s.removido);

const getSalaById = (id) => salasDeAula.find(s => s.salasdeaulaid === id && !s.removido);

const insertSala = (descricao, localizacao, capacidade) => {
    const novaSala = {
        salasdeaulaid: nextId++,
        descricao,
        localizacao,
        capacidade,
        removido: false
    };
    salasDeAula.push(novaSala);
    return novaSala;
};

const updateSala = (id, descricao, localizacao, capacidade) => {
    const sala = salasDeAula.find(s => s.salasdeaulaid === id && !s.removido);
    if (!sala) return null;
    sala.descricao = descricao ?? sala.descricao;
    sala.localizacao = localizacao ?? sala.localizacao;
    sala.capacidade = capacidade ?? sala.capacidade;
    return sala;
};

const deleteSala = (id) => {
    const sala = salasDeAula.find(s => s.salasdeaulaid === id && !s.removido);
    if (!sala) return null;
    sala.removido = true;
    return sala;
};

module.exports = { getAllSalas, getSalaById, insertSala, updateSala, deleteSala };
