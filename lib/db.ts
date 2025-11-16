import mongoose from "mongoose";

export const connectToDB = async () => {
  try {
    mongoose.connect(process.env.MONGODB_URL as string);
    console.log("connect to mongoDB");
  } catch (error) {
    console.log(error);
  }
};
