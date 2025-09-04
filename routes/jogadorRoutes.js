import express from 'express';
import { createJogador, getAllJogadores } from '../controllers/jogadorController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Todas as rotas de jogadores são protegidas
router.use(authenticateToken);

// POST /jogadores
router.post('/', createJogador);

// GET /jogadores
router.get('/', getAllJogadores);

export default router;