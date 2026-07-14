import { RequestHandler, Response } from "express";
import { LoginPayload, RegisterPayload } from "../types/auth.types";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { configDotenv } from "dotenv";
import { User } from "../models/user.model";
import { generateToken } from "../utils/generateToken";
import { COOKIE_NAME, cookieOptions } from "../utils/cookieOptions";


configDotenv();




const loginUser: RequestHandler = async (req, res) => {
   const { email, password } = req.body as LoginPayload;


   try {
      //Check if user with email exists
      const user = await User.findOne({ where: { email } });
      if (!user) {
         return res.status(400).json({ message: "User not found" });
      }

      //Check if passwords match
      const isMatch = await bcrypt.compare(
         password,
         user.getDataValue("password")
      );
      if (!isMatch) {
         return res.status(400).json({ message: "Incorrect password" });
      }

      const token = generateToken(user.id)

      res.cookie(COOKIE_NAME, token, cookieOptions);
      res.status(200).json({ message: "Login successful" });
   } catch (err) {
      console.error("Login error:", err);
      return res.status(500).json({
         message: "Something went wrong",
      });
   }
};

const createAccount: RequestHandler = async (req, res) => {
   const { firstname, lastname, email, password, username } =
      req.body as RegisterPayload;

   if (!firstname || !lastname || !email || !password) {
      return res.status(400).json({
         message: "All input field are required",
      });
   }

   try {
      const emailTaken = await User.findOne({
         where: {
            email,
         },
      });
      if (emailTaken) {
         return res.status(400).json({
            message: "Email already taken",
         });
      }

      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      const user = await User.create({
         email,
         username,
         password: hashedPassword,
      });

      const token = generateToken(user.id)

      res.cookie(COOKIE_NAME, token, cookieOptions);
      res.status(200).json({ message: "Welcome to Livora" });
   } catch (error) {
      return res.status(504).json({
         message: "Failed to create account",
      });
   }
};

const logout: RequestHandler = async (req, res) => {
   res.clearCookie(COOKIE_NAME, cookieOptions);
   res.json({ message: "Logged out" });
};

export { loginUser, createAccount, logout };
