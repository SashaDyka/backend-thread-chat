import express from 'express';
import cors from 'cors';
import { messageRouter } from './routes/messageRoutes.js';
const app = express();
// --- Middleware ---
app.use(express.json());
app.use(cors());
// --- Routes ---
app.use('/messages', messageRouter);
// --- Error handling ---
app.use((req, res) => {
    res.status(404).send('404: Page not found');
});
// --- Server startup ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`The server is running on port ${PORT}`);
    console.log(`Available at: http://localhost:${PORT}`);
});
//# sourceMappingURL=app.js.map