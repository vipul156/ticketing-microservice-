import express, { type Request, type Response } from "express";
import { body } from "express-validator";
import { BadRequestError, validateRequest } from "@ticketing156/common";
import { User } from "../models/users.js";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/api/users/signup", [
    body("email")
        .isEmail()
        .withMessage("Email must be valid"),
    body("password")
        .trim()
        .isLength({ min: 4, max: 20 })
        .withMessage("Password must be between 4 and 20 characters")
], validateRequest,
async(req: Request, res: Response) => {
    
    const { email, password } = req.body;

    const emailExists = await User.findOne({ email });
    if (emailExists) {
        throw new BadRequestError("Email already in use");
    }
    
    const user = User.build({ email, password });
    await user.save();
    
    // Generate JWT
    const userJwt = jwt.sign({
        id: user.id,
        email: user.email
    }, process.env.JWT_KEY!);
    
    // Store it on session object
    req.session = {
        jwt: userJwt
    };
    
    res.status(201).send(user);
});

export { router as signupRouter };