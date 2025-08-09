import { saveUrl } from '../../lib/urlDatabase';

export default function handler(req, res) {
  if(req.method === 'POST') {
    const { longUrl } = req.body;

    if(!longUrl || !longUrl.startsWith('http')) {
      return res.status(400).json({ error: 'Invalid URL' });
    }

    const shortCode = saveUrl(longUrl);
    const fullUrl = `${req.headers.origin}/${shortCode}`;
    res.status(200).json({ shortUrl: fullUrl });
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
