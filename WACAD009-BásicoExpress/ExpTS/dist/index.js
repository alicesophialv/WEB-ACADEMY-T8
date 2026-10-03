import express from "express";
import dotenv from "dotenv";
dotenv.config({ quiet: true });
const PORT = process.env.PORT;
const app = express();
app.get("/", (req, res) => {
    res.send("Instituto de Computação");
});
app.get("/about", (req, res) => {
    res.send("Página about");
});
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}.`);
});
//# sourceMappingURL=index.js.map