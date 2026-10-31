import express from "express";
import getEnv from "./utils/getEnv.js";
import router from "./router/router.js";

const env = getEnv();
const app = express();

app.use(express.json());
app.use(router);

app.use((req, res) => {
    res.status(404).json({ error: "Rota não encontrada" });
});

app.listen(env.PORT, () => {
    console.log(`Server running on port ${env.PORT}.`);
});
