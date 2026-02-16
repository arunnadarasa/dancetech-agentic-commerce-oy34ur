# DanceTech Agentic Commerce Skill

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a Privy wallet:
   ```bash
   node createWallet.js
   ```
   This requires `PRIVY_APP_ID` and `PRIVY_APP_SECRET` environment variables.

3. Set your wallet address in `.env` as `WALLET_ADDRESS`.

4. Start the server:
   ```bash
   npm start
   ```

The service will run on port 3000 by default.