const express = require("express");
const app = express();

const PORT = process.env.PORT || 10000; // Render sets process.env.PORT automatically

app.get("/", (req, res) => {
  res.send("Hello Render!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
