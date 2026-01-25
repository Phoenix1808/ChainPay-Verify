const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    orderId:{
        type: String,
        required: true,
        unique: true
    },
    walletAddress:{
        type: String,
        required: true,

    },
    amount:{
        type: Number,
        required: true,
    },
    status:{
        type: String,
        enum:["PENDING","SUCCESS","FAILED"],
        default: "PENDING"
    },

    txHash:{
        type: String,
        default: null
    }
},{timestamps:true});

module.exports = mongoose.model("Order",orderSchema)