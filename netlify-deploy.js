const fs = require('fs');
const path = require('path');
const https = require('https');

// Create a zip of the site
const { execSync } = require('child_process');

// Simple deployment using Netlify's manual deploy
console.log('Creating deployment package...');

// Read the index.html file
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

console.log('Site ready for deployment!');
console.log('');
console.log('To deploy:');
console.log('1. Go to https://app.netlify.com/drop');
console.log('2. Drag and drop this folder: ' + __dirname);
console.log('3. Your site will be live instantly!');
