import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.send("Backend Running");
});

app.listen(3000);


app.get("/api", (req, res) => {
    res.json({ message: "Hello from the backend!" });
});

