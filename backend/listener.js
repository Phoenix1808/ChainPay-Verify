const {ethers} = require("ethers")
const mongoose = require("mongoose");
require("dotenv").config();
const Order = require("./models/order")

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL)

const ABI = [
    "event PaymentReceived(address indexed payer, uint256 amount, bytes32 indexed orderId)"
];

const CONTACT_ADDRESS = process.env.CONTACT_ADDRESS;

const contract = new ethers.Contract(CONTACT_ADDRESS,ABI,provider);
mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB Connected (Listener)"))
.catch(err => console.log("Mongo Error:",err))
console.log("Event Listener Started");

contract.on("PaymentReceived", async(payer,amount,orderId , event)=>{
    try{
        const id = ethers.utils.parseBytes32String(orderId);
        console.log("Payment Event Deleted");
        console.log("Payer :",payer);
        console.log("Amount :",ethers.utils.formatEther(amount));
        console.log("Order ID:",id);

        const order = await Order.findOne({orderId:id});
        if(!order){
            console.log("Order not found in DB");
            return ;
        }
        order.status="SUCCESS";
        order.txHash=event.transactionHash;
        await order.save();

        console.log("Order Updated in DB");
    }
    catch(err){
        console.error("Listener Error: ", err);

    }
})
