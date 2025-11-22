import express from "express";
import path from "path";
import boatsRouter from "./routes/boats.js";
import rentalsRouter from "./routes/rentals.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/boats", boatsRouter);
app.use("/rentals", rentalsRouter);

// app.get("/", (req, res) => {
//   res.status(200).send("Welcome to Rent-a-boat API! How can I help you?");
// });

app.get("/", (req, res) => {
  let putanja = path.join("public", "index.html");
  let aps_putanja = path.resolve(putanja);
  res.status(200).sendFile(aps_putanja);
});

app.listen(PORT, () => {
  console.log(`Poslužitelj sluša na: http://localhost:${PORT}`);
});
