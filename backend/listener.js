const { ethers } = require("ethers");
const mongoose = require("mongoose");
require("dotenv").config();
const Order = require("./models/order");

const provider = new ethers.FallbackProvider([
//   new ethers.WebSocketProvider(process.env.WS_RPC_URL),
  new ethers.JsonRpcProvider("https://rpc.sepolia.org"),
  new ethers.JsonRpcProvider("https://ethereum-sepolia-rpc.publicnode.com")
]);

const ABI = [
  "event PaymentReceived(address indexed payer, uint256 amount, bytes32 indexed orderId)"
];

const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;

const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected (Listener)"))
  .catch(err => console.log("Mongo Error:", err));

console.log("Stable Event Listener Started");

let lastBlock = 0;

async function pollEvents() {
  try {
    const latestBlock = await provider.getBlockNumber();

    if (lastBlock === 0) {
      lastBlock = latestBlock - 5;
      return;
    }

    if (latestBlock > lastBlock) {
      const events = await contract.queryFilter(
        "PaymentReceived",
        lastBlock + 1,
        latestBlock
      );

      for (const e of events) {
        const payer = e.args.payer;
        const amount = ethers.formatEther(e.args.amount);
        const orderId = ethers.decodeBytes32String(e.args.orderId);

        console.log("Payment Event Detected");
        console.log("Payer:", payer);
        console.log("Amount:", amount);
        console.log("Order ID:", orderId);

        const order = await Order.findOne({ orderId });
        if (!order) continue;

        if(order.status === "SUCCESS") continue;

        order.status = "SUCCESS";
        order.txHash = e.transactionHash;
        await order.save();

        console.log("Order Updated in DB");
      }

      lastBlock = latestBlock;
    }

  } catch (err) {
    console.error("Listener Poll Error:", err.message);
  }
}

setInterval(pollEvents, 5000);
