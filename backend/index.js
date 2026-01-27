const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { ethers } = require("ethers");
const Order = require("./models/order");
const crypto = require("crypto");

require("dotenv").config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("Mongo Error:", err));

const app = express();
app.use(cors());
app.use(express.json());

const provider = new ethers.FallbackProvider([
  new ethers.JsonRpcProvider(process.env.RPC_URL),
  new ethers.JsonRpcProvider("https://rpc.sepolia.org"),
  new ethers.JsonRpcProvider("https://ethereum-sepolia-rpc.publicnode.com")
]);

app.get("/", (req, res) => {
  res.send("ChainPay-Verify Backend Running");
});

// CREATE ORDER
app.post("/create-order", async (req, res) => {
  try {
    const { walletAddress, amount } = req.body;
    if (!walletAddress || !amount) {
      return res.status(400).json({ error: "walletAddress and amount required" });
    }

    const orderId = crypto.randomBytes(8).toString("hex");

    const order = await Order.create({
      orderId,
      walletAddress,
      amount,
      status: "PENDING"
    });

    res.json({
      success: true,
      orderId: order.orderId,
      amount: order.amount
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Order Creation Failed" });
  }
});

// VERIFY PAYMENT
app.post("/verify-payment", async (req, res) => {
  try {
    const { txHash, orderId } = req.body;

    if (!txHash || !orderId) {
      return res.status(400).json({ error: "txHash & orderId required" });
    }

    const order = await Order.findOne({ orderId });
    if (!order) {
      return res.status(404).json({ error: "Order Not Found" });
    }

    
    let verifiedOrder = null;

    for (let i = 0; i < 10; i++) {
      verifiedOrder = await Order.findOne({ orderId });

      if (verifiedOrder && verifiedOrder.status === "SUCCESS") break;

      await new Promise(r => setTimeout(r, 2000));
    }

    if (!verifiedOrder || verifiedOrder.status !== "SUCCESS") {
      return res.status(400).json({ error: "Blockchain event not confirmed yet", orderId });

    }

    res.json({
      success: true,
      message: "Payment Verified Successfully",
      txHash: verifiedOrder.txHash,
      orderId
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


// ADMIN DASHBOARD
app.get("/admin/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server Running on port ${PORT}`);
});
