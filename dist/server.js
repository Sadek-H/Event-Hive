import config from "./config/index.js";
import { initDB } from "./config/db.js";
import app from "./app.js";
const Server = async () => {
    try {
        await initDB();
        app.listen(config.port, () => {
            console.log(`Server running on port ${config.port}`);
        });
    }
    catch (error) {
        console.error("Server startup failed:", error);
    }
};
Server();
//# sourceMappingURL=server.js.map