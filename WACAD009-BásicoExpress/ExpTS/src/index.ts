import express from "express";
import getEnv from "./utils/getEnv.js";
import logger from "./middlewares/logger.js";
import router from "./router/router.js";
import helpers from "./views/helpers/helpers.js";

import { engine } from "express-handlebars";

const env = getEnv();
const app = express();

app.engine(
    "handlebars", 
    engine({
        helpers,
    }),
);

app.set("view engine", "handlebars");
app.set("views", `${process.cwd()}/src/views`);

app.use(logger("complete"));

app.use((req, res, next) => {
    console.log(req.url)
    next();
});

app.use("/img", express.static(`${process.cwd()}/public/img`));
app.use("/css", express.static(`${process.cwd()}/public/css`));
app.use("/js", express.static(`${process.cwd()}/public/js`));

app.use(router);

router.use((req, res) => {
    res.status(404).send("404!!!");
});

app.listen(env.PORT, () => {
    console.log(`Server running on port ${env.PORT}.`);
});