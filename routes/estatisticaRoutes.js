import express from 'express';
import { 
    updateJogadorEstatistica,
    getJogadorHistorico,
    getTimeEstatisticasPartida,
    getTimeEstatisticasGeral
} from '../controllers/estatisticaController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Todas as rotas de estatísticas são protegidas
router.use(authenticateToken);

// PATCH /partidas/:partidaId/jogadores/:jogadorId
router.patch('/partidas/:partidaId/jogadores/:jogadorId', updateJogadorEstatistica);

// GET /analises/jogadores/:jogadorId
router.get('/analises/jogadores/:jogadorId', getJogadorHistorico);

// GET /analises/partidas/:partidaId/time
router.get('/analises/partidas/:partidaId/time', getTimeEstatisticasPartida);

// GET /analises/time/geral
router.get('/analises/time/geral', getTimeEstatisticasGeral);

export default router;