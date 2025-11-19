const express = require('express');
const router = express.Router();

const { validateName } = require('../middleware/validate');
const { computeRiskScore } = require('../services/riskEngine');
const store = require('../services/store');
const logger = require('../services/logger');

router.post('/', validateName, (req, res) => {
  try {
    const { name } = req.body;
    const result = computeRiskScore(name);

    const stored = store.storeRequest({
      client: req.get('x-api-client') || 'web',
      name_hash: result.nameHash,
      riskScore: result.riskScore,
      reason: result.reason,
      ip: req.ip || req.connection.remoteAddress
    });

    if (result.riskScore >= 60) {
      const task = store.createTriageTask({ requestId: stored.id, reason: result.reason });
      logger.info('Triage task created', { task_id: task.id, request_id: stored.id });
    }

    res.json({ riskScore: result.riskScore, reason: result.reason, requestId: stored.id });
  } catch (err) {
    logger.error('Risk route error', { err });
    res.status(500).json({ code: 'ERR_INTERNAL', message: 'Risk computation failed' });
  }
});

module.exports = router;
