import {userModel} from '../models/userModel.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
// import admin from '../config/firebase.js';

export const registerAdmin = async (req, res) => {
  try {
    const {fullName, email, password, address, mobileNo, companyDetails} = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);
    const newAdmin = new userModel({
      fullName,
      email,
      password: hashedPassword,
      address,
      mobileNo,
      role: 'admin',
      companyDetails
    });

    await newAdmin.save();
    return res.status(201).json({message: 'Admin registered successfully'});
  } catch (err) {
    return res.status(500).json({message: 'Admin registered failed', error: err.message});
  }

};

export const loginWithPass = async (req, res) => {
  try {
    const {userId, password} = req.body;
    const user = await userModel.findOne({$or: [{mobileNo: userId}, {email: userId}]}).select("password _id role companyId")
    if (!user) {
      return res.status(401).json({message: 'Invalid userId.'});
    }
    const isCorrectPassWord = bcrypt.compare(password, user.password);
    const {_id, role, companyId} = user;
    if (isCorrectPassWord) {
      const token = jwt.sign({id: _id, role: role, companyId: role === 'admin' ? _id : companyId}, process.env.JWT_SECRET, {expiresIn: '15 M'});
      const refreshToken = jwt.sign({id: _id}, process.env.JWT_REFRESH_SECRET, {expiresIn: '7 D'});
      user.token = refreshToken;
      await user.save();
      return res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      }).status(200).json({token});
    }
    return res.status(401).json({message: 'Incorrect Password.'});
  } catch (err) {
    return res.status(500).json({message: 'login failed', error: err.message});

  }

};

export const logOut = async (req, res) => {
  try {
    const user = await userModel.findOne({_id: req.user.id}).select("token");
    user.token = null;
    user.save();
    return res.clearCookie('refreshToken').json({message: 'Logged out successfully'});
  } catch (error) {
    return res.status(500).json({message: 'interanal server error.'});
  }
}

export const refreshToken = async (req, res) => {
  const oldRefreshToken = req.cookies.refreshToken;

  if (!oldRefreshToken) {return res.status(401).json({message: "no refresh token"})}

  try {
    const decodedRfToken = jwt.verify(oldRefreshToken, process.env.JWT_REFRESH_SECRET);
    const user = await userModel.findById(decodedRfToken.id).select("_id role companyId token");
    if (!user || user.token !== oldRefreshToken) {
      return res.status(403).json({message: 'Invalid refresh token'});
    }
    const {_id, role, companyId} = user;
    const newToken = jwt.sign({id: _id, role: role, companyId: role === 'admin' ? _id : companyId}, process.env.JWT_SECRET, {expiresIn: '15 M'});

    const rfTokenAge = Date.now() - oldRefreshToken.iat;

    if (rfTokenAge > 6 * 60 * 60 * 1000) {
      const refreshToken = jwt.sign({id: _id}, process.env.JWT_REFRESH_SECRET, {expiresIn: '7 D'});
      user.token = refreshToken;
      await user.save();

      return res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      }).status(200).json({accessToken: newToken, rotated: true});

    } else {
      return res.status(200).json({accessToken: newToken, rotated: false});
    }

  } catch (error) {
    return res.status(401).json({message: "invalid refresh token"})
  }
}

export const verifyOTP = async (req, res) => {
  //   const {firebaseToken} = req.body;
  try {
    // const decoded = await admin.auth().verifyIdToken(firebaseToken);
    // const user = await userModel.findOne({mobileNumber: decoded.phone_number});
    // if (!user) return res.status(404).json({message: 'User not found'});

    const token = jwt.sign({id: _id, role: role, companyId: role === 'admin' ? _id : companyId}, process.env.JWT_SECRET, {expiresIn: '48 H'});
    return res.status(200).json({token});
  } catch (err) {
    return res.status(400).json({message: 'Invalid OTP token', error: err.message});
  }
};
