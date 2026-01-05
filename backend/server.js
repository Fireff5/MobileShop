import express from "express";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import cors from "cors";
import mongoose from "mongoose";
import authRoute from "./routes/auth.js";

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:3000",  // React frontend URL
  methods: [ "POST"], // allow all common methods
}));
// ✅ Middlewares
app.use(express.json());
app.use("/api", authRoute);
mongoose.connect("mongodb://localhost:27017/mobileshop")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));
// ✅ Checkout API (send order to Gmail)
app.post("/api/checkout", async (req, res) => {
  const { email, mobile, address, orderSummary, paymentMethod } = req.body;

  if (!email || !mobile || !address || !orderSummary) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    // Gmail SMTP transporter
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // ✅ Include Mobile in Email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "📦 New Mobile Order Received",
      html: `
        <h2>New Order Received</h2>
        <p><b>Customer Email:</b> ${email}</p>
        <p><b>Mobile Number:</b> ${mobile}</p>  <!-- ✅ Added -->
        <p><b>Delivery Address:</b> ${address}</p>
        <p><b>Payment Method:</b> ${paymentMethod}</p>
        <h3>Order Summary:</h3>
        <pre>${JSON.stringify(orderSummary, null, 2)}</pre>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: "✅ Order placed successfully!." });
  } catch (error) {
    console.error("❌ Error sending email:", error);
    res.status(500).json({ error: "Failed to send email" });
  }

});


// ✅ app.listen must be OUTSIDE routes
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

