import express from "express";
import { body } from "express-validator";
import { validateRequest, BadRequestError } from "@ticketing156/common";
import { User } from "../models/users.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/api/users/signin",[
    body("email")
        .isEmail()
        .withMessage("Email must be valid"),
    body("password")
        .trim()
        .notEmpty()
        .withMessage("Password is required")
], 
validateRequest,
async(req: express.Request, res: express.Response) => {
    const { email, password } = req.body;
    const emailExists = await User.findOne({ email });
    if (!emailExists) {
        throw new BadRequestError("Invalid credentials");
    }

    const passwordMatch = await bcrypt.compare(password, emailExists.password);
    if (!passwordMatch) {
        throw new BadRequestError("Invalid credentials");
    }

    // Generate JWT
    const userJwt = jwt.sign({
        id: emailExists.id,
        email: emailExists.email
    }, process.env.JWT_KEY!);

    // Store it on session object
    req.session = {
        jwt: userJwt
    };

    res.status(200).send(emailExists);
});

export { router as signinRouter };