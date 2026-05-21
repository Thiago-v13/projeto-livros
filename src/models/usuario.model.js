const db = require('../config/db');

exports.listar = async () => {
    const [rows] = await db.promise().query('SELECT * FROM usuarios');
    return rows;
};

exports.buscarPorId = async (id) => {
    const [rows] = await db.promise().query('SELECT * FROM usuarios WHERE id =?', [id]);
    return rows[0];
};

exports.criar = async ({email,senha}) => {
    const [result] = await db.promise().query(

        'INSERT INTO usuarios (email,senha) VALUES (?,?)',
        [email,senha]);
    return result.insertid;
};

exports.atualizar = async (id, { email,senha}) => {
    await db.promise().
        query('UPDATE usuarios SET email =?,senha = ?  WHERE id= ?',
            [email,senha, id]
        );
};

exports.deletar = async (id) => {
    await db.promise().query(
        'DELETE FROM usuarios WHERE id = ?',
        [id]
    );
};