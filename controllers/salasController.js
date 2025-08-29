const salasModel = require('../models/salasModel');

const getAllSalasDeAula = (req, res) => {
    res.json(salasModel.getAllSalas());
};

const getSalasDeAulaByID = (req, res) => {
    const id = parseInt(req.params.id);
    const sala = salasModel.getSalaById(id);
    if(!sala) return res.status(404).json({error: 'Sala não encontrada'});
    res.json(sala);
};

const insertSalasDeAula = (req, res) => {
    const { descricao, localizacao, capacidade } = req.body;
    if(!descricao || !localizacao || capacidade===undefined)
        return res.status(400).json({error: 'Todos os campos são obrigatórios'});
    const novaSala = salasModel.insertSala(descricao, localizacao, capacidade);
    res.status(201).json(novaSala);
};

const updateSalasDeAula = (req, res) => {
    const id = parseInt(req.params.id);
    const { descricao, localizacao, capacidade } = req.body;
    const salaAtualizada = salasModel.updateSala(id, descricao, localizacao, capacidade);
    if(!salaAtualizada) return res.status(404).json({error: 'Sala não encontrada'});
    res.json(salaAtualizada);
};

const deleteSalasDeAula = (req, res) => {
    const id = parseInt(req.params.id);
    const salaRemovida = salasModel.deleteSala(id);
    if(!salaRemovida) return res.status(404).json({error: 'Sala não encontrada'});
    res.json({message: 'Sala removida com sucesso', salaRemovida});
};

module.exports = {
    getAllSalasDeAula,
    getSalasDeAulaByID,
    insertSalasDeAula,
    updateSalasDeAula,
    deleteSalasDeAula
};
