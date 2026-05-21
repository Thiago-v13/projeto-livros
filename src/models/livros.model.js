const db = require('../config/db');

exports.buscarTodos = async () => {
    const [rows] = await db.promise().query('SELECT * FROM livros');
    return rows;
};

exports.buscarPorId = async (id) => {
    const [rows] = await db.promise().query('SELECT * FROM livros WHERE id =?', [id]);
    return rows[0];
};

exports.criar = async ({ titulo, autor, anoPublicacao, disponivel }) => {
    const [result] = await db.promise().query(

        'INSERT INTO livros (titulo,autor,anoPublicacao,disponivel) VALUES (?,?,?,?)',
        [titulo, autor, anoPublicacao, disponivel]);
    return result.insertid;
};

exports.atualizar = async (id, { titulo, autor, anoPublicacao, disponivel }) => {
    await db.promise().
        query('UPDATE livros SET titulo =?,autor = ?,anoPublicacao =? ,disponivel =?  WHERE id= ?',
            [titulo, autor, anoPublicacao, disponivel, id]
        );
};

exports.deletar = async (id) => {
    await db.promise().query(
        'DELETE FROM livros WHERE id = ?',
        [id]
    );
};

