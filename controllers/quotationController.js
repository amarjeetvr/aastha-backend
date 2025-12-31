const Quotation = require('../models/Quotation');

// @desc    Create new quotation
// @route   POST /api/quotations
// @access  Private (User role only)
exports.createQuotation = async (req, res) => {
  try {
    // Add user ID to quotation data
    req.body.userId = req.user._id;

    // Handle file uploads
    if (req.files) {
      if (req.files.reportsUpload) {
        req.body.reportsUpload = req.files.reportsUpload.map(file => file.path);
      }
      if (req.files.insuranceReportsUpload) {
        req.body.insuranceReportsUpload = req.files.insuranceReportsUpload.map(file => file.path);
      }
    }

    const quotation = await Quotation.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Quotation created successfully',
      data: quotation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating quotation',
      error: error.message
    });
  }
};

// @desc    Get all quotations
// @route   GET /api/quotations
// @access  Private
exports.getAllQuotations = async (req, res) => {
  try {
    let query = {};

    // If user is not admin, show only their quotations
    if (req.user.role === 'User') {
      query.userId = req.user._id;
    }

    const quotations = await Quotation.find(query)
      .populate('userId', 'fullName email mobileNumber role')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: quotations.length,
      data: quotations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching quotations',
      error: error.message
    });
  }
};

// @desc    Get single quotation by ID
// @route   GET /api/quotations/:id
// @access  Private
exports.getQuotationById = async (req, res) => {
  try {
    const quotation = await Quotation.findById(req.params.id)
      .populate('userId', 'fullName email mobileNumber role');

    if (!quotation) {
      return res.status(404).json({
        success: false,
        message: 'Quotation not found'
      });
    }

    // Check if user is authorized to view this quotation
    if (req.user.role === 'User' && quotation.userId._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this quotation'
      });
    }

    res.status(200).json({
      success: true,
      data: quotation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching quotation',
      error: error.message
    });
  }
};

// @desc    Get quotations by user ID
// @route   GET /api/quotations/user/:userId
// @access  Private
exports.getQuotationsByUserId = async (req, res) => {
  try {
    // Check authorization
    if (req.user.role === 'User' && req.params.userId !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access these quotations'
      });
    }

    const quotations = await Quotation.find({ userId: req.params.userId })
      .populate('userId', 'fullName email mobileNumber role')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: quotations.length,
      data: quotations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching quotations',
      error: error.message
    });
  }
};

// @desc    Update quotation
// @route   PUT /api/quotations/:id
// @access  Private
exports.updateQuotation = async (req, res) => {
  try {
    let quotation = await Quotation.findById(req.params.id);

    if (!quotation) {
      return res.status(404).json({
        success: false,
        message: 'Quotation not found'
      });
    }

    // Check if user is authorized to update this quotation
    if (req.user.role === 'User' && quotation.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this quotation'
      });
    }

    // Handle file uploads
    if (req.files) {
      if (req.files.reportsUpload) {
        req.body.reportsUpload = [
          ...(quotation.reportsUpload || []),
          ...req.files.reportsUpload.map(file => file.path)
        ];
      }
      if (req.files.insuranceReportsUpload) {
        req.body.insuranceReportsUpload = [
          ...(quotation.insuranceReportsUpload || []),
          ...req.files.insuranceReportsUpload.map(file => file.path)
        ];
      }
    }

    quotation = await Quotation.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('userId', 'fullName email mobileNumber role');

    res.status(200).json({
      success: true,
      message: 'Quotation updated successfully',
      data: quotation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating quotation',
      error: error.message
    });
  }
};

// @desc    Delete quotation
// @route   DELETE /api/quotations/:id
// @access  Private
exports.deleteQuotation = async (req, res) => {
  try {
    const quotation = await Quotation.findById(req.params.id);

    if (!quotation) {
      return res.status(404).json({
        success: false,
        message: 'Quotation not found'
      });
    }

    // Check if user is authorized to delete this quotation
    if (req.user.role === 'User' && quotation.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this quotation'
      });
    }

    await quotation.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Quotation deleted successfully',
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting quotation',
      error: error.message
    });
  }
};
