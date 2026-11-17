import express from "express";
import cookieParser from "cookie-parser";
import session from "express-session";
import { v4 as uuidv4 } from "uuid";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./swagger.js";
import getEnv from "./utils/getEnv.js";
import v1Router from "./router/v1Router.js";
import setLangCookie from "./middlewares/setLangCookie.js";

const env = getEnv();
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(setLangCookie);
app.use(
    session({
        genid: () => uuidv4(),
        secret: env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        rolling: true,
        cookie: { maxAge: 60 * 60 * 1000, httpOnly: true },
    }),
);
app.use("/v1", v1Router);
app.use("/api", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use((req, res) => {
    res.status(404).json({ error: "Rota não encontrada" });
});

app.listen(env.PORT, () => {
    console.log(`Server running on port ${env.PORT}.`);
});
