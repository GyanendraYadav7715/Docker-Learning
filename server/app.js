import express from 'express';
import cors from 'cors';
const app = express();
app.use(cors(
    { origin: ['http://localhost:5173']}
));
app.use(express.json());

app.get("/api/message", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Hello from the server!"
    });
});

const PORT =4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});