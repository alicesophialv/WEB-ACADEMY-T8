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
        partialsDir: `${process.cwd()}/src/views/partials`,
    }),
);

app.set("view engine", "handlebars");
app.set("views", `${process.cwd()}/src/views`);

app.use(logger("complete"));

app.use((req, res, next) => {
    console.log(req.url)
    next();
});

app.use("/img", [
    express.static(`${process.cwd()}/public/img`), 
    express.static(`${process.cwd()}/public/img2`)
]);
app.use("/css", [
    express.static(`${process.cwd()}/public/css`),
    express.static(`${process.cwd()}/public/css2`)
]);
app.use("/js", express.static(`${process.cwd()}/public/js`));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(router);

router.get("/favicon.ico", (req, res) => {
    res.send();
});

router.use((req, res) => {
    res.status(404).send("404!!!");
});

app.listen(env.PORT, () => {
    console.log(`Server running on port ${env.PORT}.`);
});