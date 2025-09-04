import express from 'express';
import { 
    createPartida, 
    getAllPartidas, 
    getPartidaById, 
    addConvocados, 
    updateEscalacao 
} from '../controllers/partidaController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Todas as rotas de partidas são protegidas
router.use(authenticateToken);

// POST /partidas
router.post('/', createPartida);

// GET /partidas
router.get('/', getAllPartidas);

// GET /partidas/:id
router.get('/:id', getPartidaById);

// POST /partidas/:partidaId/convocados
router.post('/:partidaId/convocados', addConvocados);

// PUT /partidas/:partidaId/escalacao
router.put('/:partidaId/escalacao', updateEscalacao);

export default router;