# Prepaid Orders

A decentralized prepaid order management system built on the Stellar blockchain using Soroban smart contracts. Create orders, prepay in full, confirm, ship, deliver, and dispute — every step of the order lifecycle is secured and enforced on-chain.

## Features

- 📦 **Create Orders** - Sellers can register prepaid orders with a description, item count, and total amount stored on-chain
- 💳 **Pay Orders** - Buyers prepay the full order amount through the smart contract before fulfillment begins
- ✅ **Confirm Payment** - Sellers confirm receipt of payment to advance the order to the next lifecycle stage
- 🚚 **Ship Orders** - Sellers mark orders as shipped and attach a tracking reference directly on-chain
- 📬 **Mark Delivered** - Sellers confirm successful delivery, completing the order lifecycle
- ⚠️ **Dispute Orders** - Buyers can file a dispute with a written reason if issues arise before delivery
- 🔍 **Order Lookup** - Fetch individual order details or list all orders recorded on the blockchain
- 🔐 **Wallet-Gated Access** - Connect via Freighter wallet; the full dashboard unlocks only after wallet authentication
- ⚡ **Stellar Soroban Powered** - All state transitions are submitted as signed transactions on Stellar Testnet


## Screenshots

### Landing Page
![Landing Page](./screenshots/screen1.png)

### Dashboard
![Dashboard](./screenshots/screen2.png)

## Tech Stack

- **Frontend**: React 19 + Vite (no Tailwind — vanilla CSS with glassmorphism design)
- **Blockchain**: Stellar SDK v14 + Soroban Smart Contracts (Rust)
- **Wallet**: Freighter Wallet API v6 (`@stellar/freighter-api`)
- **Network**: Stellar Testnet (`soroban-testnet.stellar.org`)
- **App Architecture**: Two-page SPA — `Landing` (wallet connect) → `Profile` (course dashboard)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Connect your Freighter wallet and start managing records on the blockchain!

## Contract Address

```
https://stellar.expert/explorer/testnet/contract/CA2FIXLMWRQNEBLWFTIUQYKFRJ3TII3HT5MOOUWTYM3K4DOQY42MW664
```