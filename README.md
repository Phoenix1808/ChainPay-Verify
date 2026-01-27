# 🚀 ChainPay Verify – Full Stack Web3 Payment Gateway

> A production-grade Web3 payment gateway that enables real-time Ethereum payments using MetaMask, verifies transactions via backend APIs, and provides a scalable architecture for real-world blockchain-based payment systems.

---

## 🌟 Project Overview

**ChainPay Verify** is a complete end-to-end Web3 payment infrastructure built using:

* Solidity Smart Contracts
* Hardhat + Ethers.js
* MetaMask Wallet Integration
* Node.js + Express Backend
* Ethereum Sepolia Testnet

The system allows users to connect their wallet, send ETH payments, and verifies the payment authenticity on the backend using blockchain transaction validation.

This project demonstrates **real-world blockchain payment architecture**, similar to systems used by crypto payment gateways and Web3 startups.

---

## 🧠 System Architecture

```
User Browser
     ↓
Frontend (HTML + JS + Ethers.js + MetaMask)
     ↓
Ethereum Blockchain (Sepolia Testnet)
     ↓
Smart Contract (Solidity)
     ↓
txHash
     ↓
Backend (Node.js + Express + Ethers.js)
     ↓
Blockchain Verification
     ↓
Payment Confirmation
```

---

## 🛠 Tech Stack

### 🔹 Blockchain

* Solidity
* Hardhat
* Ethereum Sepolia Testnet
* MetaMask
* Alchemy RPC

### 🔹 Backend

* Node.js
* Express.js
* Ethers.js
* REST APIs

### 🔹 Frontend

* HTML
* CSS
* Vanilla JavaScript
* MetaMask Integration

### 🔹 Infrastructure

* Git & GitHub
* Environment Configuration (.env)

### 🔹Extensions

* MongoDB (Payment & Order Storage)
* Order Management System
* Admin Dashboard
* Multi-chain Support
* Token Payments (ERC20)

---

## ✨ Key Features

* 🔐 Secure MetaMask wallet connection
* 💸 Real ETH payments on Ethereum testnet
* 🔎 Backend blockchain transaction verification
* ⚙️ Smart contract based payment handling
* 🧾 txHash based verification system
* 🏗 Scalable architecture for real-world systems

---

## 🔁 Payment Flow

1. User connects MetaMask wallet
2. User sends ETH payment
3. Blockchain generates transaction hash
4. Backend fetches txHash
5. Backend verifies:

   * Transaction existence
   * Receipt confirmation
   * Correct contract address
   * Payment amount
6. Backend returns payment verification success

---


## 🧩 Planned Enhancements (MongoDB + Order System)

### 🔹 MongoDB Integration

We extended this project with:

* Payment database storage
* Order creation APIs
* txHash ↔ Order mapping
* Payment history logs

### 🔹 Order Architecture

```
Create Order → Generate OrderID → User Pays → txHash → Backend Verify → Update Order Status
```

### 🔹 Admin Dashboard

* Transaction analytics
* Revenue tracking
* Failed payment logs
* User activity monitoring

---
###🔹Commands to Run

* npx hardhat compile
* npx hardhat run scripts/deploy.js --network sepolia
* After this above command an Contract Address will be generated in the terminal.Copy that address and replace it with the CONTRACT_ADDRESS in frontend/index.html.
* node index.js
* node listener.js
* Now use live server and open index.html on browser
* After this ,for live tracking open admin.html on browser for Admin Dashboard.

    **{"The payment can be done at most once with contract_address regenerate the address by repeating the above explained procedure."}** 
---

## 🏆 Final Note

This project represents a **production-grade Web3 payment system architecture**, showcasing real blockchain integration, backend verification, and scalable design principles with live tracking through live Admin DashBoard.

Thanks a lot if you are reading this :)
Wish you good luck !! :) :D 
---

🚀 Built with passion, blockchain & engineering mindset.
