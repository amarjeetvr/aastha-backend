const mongoose = require('mongoose');

const quotationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required']
  },
  
  // Section 1: Personal Information
  quotationFor: {
    type: String,
    required: true,
    trim: true
  },
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  dateOfBirth: {
    type: Date,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: true
  },
  contactNumber: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  address: {
    type: String,
    required: true,
    trim: true
  },
  city: {
    type: String,
    required: true,
    trim: true
  },
  pinCode: {
    type: String,
    required: true,
    trim: true
  },
  state: {
    type: String,
    required: true,
    trim: true
  },
  country: {
    type: String,
    required: true,
    trim: true
  },
  
  // Section 2: Treatment
  bloodPressure: {
    type: String,
    trim: true
  },
  height: {
    type: String,
    trim: true
  },
  weight: {
    type: String,
    trim: true
  },
  allergies: {
    type: String,
    trim: true
  },
  diabetes: {
    type: String,
    trim: true
  },
  hypertension: {
    type: String,
    trim: true
  },
  spO2: {
    type: String,
    trim: true
  },
  temperature: {
    type: String,
    trim: true
  },
  
  // Section 3: Reports
  reportsUpload: [{
    type: String  // File paths or URLs
  }],
  
  // Section 4: Preference
  preferredDoctor: {
    type: String,
    trim: true
  },
  sampleCollection: {
    type: String,
    enum: ['Home', 'Lab'],
    default: 'Lab'
  },
  medicineDelivery: {
    type: String,
    enum: ['Home', 'OTC'],
    default: 'OTC'
  },
  treatmentQuotation: {
    type: String,
    trim: true
  },
  symptoms: {
    type: String,
    trim: true
  },
  urgency: {
    type: String,
    enum: ['Urgent', 'Normal', 'Critical'],
    default: 'Normal'
  },
  
  // Section 5: Insurance
  policyNumber: {
    type: String,
    trim: true
  },
  policyHolderName: {
    type: String,
    trim: true
  },
  insuranceReportsUpload: [{
    type: String  // File paths or URLs
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Quotation', quotationSchema);
