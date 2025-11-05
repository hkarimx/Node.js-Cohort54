import express from 'express';
import fetch from 'node-fetch';
import keys from './sources/keys.js';

const app = express();
app.use(express.json());

app.get('/', (_req, res) => {
    res.type('text/plain').send('hello from backend to frontend');
});

app.post('/weather', async (req, res) => {
    const { cityName } = req.body ?? {};
    if (!cityName || typeof cityName !== 'string' || !cityName.trim()) {
        return res.status(400).json({
            error: 'Send JSON like { "cityName": "Amsterdam" }',
        });
    }

    try {
        const url =
            `https://api.openweathermap.org/data/2.5/weather` +
            `?q=${encodeURIComponent(cityName.trim())}` +
            `&appid=${keys.API_KEY}&units=metric`;

        const r = await fetch(url);
        const data = await r.json();

        if (r.status === 404 || data?.cod === '404') {
            return res.status(404).json({ weatherText: 'City is not found!' });
        }

        const name = data?.name ?? cityName.trim();
        const temp = typeof data?.main?.temp === 'number' ? data.main.temp : null;

        return res.json({
            cityName: name,
            temperature: temp,
            weatherText: `${name}: ${temp}°C`,
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Server error contacting API' });
    }
});

export default app;
