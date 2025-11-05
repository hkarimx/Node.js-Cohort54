import app from '../app.js';
import supertest from 'supertest';

const request = supertest(app);

describe('POST /weather', () => {
    test('400 when cityName missing', async () => {
        const res = await request.post('/weather').send({});
        expect(res.status).toBe(400);
        expect(typeof res.body.error).toBe('string');
        expect(res.body.error.toLowerCase()).toContain('cityname');
    });

    test('404 when city not found', async () => {
        const res = await request
            .post('/weather')
            .send({ cityName: '___nope___' });
        expect(res.status).toBe(404);
        expect(typeof res.body.weatherText).toBe('string');
        expect(res.body.weatherText.toLowerCase()).toContain('not found');
    });

    test('200 for a valid city returns fields', async () => {
        const res = await request
            .post('/weather')
            .send({ cityName: 'Amsterdam' });
        expect(res.status).toBe(200);
        expect(res.body.cityName.toLowerCase()).toContain('amsterdam');
        expect(typeof res.body.weatherText).toBe('string');
        expect(
            typeof res.body.temperature === 'number' || res.body.temperature === null
        ).toBe(true);
    });
});
