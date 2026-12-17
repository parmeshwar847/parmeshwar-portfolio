
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Admin from "./models/Admin.js";

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    const existingAdmin = await Admin.findOne();

    if (existingAdmin) {
      console.log("Admin already exists!");
      return;
    }

    const username = process.env.ADMIN_USERNAME;
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!username || !email || !password) {
      throw new Error("Add ADMIN_USERNAME, ADMIN_EMAIL and ADMIN_PASSWORD in .env");
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await Admin.create({
      username,
      email,
      password: hashedPassword,
    });

    console.log("Admin created successfully!");
  } catch (error) {
    console.error("Admin Creation Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
