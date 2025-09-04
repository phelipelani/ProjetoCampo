import { pool } from '../config/database.js';

class Estatistica {
    static async updateJogadorEstatistica(partidaId, jogadorId, estatistica, operacao) {
        try {
            // Primeiro, garante que existe um registro para este jogador na partida
            await pool.execute(`
                INSERT INTO estatisticas_jogadores_partida (partida_id, jogador_id) 
                VALUES (?, ?) 
                ON DUPLICATE KEY UPDATE id = id
            `, [partidaId, jogadorId]);

            // Depois, atualiza a estatística específica
            const operador = operacao === 'incrementar' ? '+' : '-';
            const query = `
                UPDATE estatisticas_jogadores_partida 
                SET ${estatistica} = GREATEST(0, ${estatistica} ${operador} 1)
                WHERE partida_id = ? AND jogador_id = ?
            `;

            await pool.execute(query, [partidaId, jogadorId]);
        } catch (error) {
            throw new Error('Erro ao atualizar estatística: ' + error.message);
        }
    }

    static async getJogadorHistorico(jogadorId) {
        try {
            const [rows] = await pool.execute(`
                SELECT 
                    COUNT(*) as total_jogos,
                    SUM(gols_feitos) as total_gols,
                    SUM(passes_certos) as total_passes_certos,
                    SUM(passes_errados) as total_passes_errados,
                    SUM(chutes_certos) as total_chutes_certos,
                    SUM(chutes_errados) as total_chutes_errados,
                    SUM(desarmes_certos) as total_desarmes_certos,
                    SUM(desarmes_errados) as total_desarmes_errados,
                    SUM(defesas) as total_defesas,
                    SUM(gols_sofridos) as total_gols_sofridos,
                    SUM(finalizacoes_certas) as total_finalizacoes_certas,
                    SUM(finalizacoes_erradas) as total_finalizacoes_erradas,
                    SUM(tempo_jogado) as total_tempo_jogado,
                    ROUND(AVG(passes_certos), 2) as media_passes_certos,
                    ROUND(AVG(chutes_certos), 2) as media_chutes_certos
                FROM estatisticas_jogadores_partida 
                WHERE jogador_id = ?
            `, [jogadorId]);

            return rows[0];
        } catch (error) {
            throw new Error('Erro ao buscar histórico do jogador: ' + error.message);
        }
    }

    static async getTimeEstatisticasPartida(partidaId) {
        try {
            const [rows] = await pool.execute(`
                SELECT 
                    SUM(gols_feitos) as total_gols,
                    SUM(passes_certos) as total_passes_certos,
                    SUM(passes_errados) as total_passes_errados,
                    SUM(chutes_certos) as total_chutes_certos,
                    SUM(chutes_errados) as total_chutes_errados,
                    SUM(desarmes_certos) as total_desarmes_certos,
                    SUM(desarmes_errados) as total_desarmes_errados,
                    SUM(defesas) as total_defesas,
                    SUM(gols_sofridos) as total_gols_sofridos,
                    SUM(finalizacoes_certas) as total_finalizacoes_certas,
                    SUM(finalizacoes_erradas) as total_finalizacoes_erradas,
                    COUNT(*) as jogadores_com_estatisticas
                FROM estatisticas_jogadores_partida 
                WHERE partida_id = ?
            `, [partidaId]);

            return rows[0];
        } catch (error) {
            throw new Error('Erro ao buscar estatísticas do time na partida: ' + error.message);
        }
    }

    static async getTimeEstatisticasGeral() {
        try {
            const [partidasStats] = await pool.execute(`
                SELECT 
                    COUNT(*) as total_partidas,
                    SUM(CASE WHEN gols_time_casa > gols_time_visitante THEN 1 ELSE 0 END) as vitorias,
                    SUM(CASE WHEN gols_time_casa < gols_time_visitante THEN 1 ELSE 0 END) as derrotas,
                    SUM(CASE WHEN gols_time_casa = gols_time_visitante THEN 1 ELSE 0 END) as empates,
                    SUM(gols_time_casa) as total_gols_feitos,
                    SUM(gols_time_visitante) as total_gols_sofridos,
                    ROUND(AVG(gols_time_casa), 2) as media_gols_por_partida
                FROM partidas 
                WHERE nome_time_casa = 'Caraguas' AND status = 'FINALIZADO'
            `);

            return partidasStats[0];
        } catch (error) {
            throw new Error('Erro ao buscar estatísticas gerais do time: ' + error.message);
        }
    }
}

export default Estatistica;