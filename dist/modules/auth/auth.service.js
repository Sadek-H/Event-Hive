import bcrypt from "bcrypt";
import createUser, { loggedInuser } from "./auth.repository.js";
import config from "../../config/index.js";
import jwt from "jsonwebtoken";
const registerUser = async (data) => {
    const { name, email, password, role } = data;
    const hashpasswored = await bcrypt.hash(password, 10);
    const user = await createUser(name, email, hashpasswored, role);
    return user;
};
export const loginuser = async (data) => {
    const { email, password } = data;
    const user = await loggedInuser(email);
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
        throw new Error("Invalid email or password");
    }
    const token = jwt.sign({ id: user.id, role: user.role }, config.jwt_secret, {
        expiresIn: "1d",
    });
    console.log("token", token);
    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    };
};
export default registerUser;
//# sourceMappingURL=auth.service.js.map