const express = require("express");
const cors = require("cors");
const {ethers} = require("ethers");
require("dotenv").config();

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
        const {txHash,contactAddress} = req.body;
        if(!txHash || !contactAddress){
            return res.status(400).json({error: "txHash and ContactAddress Required"});
        }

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
const PORT = 5000;
app.listen(PORT,()=>{
    console.log(`Sever Running on port ${PORT}`);
});

