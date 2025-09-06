import {userModel} from "../models/userModel.js"
import bcrypt from 'bcryptjs';

export const getAllUsers = async (req, res) => {
    try {
        const {isActive = true} = req.query

        const users = await userModel.find({
            $or: [
                {companyId: req.user.id},
                {_id: req.user.id}
            ], active: isActive
        })
        res.status(200).json(users)
    } catch (error) {
        res.status(500).json({message: 'Fetch Employee failed', error: err.message});

    }

}

export const getUserById = async (req, res) => {
    try {
        const {id} = req.params;
        const user = await userModel.find({_id: id});
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({message: 'Fetch Employee by ID failed', error: err.message});

    }

}

export const updateUserById = async (req, res) => {
    try {
        const {id} = req.params;
        const {fname, lname, email, address, mobileNo, companyId} = req?.body;
        const user = await userModel.updateOne({_id: id}, {
            $set: {
                fullName: `${fname} ${lname}`,
                email,
                address,
                mobileNo,
                companyId,
            }
        });
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({message: 'Update Employee failed', error: err.message});

    }

}

export const deleteUserById = async (req, res) => {
    try {
        const {id} = req.params;
        const user = await userModel.updateOne({_id: id}, {
            $set: {
                active: false
            }
        });
        res.status(200).json(user)
    } catch (err) {
        res.status(500).json({message: 'Delete Employee failed', error: err.message});
    }

}

export const createUser = async (req, res) => {
    try {
        const {fname, lname, email, password, address, mobileNo} = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const newuser = new userModel({
            fullName: `${fname} ${lname}`,
            email,
            password: hashedPassword,
            address,
            mobileNo,
            companyId: req.user.id,
        });
        await newuser.save();
        return res.status(201).json({message: 'Employee added successfully'});
    } catch (err) {
        res.status(500).json({message: 'Add Employee failed', error: err.message});
    }
}