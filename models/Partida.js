import { pool } from '../config/database.js';

class Partida {
    static async create(data_partida, nome_time_visitante, nome_time_casa = 'Caraguas') {
        try {
            const [result] = await pool.execute(
                'INSERT INTO partidas (data_partida, nome_time_casa, nome_time_visitante) VALUES (?, ?, ?)',
                [data_partida, nome_time_casa, nome_time_visitante]
            );
            return result.insertId;
        } catch (error) {
            throw new Error('Erro ao criar partida: ' + error.message);
        }
    }

    static async findAll() {
        try {
            const [rows] = await pool.execute(
                'SELECT * FROM partidas ORDER BY data_partida DESC'
            );
            return rows;
        } catch (error) {
            throw new Error('Erro ao buscar partidas: ' + error.message);
        }
    }

    static async findById(id) {
        try {
            const [rows] = await pool.execute(
                'SELECT * FROM partidas WHERE id = ?',
                [id]
            );
            return rows[0] || null;
        } catch (error) {
            throw new Error('Erro ao buscar partida: ' + error.message);
        }
    }

    static async addConvocados(partidaId, jogadorIds) {
        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            // Remove convocados existentes
            await connection.execute(
                'DELETE FROM partidas_jogadores WHERE partida_id = ?',
                [partidaId]
            );

            // Adiciona novos convocados
            for (const jogadorId of jogadorIds) {
                await connection.execute(
                    'INSERT INTO partidas_jogadores (partida_id, jogador_id) VALUES (?, ?)',
                    [partidaId, jogadorId]
                );
            }

            await connection.commit();
        } catch (error) {
            await connection.rollback();
            throw new Error('Erro ao adicionar convocados: ' + error.message);
        } finally {
            connection.release();
        }
    }

    static async updateEscalacao(partidaId, escalacao) {
        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            for (const item of escalacao) {
                await connection.execute(
                    'UPDATE partidas_jogadores SET eh_titular = ? WHERE partida_id = ? AND jogador_id = ?',
                    [item.eh_titular, partidaId, item.jogadorId]
                );
            }

            await connection.commit();
        } catch (error) {
            await connection.rollback();
            throw new Error('Erro ao atualizar escalação: ' + error.message);
        } finally {
            connection.release();
        }
    }

    static async getConvocados(partidaId) {
        try {
            const [rows] = await pool.execute(`
                SELECT j.*, pj.eh_titular 
                FROM jogadores j 
                INNER JOIN partidas_jogadores pj ON j.id = pj.jogador_id 
                WHERE pj.partida_id = ? 
                ORDER BY pj.eh_titular DESC, j.nome ASC
            `, [partidaId]);
            return rows;
        } catch (error) {
            throw new Error('Erro ao buscar convocados: ' + error.message);
        }
    }
}

export default Partida;