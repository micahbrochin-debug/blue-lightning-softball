#!/usr/bin/env node

// Simple script to help create a zip file of the project
// Run with: node create-zip.js

const fs = require('fs');
const path = require('path');

const projectName = 'blue-lightning-app';
const files = [
  'package.json',
  'vite.config.js', 
  'tailwind.config.js',
  'postcss.config.js',
  'index.html',
  '.gitignore',
  '.eslintrc.cjs',
  'README.md',
  'src/main.jsx',
  'src/App.jsx',
  'src/index.css',
  'src/data/roster.js',
  'src/data/schedule.js', 
  'src/data/drills.js',
  'src/utils/gameUtils.js',
  'src/components/Header.jsx',
  'src/components/Footer.jsx',
  'src/components/ScheduleList.jsx',
  'src/components/BattingOrder.jsx',
  'src/components/InningSwitcher.jsx',
  'src/components/DiamondField.jsx',
  'src/components/PlayerGrid.jsx',
  'src/components/PlayerProfile.jsx',
  'src/pages/Landing.jsx',
  'src/pages/Game.jsx',
  'src/pages/PlayerDevelopment.jsx',
  'public/assets/placeholder.txt'
];

console.log(`\nBlue Lightning 8U App - Project Files\n${'='.repeat(40)}`);
console.log(`\nTo create a zip file manually:`);
console.log(`1. Select all files in the ${projectName} directory`);
console.log(`2. Right-click and choose "Compress" or use zip command`);
console.log(`3. Or use: zip -r blue-lightning-app.zip blue-lightning-app/\n`);

console.log('Project structure:');
files.forEach(file => {
  const fullPath = path.join(__dirname, file);
  const exists = fs.existsSync(fullPath);
  console.log(`${exists ? '✓' : '✗'} ${file}`);
});

console.log(`\nTotal files: ${files.length}`);
console.log(`\nTo run the app:`);
console.log(`cd ${projectName}`);
console.log(`npm install`);
console.log(`npm start`);