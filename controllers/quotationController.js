import {quotationModel} from '../models/quotationModel.js';


export const getAllQuotations = async (req, res) => {
  try {
    const quotations = await quotationModel.find({
      $or: [
        {companyId: req.user.id},
        {employeeId: req.user.id}
      ]
    })
    res.status(200).json({quotations, message: 'Fetch quotations successful'})
  } catch (error) {
    res.status(500).json({message: 'Fetch quotations failed', error: err.message});

  }
}

export const createQuotation = async (req, res) => {
  const {
    customerName,
    customerAddress,
    customerEmail,
    customerMobile,
    customerType,
    panelDetails,
    inverterDetails,
    currentPhase,
    meterCharge,
    structureCharge,
    gstPercentage,
    priceInfo,
  } = req.body;

  const quotation = new quotationModel({
    employeeId: req.user.id,
    companyId: req.user.companyId,
    customerName,
    customerAddress,
    customerEmail,
    customerMobile,
    customerType,
    panelDetails,
    inverterDetails,
    currentPhase,
    meterCharge,
    structureCharge,
    gstPercentage,
    priceInfo,
  });

  await quotation.save();
  res.status(201).json({message: 'quotation logged successfully'});
};

export const updateQuotation = async (req, res) => {
  try {
    const {id} = req.params;
    const {mode = ""} = req?.query;
    const {status = "init", reason, amount = 0} = req?.body ?? {};
    let updatedKey;
    switch (mode) {
      case "s":
        if (status === "cancled") {
          updatedKey = {
            $set: {
              status,
              cancledReason: reason
            }
          }
        } else {
          updatedKey = {
            $set: {
              status
            }
          }
        }
        break;
      case "a":
        updatedKey = {
          $set: {
            "priceInfo.paidAmount": amount
          }
        }
        break;
      default:

        updatedKey = false;
        break;
    }
    if (updatedKey) {
      const quotation = await quotationModel.updateOne({_id: id}, updatedKey);
      res.status(200).json({message: 'quotation updated successfully', quotation})
    } else {
      res.status(401).json({message: 'quotation update failed'});
    }
  } catch (err) {
    res.status(500).json({message: 'quotation update failed', error: err.message});
  }
};

export const deleteQuotation = async (req, res) => {
  try {
    const {id} = req.params;
    const result = await quotationModel.deleteOne({_id: id});
    res.status(200).json({message: 'quotation deleted successfully', result})

  } catch (err) {
    res.status(500).json({message: 'quotation delete failed', error: err.message});

  }
}
