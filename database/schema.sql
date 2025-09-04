-- Status Jogador de Campo Database Schema
-- Execute this script to create the database structure

CREATE DATABASE IF NOT EXISTS status_jogador_campo;
USE status_jogador_campo;

-- Tabela: administradores
CREATE TABLE administradores (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome_usuario VARCHAR(50) UNIQUE NOT NULL,
    senha_hash VARCHAR(255) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela: jogadores
CREATE TABLE jogadores (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) UNIQUE NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela: partidas
CREATE TABLE partidas (
    id INT PRIMARY KEY AUTO_INCREMENT,
    data_partida DATETIME NOT NULL,
    nome_time_casa VARCHAR(100) NOT NULL DEFAULT 'Caraguas',
    nome_time_visitante VARCHAR(100) NOT NULL,
    status ENUM('AGENDADO', 'EM_ANDAMENTO', 'FINALIZADO') DEFAULT 'AGENDADO',
    gols_time_casa INT DEFAULT 0,
    gols_time_visitante INT DEFAULT 0,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela: partidas_jogadores (Tabela de Junção)
CREATE TABLE partidas_jogadores (
    id INT PRIMARY KEY AUTO_INCREMENT,
    partida_id INT NOT NULL,
    jogador_id INT NOT NULL,
    eh_titular BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (partida_id) REFERENCES partidas(id) ON DELETE CASCADE,
    FOREIGN KEY (jogador_id) REFERENCES jogadores(id) ON DELETE CASCADE,
    UNIQUE KEY unique_partida_jogador (partida_id, jogador_id)
);

-- Tabela: estatisticas_jogadores_partida
CREATE TABLE estatisticas_jogadores_partida (
    id INT PRIMARY KEY AUTO_INCREMENT,
    partida_id INT NOT NULL,
    jogador_id INT NOT NULL,
    posicao VARCHAR(50) NULL,
    chutes_certos INT DEFAULT 0,
    chutes_errados INT DEFAULT 0,
    passes_certos INT DEFAULT 0,
    passes_errados INT DEFAULT 0,
    desarmes_certos INT DEFAULT 0,
    desarmes_errados INT DEFAULT 0,
    gols_feitos INT DEFAULT 0,
    gols_sofridos INT DEFAULT 0,
    defesas INT DEFAULT 0,
    finalizacoes_certas INT DEFAULT 0,
    finalizacoes_erradas INT DEFAULT 0,
    tempo_jogado INT DEFAULT 0,
    FOREIGN KEY (partida_id) REFERENCES partidas(id) ON DELETE CASCADE,
    FOREIGN KEY (jogador_id) REFERENCES jogadores(id) ON DELETE CASCADE,
    UNIQUE KEY unique_partida_jogador_stats (partida_id, jogador_id)
);

-- Inserir um administrador padrão (senha: admin123)
INSERT INTO administradores (nome_usuario, senha_hash) VALUES 
('admin', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');

-- Inserir alguns jogadores de exemplo
INSERT INTO jogadores (nome) VALUES 
('João Silva'),
('Pedro Santos'),
('Carlos Oliveira'),
('Lucas Ferreira'),
('Rafael Costa'),
('Bruno Almeida'),
('Diego Souza'),
('Thiago Lima'),
('Gabriel Rocha'),
('Felipe Martins'),
('Anderson Pereira');