const { ethers } = require("hardhat"); 

async function main(){
    const PaymentGateway = await ethers.getContractFactory("PaymentGateway");//deployable js object for solidity contract payment
    const payment = await PaymentGateway.deploy(); //sends transaction to blockchain and makes the code live

    await payment.deployed(); //ensures contract is fully deployed before using it

    console.log("Payment contract deployed to: ",payment.address);
}

main()
.then(()=>process.exit(0))
.catch((error) => {
    console.error(error);
    process.exit(1);
  });
