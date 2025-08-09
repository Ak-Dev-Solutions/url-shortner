import { getUrl } from '../../lib/urlDatabase';

export default function handler(req, res) {
  const { shortCode } = req.query;

  if(!shortCode) {
    return res.status(400).json({ error: 'Short code required' });
  }

  const longUrl = getUrl(shortCode);
  if(longUrl) {
    // Redirect to original URL
    res.writeHead(302, { Location: longUrl });
    res.end();
  } else {
    res.status(404).json({ error: 'URL not found' });
  }
}
