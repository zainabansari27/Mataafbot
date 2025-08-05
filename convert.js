const fs = require('fs');

// Load your JSON data
const rawData = fs.readFileSync('dataset.json');
const chatData = JSON.parse(rawData);

let blocks = [];
let currentBlock = '';

chatData.forEach(entry => {
  currentBlock += `${entry.role === 'user' ? 'User' : 'Assistant'}: ${entry.content}\n`;
  // Create a chunk every 2 messages
  if (currentBlock.split('\n').length >= 4) {
    blocks.push(currentBlock.trim());
    currentBlock = '';
  }
});

// Handle leftover
if (currentBlock.trim() !== '') {
  blocks.push(currentBlock.trim());
}

// Save to a new file for embedding
fs.writeFileSync('chatChunks.json', JSON.stringify(blocks, null, 2));
console.log("✅ Chat chunks saved to chatChunks.json");
