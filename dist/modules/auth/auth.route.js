import { Router } from "express";
import { Usercontroller, userlogincontroll } from "./auth.controller.js";
import auth from "../../middleware/auth.middleware.js";
const router = Router();
router.post("/signup", Usercontroller);
router.post("/login", userlogincontroll);
router.get("/me", auth, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Authentication successful",
        user: res.locals.user,
    });
});
export default router;
//# sourceMappingURL=auth.route.js.map