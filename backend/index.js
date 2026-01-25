const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const {ethers} = require("ethers");
const Order = require("./models/order");
const crypto = require("crypto");
const order = require("./models/order");

require("dotenv").config();

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("Mongo Error:", err));

const app = express();
app.use(cors()); //CORS => Cross-Origin Resource Sharing
app.use(express.json());

//Connect to B.C
const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

app.get("/",(req,res )=>{
    res.send("ChainPay-Verify Backend Running");
})

//Verify Payment API
app.post("/verify-payment",async(req,res)=>{
    try{
        const {txHash,orderId,contactAddress} = req.body;
        if(!txHash || !contactAddress ){
            return res.status(400).json({error: "txHash and ContactAddress Required"});
        }

        const order = await Order.findOne({orderId});
        if(!order){
            return res.status(404).json({error: "Order Not Found"})
        }
        order.txHash = txHash;
        order.status = "SUCCESS";
         await order.save()

        //1.Fetch Tx
        const tx = await provider.getTransaction(txHash);
        if(!tx){
            return res.status(400).json({error: "Transaction not Found"});
        }

        //2. Fetch Receipt [Confirmation]
        const receipt = await provider.getTransactionReceipt(txHash);
        if(receipt.status !== 1){
         return res.status(400).json({error: "Transaction Failed"});
        }

        //3. Verify Target Contract
        if(tx.to.toLowerCase() !== contactAddress.toLowerCase()){
            return res.status(400).json({error:"Transaction not sent to correct contract"});
        }

        //4. Verfiy Payment Value
        const ethAmount = ethers.formatEther(tx.value);
        res.json({
            success: true,
            message : "Payment Verified Successfully",
            from: tx.from,
            amount: ethAmount,
            txHash : txHash
        });
    }
    catch(err){
        console.error(err);
        res.status(500).json({error: "Internal Server Error"});
    }
})

app.post("/create-order",async(req,res)=>{
    try{
        const{walletAddress,amount} = req.body;
        if(!walletAddress || !amount){
         return res.status(400).json({error:"WalletAddress and Amount Field Mandatory"})
        }
        const orderId = crypto.randomBytes(8).toString("hex");

        const order = await Order.create({
            orderId,
            walletAddress,
            amount,
            status: "PENDING"
        })
        res.json({
            success : true,
            orderId: order.orderId,
            amount: order.amount
        })
    } catch(err){
        console.log(err);
        res.status(500).json({error: "Order Creation Failed"})
    }

});

app.get("/admin/orders",async(req,res)=>{
    try{
        const orders = await Order.find().sort({createdAt:-1});
        res.json({
            success: true,
            count: orders.length,
            orders
        })
    } catch(err){
        console.log(err);
        res.status(500).json({error: "Failed to fetch orders"})
    }
})

const PORT = 5000;
app.listen(PORT,()=>{
    console.log(`Sever Running on port ${PORT}`);
});

