import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import rootRoutes from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';
import { apiLimiter } from './middleware/rateLimit.js';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

dotenv.config();

const server = express();

const PORT = process.env.PORT || 3000;

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Backend 2025',
      version: '1.0.0',
      description: 'Documentação da API do backend',
    },
  },
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

server.use(cors());
server.use(helmet());
server.use(express.json());
server.use(express.urlencoded({ extended: true }));
server.use(apiLimiter);
server.use("/api", rootRoutes);
server.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

server.get("/", (req, res)=>{
    res.status(200).send("Primeira rota do backend");
});

server.use(errorHandler);

server.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`);
});