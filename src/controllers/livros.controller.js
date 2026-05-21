const model = require('../models/livros.model');
exports.listar = async (req, res, next) => {
  try {
    const livros = await model.buscarTodos();
    res.json(livros);
  } catch (err) {
    next(err);
  }
};

exports.buscarPorId = async (req, res, next) => {
  try {
    const livros = await model.buscarPorId(req.params.id);
    if (!livros) return res.status(404).json({ erro: 'Livro não encontrado' });
    res.json(livros);
  } catch (err) {
    next(err);
  }
};

exports.criar = async (req, res, next) => {
  try {
    const {titulo, autor, anoPublicacao, disponivel} = req.body;
    console.log(req.body, "req.body");
    console.log({ titulo, autor, anoPublicacao, disponivel }, 'titulo,autor,anoPublicacao,disponivel');
    const id = await model.criar({ titulo, autor, anoPublicacao, disponivel });
    res.status(201).json({ id, titulo, autor, anoPublicacao, disponivel });
  }
  catch (err) {
    next(err);
  }
};

exports.atualizar = async (req, res, next) => {
  try {
    const { titulo, autor, anoPublicacao, disponivel } = req.body;
    await model.atualizar(req.params.id, { titulo, autor, anoPublicacao, disponivel });
    res.json({ mensagem: 'Livro atualizado' });
    console.log('Livro atualizado')
  } catch (err) {
    next(err);
  }
};



exports.deletar = async (req, res, next) => {
  try {
    await model.deletar(req.params.id);
    res.json({ mensagem: 'Livro removido' });
  } catch (err) {
    next(err);
  }
};
