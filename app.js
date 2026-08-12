require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { swaggerUi, specs } = require("./config/swagger");
const userRoutes = require("./routes/userRoutes");

const app = express();
const PORT = process.env.PORT || 8080;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Atlas 클라우드 연결 성공!"))
  .catch((err) => console.error("MongoDB 연결 에러:", err));

app.use(cors());
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));
app.use("/api/users", userRoutes);

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}/api-docs`);
});
