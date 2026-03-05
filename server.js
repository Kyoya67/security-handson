const express = require("express");
const app = express();
const api = require("./routes/api");
const port = 3000;

app.use(express.static("public"));
app.use("/api", api);

app.get("/", (req, res, next) => {
    res.end("Top Page");
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})