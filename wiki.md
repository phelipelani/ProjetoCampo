# Project Summary
The "Status Jogador de Campo" project is a backend API designed for managing football player statistics and match data. It serves as a robust and scalable solution for tracking player performance, managing matches, and providing analytical insights for teams and players.

# Project Module Description
The project consists of the following functional modules:
- **Authentication**: Manages admin login and token generation.
- **Player Management**: Handles creation and retrieval of player data.
- **Match Management**: Manages match scheduling, player convocations, and lineups.
- **Statistics Tracking**: Updates and retrieves player statistics during matches.
- **Analytics**: Provides historical and real-time statistical analysis of players and teams.

# Directory Tree
```
.
├── README.md                      # Project documentation
├── config/
│   └── database.js               # Database connection configuration
├── controllers/
│   ├── authController.js         # Authentication logic
│   ├── estatisticaController.js   # Statistics management logic
│   ├── jogadorController.js       # Player management logic
│   └── partidaController.js       # Match management logic
├── database/
│   └── schema.sql                # SQL schema for the database
├── middleware/
│   └── auth.js                   # JWT authentication middleware
├── models/
│   ├── Administrador.js          # Admin user model
│   ├── Estatistica.js            # Statistics model
│   ├── Jogador.js                # Player model
│   └── Partida.js                # Match model
├── routes/
│   ├── authRoutes.js             # Authentication routes
│   ├── estatisticaRoutes.js       # Statistics routes
│   ├── jogadorRoutes.js           # Player routes
│   └── partidaRoutes.js           # Match routes
├── server.js                     # Main server file
├── todo.md                       # Development TODO list
└── uploads/                      # Directory for uploaded files
```

# File Description Inventory
- **README.md**: Documentation for the project, including setup and usage instructions.
- **config/database.js**: Configuration for connecting to the MySQL database.
- **controllers/**: Contains the logic for handling requests related to authentication, players, matches, and statistics.
- **database/schema.sql**: SQL script to create the necessary database structure.
- **middleware/auth.js**: Middleware for handling JWT authentication.
- **models/**: Defines the data models for administrators, players, matches, and statistics.
- **routes/**: Defines the API endpoints for authentication, players, matches, and statistics.
- **server.js**: The entry point for the application, setting up the server and routes.
- **todo.md**: A list of tasks completed and pending for the project.
- **uploads/**: Directory for storing uploaded files.

# Technology Stack
- **Node.js**: JavaScript runtime for server-side development.
- **Express.js**: Web framework for building APIs.
- **MySQL**: Relational database management system.
- **JWT**: Token-based authentication.
- **Yup**: Data validation library.
- **bcryptjs**: Library for hashing passwords.

# Usage
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd status-jogador-campo-backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Edit the `.env` file with your configurations.

4. Set up the database:
   ```bash
   mysql -u root -p < database/schema.sql
   ```

5. Start the server:
   ```bash
   npm run dev   # For development
   npm start     # For production
   ```
