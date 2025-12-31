const express = require('express');
const router = express.Router();
const {
  createQuotation,
  getAllQuotations,
  getQuotationById,
  getQuotationsByUserId,
  updateQuotation,
  deleteQuotation
} = require('../controllers/quotationController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../config/multer');

// Configure multer for multiple file uploads
const uploadFields = upload.fields([
  { name: 'reportsUpload', maxCount: 10 },
  { name: 'insuranceReportsUpload', maxCount: 10 }
]);

// All routes require authentication
router.use(protect);

// Create quotation - Only Users can create
router.post('/', authorize('User'), uploadFields, createQuotation);

// Get all quotations
router.get('/', getAllQuotations);

// Get quotations by user ID
router.get('/user/:userId', getQuotationsByUserId);

// Get single quotation by ID
router.get('/:id', getQuotationById);

// Update quotation
router.put('/:id', uploadFields, updateQuotation);

// Delete quotation
router.delete('/:id', deleteQuotation);

module.exports = router;
