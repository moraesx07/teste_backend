import express from 'express';
import { authenticateToken } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validateMiddleware.js';
import { getConfiguracoes, createConfiguracao, updateConfiguracao, deleteConfiguracao } from '../controllers/configuracoesUsuarioController.js';
import { ConfiguracaoUsuarioSchema } from '../controllers/configuracoesUsuarioController.js';

const router = express.Router();

router.get('/configuracoes-usuario', authenticateToken, getConfiguracoes);
router.post('/configuracoes-usuario', authenticateToken, validate(ConfiguracaoUsuarioSchema), createConfiguracao);
router.patch('/configuracoes-usuario/:id', authenticateToken, validate(ConfiguracaoUsuarioSchema), updateConfiguracao);
router.delete('/configuracoes-usuario/:id', authenticateToken, deleteConfiguracao);

export default router;