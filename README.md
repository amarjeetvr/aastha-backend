# Medical Quotation Form Backend API

A comprehensive REST API for managing medical quotation forms with role-based authentication.

## Features

- ✅ User Authentication (Register, Login)
- ✅ Role-based Access Control (User, Admin, Doctor, Pharmacy, Lab)
- ✅ JWT Token Authentication
- ✅ Complete Quotation Management (CRUD Operations)
- ✅ File Upload Support (Reports & Insurance Documents)
- ✅ MongoDB Integration
- ✅ Only Users can create quotations
- ✅ Each quotation linked to authenticated user

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root directory:

```
MONGO_URI=your_mongodb_connection_string
PORT=3000
JWT_SECRET=your_secret_key
NODE_ENV=development
```

## Running the Server

```bash
npm start
```

Server will run on `http://localhost:3000`

## API Endpoints

### Authentication

#### Register User
- **POST** `/api/auth/register`
- **Body:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "mobileNumber": "1234567890",
  "password": "password123",
  "role": "User"
}
```

#### Login User
- **POST** `/api/auth/login`
- **Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
- **GET** `/api/auth/me`
- **Headers:** `Authorization: Bearer <token>`

### Quotations

#### Create Quotation (User Role Only)
- **POST** `/api/quotations`
- **Headers:** `Authorization: Bearer <token>`
- **Content-Type:** `multipart/form-data`
- **Body:** Form data with all quotation fields + files

#### Get All Quotations
- **GET** `/api/quotations`
- **Headers:** `Authorization: Bearer <token>`
- Users see only their quotations; Admins see all

#### Get Quotation by ID
- **GET** `/api/quotations/:id`
- **Headers:** `Authorization: Bearer <token>`

#### Get Quotations by User ID
- **GET** `/api/quotations/user/:userId`
- **Headers:** `Authorization: Bearer <token>`

#### Update Quotation
- **PUT** `/api/quotations/:id`
- **Headers:** `Authorization: Bearer <token>`
- **Content-Type:** `multipart/form-data`

#### Delete Quotation
- **DELETE** `/api/quotations/:id`
- **Headers:** `Authorization: Bearer <token>`

## Quotation Schema Fields

### Section 1: Personal Information
- quotationFor, fullName, dateOfBirth, age, gender
- contactNumber, email, address, city, pinCode, state, country

### Section 2: Treatment
- bloodPressure, height, weight, allergies, diabetes
- hypertension, spO2, temperature

### Section 3: Reports
- reportsUpload (Multiple files)

### Section 4: Preference
- preferredDoctor, sampleCollection (Home/Lab)
- medicineDelivery (Home/OTC), treatmentQuotation
- symptoms, urgency (Urgent/Normal/Critical)

### Section 5: Insurance
- policyNumber, policyHolderName
- insuranceReportsUpload (Multiple files)

## Testing with Postman

1. Register a user with role "User"
2. Login to get JWT token
3. Copy the token from login response
4. Add token to Authorization header: `Bearer <token>`
5. Test all quotation endpoints

## Project Structure

```
backend/
├── config/
│   └── multer.js          # File upload configuration
├── controllers/
│   ├── authController.js  # Authentication logic
│   └── quotationController.js  # Quotation CRUD logic
├── middleware/
│   └── auth.js            # JWT verification & role authorization
├── models/
│   ├── User.js            # User schema
│   └── Quotation.js       # Quotation schema
├── routes/
│   ├── auth.js            # Auth routes
│   └── quotation.js       # Quotation routes
├── uploads/               # Uploaded files storage
├── .env                   # Environment variables
├── .gitignore
├── index.js               # Main application file
└── package.json
```

## Security Features

- Password encryption using bcrypt
- JWT token-based authentication
- Role-based authorization
- Protected routes
- Account status verification
- File type validation for uploads

## Notes

- Only users with role "User" can create quotations
- All quotation operations require authentication
- Users can only access their own quotations
- Admins can view all quotations
- Uploaded files are stored in the `uploads/` directory
- Maximum file size: 10MB per file
- Supported file types: jpg, jpeg, png, pdf, doc, docx
