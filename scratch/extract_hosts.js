const fs = require('fs');

const filePath = "c:\\Users\\Bhavya Vaishnav\\OneDrive\\Desktop\\lathafi order\\src\\data\\menuData.ts";
const content = fs.readFileSync(filePath, 'utf8');

const urlRegex = /https?:\/\/[^\s"'`]+/g;
const urls = content.match(urlRegex) || [];

const hosts = new Set();
urls.forEach(url => {
  try {
    const urlObj = new URL(url);
    // Strip trailing commas, quotes, etc., if any were matched
    let hostname = urlObj.hostname;
    hosts.add(hostname);
  } catch (e) {
    // Ignore invalid urls
  }
});

console.log('Unique image hosts found:');
hosts.forEach(host => console.log(`- ${host}`));
