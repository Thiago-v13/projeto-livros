const model = require('../models/usuario.model');
exports.listar = async (req, res, next) => {
  try {
    const usuarios = await model.listar();
    res.json(usuarios);
  } catch (err) {
    next(err);
  }
};

exports.buscarPorId = async (req, res, next) => {
  try {
    const usuarios = await model.buscarPorId(req.params.id);
    if (!usuarios) return res.status(404).json({ erro: 'Usuario não encontrado' });
    res.json(usuarios);
  } catch (err) {
    next(err);
  }
};

exports.criar = async (req, res, next) => {
  try {
    const {email,senha} = req.body;
    console.log(req.body, "req.body");
    console.log({ email,senha}, 'email,senha');
    const id = await model.criar({ email,senha });
    res.status(201).json({ id,email,senha});
  }
  catch (err) {
    next(err);
  }
};

exports.atualizar = async (req, res, next) => {
  try {
    const {email,senha} = req.body;
    await model.atualizar(req.params.id, { email,senha});
    res.json({ mensagem: 'Usuario atualizado' });
    console.log('Usuario atualizado')
  } catch (err) {
    next(err);
  }
};



exports.deletar = async (req, res, next) => {
  try {
    await model.deletar(req.params.id);
    res.json({ mensagem: 'Usuario removido' });
  } catch (err) {
    next(err);
  }
};
