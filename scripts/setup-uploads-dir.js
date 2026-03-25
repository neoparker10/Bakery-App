// scripts/setup-uploads-dir.js
const fs = require('fs');
const path = require('path');

const publicDir = path.join(process.cwd(), 'public');
const uploadsDir = path.join(publicDir, 'uploads');

try {
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir);
    console.log('Created public directory');
  }
  
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
    console.log('Created uploads directory');
  } else {
    console.log('Uploads directory already exists');
  }
  
  console.log('Setup completed successfully');
} catch (error) {
  console.error('Error setting up directories:', error);
}