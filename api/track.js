export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { eventName, eventUrl, userAgent } = req.body;
    
    // Hardcoded credentials since we are deploying securely to Vercel
    const PIXEL_ID = '982018438226658';
    const ACCESS_TOKEN = 'EAAOeiripItkBSO0NmC9nne3ypGQoOoCNiMVwewmDtZB0ncJQ3hkvQKoYPJEVcR6aAg04Ffeaz3VJ1iQAr83zGx1RkwychEphCIZCKnoGu7b2Y0CF9AZBHptIYvXzoPzcSYYmYVV6NZBtfk4ZCkIj5lzJaZA9DqJWZA54biQdxHYreAqlXSZCGQPbPzMzTQe1ajBiIgZDZD';

    // Get the client's IP address
    const clientIpAddress = req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '127.0.0.1';

    const eventData = {
        data: [
            {
                event_name: eventName,
                event_time: Math.floor(Date.now() / 1000),
                action_source: 'website',
                event_source_url: eventUrl,
                user_data: {
                    client_ip_address: clientIpAddress,
                    client_user_agent: userAgent
                }
            }
        ]
    };

    try {
        const response = await fetch(`https://graph.facebook.com/v19.0/${PIXEL_ID}/events?access_token=${ACCESS_TOKEN}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(eventData)
        });

        const result = await response.json();
        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({ error: error.message || 'Internal Server Error' });
    }
}