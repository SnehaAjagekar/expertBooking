const express = require('express');
const { listExperts, getExpert } = require('../controllers/expertsController');

const router = express.Router();

router.get('/', listExperts);
router.get('/:id', getExpert);

module.exports = router;
