require('dotenv').config();
const https = require('https');

const appId = process.env.PRIVY_APP_ID;
const appSecret = process.env.PRIVY_APP_SECRET;

if (!appId || !appSecret) {
  console.error('Please provide PRIVY_APP_ID and PRIVY_APP_SECRET in your environment.');
  process.exit(1);
}

const options = {
  hostname: 'api.privy.io',
  port: 443,
  path: '/v1/wallets',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Basic ' + Buffer.from(`${appId}:${appSecret}`).toString('base64')
  }
};

const req = https.request(options, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const response = JSON.parse(data);
      if (response.address) {
        console.log(`Wallet created successfully! Address: ${response.address}`);
      } else {
        console.error('Failed to create wallet:', response);
      }
    } catch (err) {
      console.error('Error parsing response:', err.message);
    }
  });
});

req.on('error', error => {
  console.error('Request failed:', error.message);
});

req.write(JSON.stringify({
  chainId: 1,
  policies: [{
    type: 'rateLimit',
    action: 'eth_sendTransaction',
    limit: '0.1',
    period: 'daily'
  }]
}));

req.end();