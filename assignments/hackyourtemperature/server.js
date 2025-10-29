import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.type("text/plain").send("hello from backend to frontend!");
});

app.post("/weather", (req, res) => {
    const { cityName } = req.body ?? {};
    if (!cityName || typeof cityName !== "string") {
        return res.status(400).json({
            error: 'Send JSON like { "cityName": "Amsterdam" }',
        });
    }
    res.json({ received: cityName });
});

app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});
