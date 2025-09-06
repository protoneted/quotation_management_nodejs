import mongoose from "mongoose";

/*
{
  "employeeId": req.user.id,
  "companyId": req.user.companyId
  "customerName": "Sanjay Patil",
  "customerAddress": "Plot 21, Solar Nagar, Nashik",
  "customerEmail": "sanjay.patil@example.com",
  "customerMobile": "9988776655",
  "customerType": "Residential",
  "panelDetails": {
    "brand": "Waaree",
    "qty": 10,
    "rate": 2500,
    "capacity": 540,
    "brandCharge": 1000
  },
  "inverterDetails": {
    "brand": "SMA",
    "capacity": 5,
    "brandCharge": 1500
  },
  "currentPhase": 1,
  "meterCharge": 5000,
  "structureCharge": 3000,
  "gstPercentage": 18,
  "status": "init"
}
*/

const quotationSchema = new mongoose.Schema({
    employeeId: {
        type: String,
        required: true
    },
    companyId: {
        type: String,
        required: true
    },
    customerName: {
        type: String,
        required: true
    },
    customerAddress: {
        type: String,
    },
    customerEmail: {
        type: String,
    },
    customerMobile: {
        type: String,
        required: true,
    },
    customerType: {
        type: String,
        required: true,
    },
    panelDetails: {
        brand: String,
        qty: Number,
        rate: Number,
        capacity: Number,
        brandCharge: Number,
    },
    inverterDetails: {
        brand: String,
        capacity: Number,
        brandCharge: Number,
    },
    currentPhase: {type: Number, enum: [1,3], default: 1},
    meterCharge: {
        type: Number,
    },
    structureCharge: {
        type: Number,
    },
    gstPercentage: {
        type: Number,
        default: 13.8,
    },
    priceInfo: {
        systemCost: Number,
        subsidy: Number,
        paidAmount: Number,
    },
    status: {
        type: String,
        enum: ["init","finalized","progress","done","cancled"],
        default: "init",
    },
    cancledReason: {
        type: String,
    }
}, {timestamps: true});

export const quotationModel = mongoose.model("quotation", quotationSchema);
