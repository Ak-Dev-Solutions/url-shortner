// Shared in-memory DB for demo only
const urlDatabase = {};

function generateShortCode(length = 6) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let code = '';
  for(let i=0; i<length; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

function saveUrl(longUrl) {
  let shortCode = generateShortCode();
  while(urlDatabase[shortCode]) {
    shortCode = generateShortCode();
  }
  urlDatabase[shortCode] = longUrl;
  return shortCode;
}

function getUrl(shortCode) {
  return urlDatabase[shortCode];
}

module.exports = { saveUrl, getUrl };
