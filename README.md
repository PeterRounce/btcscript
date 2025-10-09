# Bitcoin Script Visualizer

An interactive React application that demonstrates how Bitcoin script execution works. Step through script execution, visualize the stack at each step, and understand how Bitcoin transactions are validated.

## Features

- 🎯 Multiple demo scripts including BIP65 payment channels
- 📚 Real-time stack visualization
- ⏯️ Step-by-step execution with forward and backward navigation
- 🎨 Beautiful, responsive UI
- ✅ Transaction validation feedback
- ⏰ Time-locked scripts (CHECKLOCKTIMEVERIFY)

## Getting Started

### Installation

```bash
npm install
```

### Running the App

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## How It Works

Bitcoin scripts are executed by pushing and popping values from a stack. This visualizer shows:

1. **ScriptSig (Input)**: Data provided by the spender
2. **ScriptPubKey (Output)**: Validation rules from the recipient
3. **Stack State**: Current state of the execution stack
4. **Step-by-Step Execution**: Each operation and its effect

## Demo Scripts

### Basic Scripts
- **P2PKH**: Standard Bitcoin transaction type
- **Multisig**: 2-of-3 multisignature example
- **Simple Math**: Basic arithmetic operations
- **Equality Check**: Value verification

### BIP65 Payment Channels
- **⏰ Time-locked Transaction**: Funds spendable only after specific time/block height
- **💰 Refundable Payment Channel**: Payer can reclaim funds after timeout if unclaimed
- **🤝 Time-locked Escrow**: 2-of-2 multisig before timeout, refund to buyer after
- **🔄 Atomic Swap**: Cross-chain atomic swap with hash locks and time locks
- **⚡ Bidirectional Payment Channel**: Lightning-like commitment transactions
- **👨‍👩‍👧 Inheritance**: Owner can spend anytime, beneficiary only after timeout

## Controls

- **Execute ➡️**: Move to the next step
- **⬅️ Back**: Go back to the previous step
- **🔄 Reset**: Start over from the beginning

## Deployment

### Quick Deploy to VPS

1. **On your VPS** (first time only):
```bash
sudo bash vps-setup.sh
```

2. **Configure Nginx**:
```bash
sudo cp nginx.conf /etc/nginx/sites-available/bitcoin-script
sudo ln -s /etc/nginx/sites-available/bitcoin-script /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

3. **Deploy from local machine**:
```bash
./deploy.sh root@your-vps-ip /var/www/bitcoin-script
```

### Alternative: Docker Deployment

```bash
docker-compose up -d
```

### Easy Options (No VPS needed)

For hassle-free deployment, consider these free options:
- **Vercel**: `npm install -g vercel && vercel`
- **Netlify**: Drag and drop the `build/` folder
- **GitHub Pages**: Enable in repository settings

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

## Learn More

- [Bitcoin Script Documentation](https://en.bitcoin.it/wiki/Script)
- [Mastering Bitcoin](https://github.com/bitcoinbook/bitcoinbook)
- [BIP65 - CHECKLOCKTIMEVERIFY](https://github.com/bitcoin/bips/blob/master/bip-0065.mediawiki)
