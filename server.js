import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { testConnection } from './config/database.js';

// Import routes
import authRoutes from './routes/authRoutes.js';
import jogadorRoutes from './routes/jogadorRoutes.js';
import partidaRoutes from './routes/partidaRoutes.js';
import estatisticaRoutes from './routes/estatisticaRoutes.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Routes
app.use('/autenticacao', authRoutes);
app.use('/jogadores', jogadorRoutes);
app.use('/partidas', partidaRoutes);
app.use('/', estatisticaRoutes); // Para as rotas de estatísticas que começam com /partidas e /analises

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'Status Jogador de Campo API está funcionando',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint não encontrado'
    });
});

// Global error handler
app.use((error, req, res, next) => {
    console.error('Error:', error);
    res.status(500).json({
        success: false,
        message: 'Erro interno do servidor'
    });
});

// Start server
const startServer = async () => {
    try {
        // Test database connection
        await testConnection();
        
        app.listen(PORT, () => {
            console.log('🚀 Status Jogador de Campo API');
            console.log(`📡 Servidor rodando na porta ${PORT}`);
            console.log(`🌐 URL: http://localhost:${PORT}`);
            console.log(`🏥 Health Check: http://localhost:${PORT}/health`);
            console.log('📋 Endpoints disponíveis:');
            console.log('   POST /autenticacao/login');
            console.log('   POST /jogadores');
            console.log('   GET  /jogadores');
            console.log('   POST /partidas');
            console.log('   GET  /partidas');
            console.log('   GET  /partidas/:id');
            console.log('   POST /partidas/:partidaId/convocados');
            console.log('   PUT  /partidas/:partidaId/escalacao');
            console.log('   PATCH /partidas/:partidaId/jogadores/:jogadorId');
            console.log('   GET  /analises/jogadores/:jogadorId');
            console.log('   GET  /analises/partidas/:partidaId/time');
            console.log('   GET  /analises/time/geral');
        });
    } catch (error) {
        console.error('❌ Falha ao iniciar o servidor:', error);
        process.exit(1);
    }
};

startServer();

export default app;