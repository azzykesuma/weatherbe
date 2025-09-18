import app from "./server.js";
import { PORTS } from "./util/constant.js";
import dotenv from "dotenv";
dotenv.config();
app.get("/", async (req, res) => {
    res.send("Weatherbe server is running!");
});
app.listen(PORTS.SERVER, () => {
    console.log(`Server is running on port ${PORTS.SERVER}`);
});
