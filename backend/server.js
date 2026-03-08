const express = require("express");
const app = express();

app.use(express.json());

// root test
app.get("/", (req, res) => {
    res.send("Server is running!");
});

// products route
app.get("/products", (req, res) => {
    res.json([
        { id: 1, name: "Oil Change", price: 2500 },
        { id: 2, name: "Tire Replacement", price: 5000 },
        { id: 3, name: "Brake Repair", price: 7000 }
    ]);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});