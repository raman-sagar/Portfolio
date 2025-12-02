import express from "express";
import nodemailer from "nodemailer";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { collection } from "./model/userDetails.mjs";
import { mongoDB } from "./config/database.mjs";
import { validationResult } from "express-validator";
import { Formvalidation } from "./middlewares/validation.mjs";
import cors from "cors";
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());
//Database configuration
mongoDB();

//Rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  message: "Too many requests from this IP, please try again after 15 minutes",
});

//Email configuration
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: "ramansagar938923@gmail.com",
    pass: "qrkxgxrkcrpuoclf",
  },
});

// Apply the rate limiting middleware to all requests.
app.use(helmet()); //use when your protocol is https
app.use(limiter);
//Home page route
app.get("/", (req, res) => {
  res.send("<h1>Portfolio is running</h1>");
});
//Post route
app.post("/post", Formvalidation, async (req, res) => {
  try {
    const error = validationResult(req);
    if (error.isEmpty()) {
      const { name, email, date, message } = req.body;
      const record = await new collection(req.body).save();
      //Send mail
      const info = await transporter.sendMail({
        from: '"Raman Sagar" <ramansagar938923@gmail.com>',
        to: `${email},ramansagar938923@gmail.com`,
        subject: "Portfolio Contact Form",
        html: `<p><b>Name:</b> ${name}</p><p><b>Email:</b> ${email}</p><p><b>Date:</b> ${date}</p><p><b>Message:</b> ${message}</p>`,
      });
      //respone send to user
      res.status(200).json({ success: true, record });
    } else {
      res.status(400).json({ error: error.array() });
    }
  } catch (error) {
    res.status(500).json({ error });
  }
});

//404 route
app.use((req, res) => {
  res.status(404).json({ error: "Page not found" });
});

//Error handler
app.use((err, req, res, next) => {
  if (err) {
    res.status(500).json({ error: err.message });
  } else {
    next();
  }
});
//Server
const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server is runnning on port:${PORT}`);
});
