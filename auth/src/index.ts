import express from "express";
import { currentUserRouter } from "./routes/current-user.js";
import { signinRouter } from "./routes/signin.js";
import { signoutRouter } from "./routes/signout.js";
import { signupRouter } from "./routes/signup.js";
import { errorHandler, NotFoundError } from "@ticketing156/common";
import connectDB from "./config/db.js";
import cookieSession from "cookie-session";

const app = express();
app.set('trust proxy', true);
app.use(express.json());
app.use(cookieSession({
    signed: false,
    secure: false
}));

app.use(currentUserRouter);
app.use(signinRouter);
app.use(signoutRouter);
app.use(signupRouter);


app.use(errorHandler);

await connectDB();

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});