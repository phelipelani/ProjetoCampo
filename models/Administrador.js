import { pool } from '../config/database.js';
import bcrypt from 'bcryptjs';

class Administrador {
    static async findByUsername(nome_usuario) {
        try {
            const [rows] = await pool.execute(
                'SELECT * FROM administradores WHERE nome_usuario = ?',
                [nome_usuario]
            );
            return rows[0] || null;
        } catch (error) {
            throw new Error('Erro ao buscar administrador: ' + error.message);
        }
    }

    static async validatePassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }

    static async create(nome_usuario, senha) {
        try {
            const hashedPassword = await bcrypt.hash(senha, 10);
            const [result] = await pool.execute(
                'INSERT INTO administradores (nome_usuario, senha_hash) VALUES (?, ?)',
                [nome_usuario, hashedPassword]
            );
            return result.insertId;
        } catch (error) {
            throw new Error('Erro ao criar administrador: ' + error.message);
        }
    }
}

export default Administrador;