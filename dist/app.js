import express from 'express';
import router from './modules/auth/auth.route.js';
import eventrouter from './modules/event/event.route.js';
import bookingrouter from './modules/booking/booking.route.js';
import { errorMiddleware } from './middleware/error.middleware.js';
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
    res.status(200).send("Server is running");
});
app.use("/api/v1/auth", router);
app.use("/api/v1", eventrouter);
app.use("/api/v1", bookingrouter);
//error
app.use(errorMiddleware);
export default app;
//# sourceMappingURL=app.js.map