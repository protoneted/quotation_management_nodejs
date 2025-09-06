import mongoose from "mongoose";
/*
{
  "fullName": "Rajesh Sharma",
  "email": "rajesh.sharma@solartek.in",
  "password": "SecurePass123!",
  "address": "B-42, Solar Nagar, Pune",
  "mobileNo": "9876543210",
  "role": "admin",
  "companyDetails": {
    "name": "SolarTek Solutions",
    "owner": "Rajesh Sharma",
    "email": "info@solartek.in",
    "mobile": "9876543210",
    "gstNo": "27ABCDE1234F1Z5",
    "officeAddress": "2nd Floor, Tech Park, Pune",
    "logoUrl": "https://solartek.in/logo.png"
  },

  "companyId": ;
  "active": true
}
*/

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        // required: true
    },
    email: {
        type: String,
        unique: true,
        // required: true,
    },
    password: {
        type: String,
        // required: true,
    },
    address: {
        type: String,
    },
    mobileNo: {
        type: String,
        // required: true,
    },
    companyId: {
        type: mongoose.Schema.Types.ObjectId, ref: 'users',
        unique: true,
    }, // Admin's ID
    companyDetails: {
        name: String,
        owner: String,
        email: String,
        mobile: String,
        gstNo: String,
        officeAddress: String,
        logoUrl: String,
    },
    role: {type: String, enum: ['admin', 'employee'], default: 'employee'},
    active: {
        type: Boolean,
        default: true,
    },
    token: String,
}, {timestamps: true});

export const userModel = mongoose.model("users", userSchema);
