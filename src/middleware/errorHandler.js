import logger from '../utils/logger.js';

export function errorHandler(err, req, res, next) {
  logger.error({ message: err.message, stack: err.stack, url: req.originalUrl });
  res.status(500).json({ message: "Erro interno no servidor", error: err.message });
}
