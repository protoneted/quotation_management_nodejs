import mongoose from "mongoose";
export const connectDb = async() => {
try {
    await mongoose.connect(process.env.MONGODBURL);
} catch (error) {
    console.log(" mongoDB error ", error); 
    throw new Error(error);
}
}
