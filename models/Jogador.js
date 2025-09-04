import { pool } from '../config/database.js';

class Jogador {
    static async create(nome) {
        try {
            const [result] = await pool.execute(
                'INSERT INTO jogadores (nome) VALUES (?)',
                [nome]
            );
            return result.insertId;
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                throw new Error('Jogador com este nome já existe');
            }
            throw new Error('Erro ao criar jogador: ' + error.message);
        }
    }

    static async findAll() {
        try {
            const [rows] = await pool.execute(
                'SELECT * FROM jogadores ORDER BY nome ASC'
            );
            return rows;
        } catch (error) {
            throw new Error('Erro ao buscar jogadores: ' + error.message);
        }
    }

    static async findById(id) {
        try {
            const [rows] = await pool.execute(
                'SELECT * FROM jogadores WHERE id = ?',
                [id]
            );
            return rows[0] || null;
        } catch (error) {
            throw new Error('Erro ao buscar jogador: ' + error.message);
        }
    }

    static async findByIds(ids) {
        if (!ids || ids.length === 0) return [];
        
        try {
            const placeholders = ids.map(() => '?').join(',');
            const [rows] = await pool.execute(
                `SELECT * FROM jogadores WHERE id IN (${placeholders})`,
                ids
            );
            return rows;
        } catch (error) {
            throw new Error('Erro ao buscar jogadores: ' + error.message);
        }
    }
}

export default Jogador;