import express from "express";
import driver from "./config/db.js";
import cors from "cors";
import graphRoutes from "./routes/graphRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", graphRoutes);
const PORT = process.env.PORT || 5000;

driver.verifyConnectivity()
  .then(() => {
    console.log("✅ Connected to CognoDB successfully");
  })
  .catch((error) => {
    console.error("❌ Failed to connect to CognoDB");
    console.error(error);
  });


app.get("/", (req, res) => {
    res.send("Server is Running...");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});