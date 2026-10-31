import express from "express";
import getEnv from "./utils/getEnv.js";
import v1Router from "./router/v1Router.js";

const env = getEnv();
const app = express();

app.use(express.json());
app.use("/v1", v1Router);

app.use((req, res) => {
    res.status(404).json({ error: "Rota não encontrada" });
});

app.listen(env.PORT, () => {
    console.log(`Server running on port ${env.PORT}.`);
});
