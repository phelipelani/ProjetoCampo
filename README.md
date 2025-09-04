# Status Jogador de Campo - Backend API

API RESTful para gerenciamento de partidas e estatísticas de jogadores de futebol.

## 🚀 Tecnologias

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **MySQL** - Banco de dados
- **JWT** - Autenticação
- **Yup** - Validação de dados
- **bcryptjs** - Hash de senhas

## 📋 Pré-requisitos

- Node.js (versão 16 ou superior)
- MySQL (versão 8 ou superior)
- npm ou yarn

## 🛠️ Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd status-jogador-campo-backend
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=status_jogador_campo
JWT_SECRET=seu_jwt_secret_super_seguro
JWT_EXPIRES_IN=24h
PORT=3000
```

4. Configure o banco de dados:
```bash
# Execute o script SQL no seu MySQL
mysql -u root -p < database/schema.sql
```

5. Inicie o servidor:
```bash
# Desenvolvimento
npm run dev

# Produção
npm start
```

## 📚 Documentação da API

### Autenticação

#### POST `/autenticacao/login`
Autentica um administrador e retorna um token JWT.

**Body:**
```json
{
  "nome_usuario": "admin",
  "senha": "admin123"
}
```

**Resposta:**
```json
{
  "success": true,
  "message": "Login realizado com sucesso",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "admin": {
      "id": 1,
      "nome_usuario": "admin"
    }
  }
}
```

### Jogadores (Rotas Protegidas)

#### POST `/jogadores`
Cria um novo jogador.

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "nome": "João Silva"
}
```

#### GET `/jogadores`
Lista todos os jogadores.

**Headers:**
```
Authorization: Bearer <token>
```

### Partidas (Rotas Protegidas)

#### POST `/partidas`
Agenda uma nova partida.

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "data_partida": "2024-01-15T15:00:00",
  "nome_time_visitante": "São Paulo FC",
  "nome_time_casa": "Caraguas"
}
```

#### GET `/partidas`
Lista todas as partidas.

#### GET `/partidas/:id`
Detalhes de uma partida específica.

#### POST `/partidas/:partidaId/convocados`
Adiciona jogadores convocados a partir de uma lista de texto.

**Body:**
```json
{
  "jogadores_texto": "João Silva\nPedro Santos\nCarlos Oliveira"
}
```

#### PUT `/partidas/:partidaId/escalacao`
Define quem é titular e reserva.

**Body:**
```json
[
  { "jogadorId": 1, "eh_titular": true },
  { "jogadorId": 2, "eh_titular": false }
]
```

### Estatísticas (Rotas Protegidas)

#### PATCH `/partidas/:partidaId/jogadores/:jogadorId`
Atualiza estatísticas de um jogador durante a partida.

**Body:**
```json
{
  "estatistica": "gols_feitos",
  "operacao": "incrementar"
}
```

**Estatísticas disponíveis:**
- `chutes_certos`, `chutes_errados`
- `passes_certos`, `passes_errados`
- `desarmes_certos`, `desarmes_errados`
- `gols_feitos`, `gols_sofridos`
- `defesas`
- `finalizacoes_certas`, `finalizacoes_erradas`
- `tempo_jogado`

#### GET `/analises/jogadores/:jogadorId`
Retorna o histórico completo de um jogador.

#### GET `/analises/partidas/:partidaId/time`
Retorna as estatísticas compiladas do time para uma partida específica.

#### GET `/analises/time/geral`
Retorna as estatísticas gerais do time principal (Caraguas).

## 🗄️ Estrutura do Banco de Dados

### Tabelas

- **administradores** - Usuários administrativos
- **jogadores** - Cadastro de jogadores
- **partidas** - Informações das partidas
- **partidas_jogadores** - Relação entre partidas e jogadores convocados
- **estatisticas_jogadores_partida** - Estatísticas detalhadas por jogador/partida

## 🔒 Autenticação

Todas as rotas (exceto `/autenticacao/login` e `/health`) requerem autenticação JWT.

Inclua o token no header:
```
Authorization: Bearer <seu_token_jwt>
```

## 🏥 Health Check

GET `/health` - Verifica se a API está funcionando.

## 📝 Logs

O servidor registra todas as requisições com timestamp, método HTTP e caminho.

## 🚀 Deploy

Para deploy em produção:

1. Configure as variáveis de ambiente adequadas
2. Use um gerenciador de processos como PM2
3. Configure um proxy reverso (nginx)
4. Use HTTPS em produção

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença ISC.