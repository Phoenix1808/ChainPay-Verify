const {ethers} = require("hardhat"); //importing ether from hardhat

async function main() {
     const [sender] = await ethers.getSigners(); //getSigners User acount
     const contactAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; //tells js about specific smart cpntract to talk
     const payment = await ethers.getContractAt("Payment",contactAddress);
     const tx = await payment.pay({
        value : ethers.utils.parseEther("0.001"), //sending 0.01 eth parseEther converts ETH to Wei
     });

     console.log("Transaction Sent....");
     await tx.wait();

     console.log("Payment Successful..");
     console.log("txHash: ", tx.hash);
}

main()
 .then(() => process.exit(0))
 .catch((error) => {
    console.error(error);
    process.exit(1);
 });