import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullname: {
    type: String,
    required: true,
  },
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
  },
  phone: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  photo: {
    type: String,
  },
  placeOfBirth: { type: String, default: 'Western Area Urban' },
  country: { type: String, default: 'Sierra Leone' },
  city: { type: String, required: true },
  role: {
    type: String,
    enum: ['admin', 'user', 'manager', 'accountant', 'sudo'],
    default: 'user',
  },
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active',
  },
  accountant: { type: Boolean, default: false },
  sudo: { type: Boolean, default: false },
  manager: { type: Boolean, default: false },

  /* -------------------- SECURITY -------------------- */
  twoFactorSecret: String,
  twoFactorEnabled: { type: Boolean, default: false },

  /* -------------------- VERIFICATION -------------------- */
  isPhoneVerified: { type: Boolean, default: false }, // OTP verified
  isKycVerified: { type: Boolean, default: false },   // Admin-approved KYC

  otpCode: { type: String }, // store hashed OTP temporarily
  otpExpiresAt: { type: Date },

  kycDocuments: {
    idType: { type: String, enum: ['NIN', 'Passport', 'Voter ID', 'Driver License', 'Other'], default: 'Other' },
    idNumber: { type: String },
    idFrontImage: { type: String },  // URL of front image
    idBackImage: { type: String },   // URL of back image
    selfieImage: { type: String },   // Selfie for face match
    submittedAt: { type: Date },
    reviewedAt: { type: Date },
    reviewStatus: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    adminComment: { type: String },
  },

  /* -------------------- LOGIN TRACKING -------------------- */
  lastLoginIP: String,
  lastLoginDevice: String,
  lastLoginCountry: String,
  loginHistory: [
    {
      ip: String,
      device: String,
      country: String,
      date: { type: Date, default: Date.now },
    },
  ],

  /* -------------------- MESSAGING -------------------- */
  messages: [
    {
      senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'users' },
      message: String,
      link: String,
      date: { type: Date, default: Date.now },
      replies: [
        {
          senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'users' },
          replyMessage: String,
          date: { type: Date, default: Date.now },
        },
      ],
    },
  ],

  communities: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Community',
    },
  ],

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
}, {
  timestamps: true,
});

const User = mongoose.model('users', userSchema);
export default User;
