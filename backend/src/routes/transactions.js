const express = require('express');
const { body, validationResult } = require('express-validator');
const ctrl = require('../controllers/transactionsController');
const router = express.Router();

const validate = [
  body('type').isIn(['income','expense']).withMessage('type must be income or expense'),
  body('amount').isNumeric().withMessage('amount must be a number'),
  body('date').isISO8601().toDate().withMessage('date must be a valid date')
];

router.post('/', validate, (req,res,next)=>{
  const errors = validationResult(req);
  if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
}, ctrl.createTransaction);

router.get('/', ctrl.getTransactions);
router.get('/:id', ctrl.getTransaction);
router.put('/:id', validate, (req,res,next)=>{
  const errors = validationResult(req);
  if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
}, ctrl.updateTransaction);
router.delete('/:id', ctrl.deleteTransaction);

module.exports = router;